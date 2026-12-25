let ctx,output,master,echo,room,noise
function initAudio(){
 if(!window.AudioContext)return
 if(ctx){ctx.resume();return}
 ctx=new AudioContext({latencyHint:'interactive'})
 master=ctx.createDynamicsCompressor()
 master.threshold.value=-14; master.ratio.value=5
 output=ctx.createGain();output.gain.value=muted?0:1
 master.connect(output).connect(ctx.destination)
 echo=ctx.createDelay();echo.delayTime.value=beatLength/2
 let feedback=ctx.createGain();feedback.gain.value=.22
 echo.connect(feedback);feedback.connect(echo);echo.connect(master)
 room=ctx.createConvolver()
 let impulse=ctx.createBuffer(2,ctx.sampleRate*1.25,ctx.sampleRate)
 for(let ch=0;ch<2;ch++){
 let data=impulse.getChannelData(ch)
 for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)**3}
 room.buffer=impulse;room.connect(master)
 noise=ctx.createBuffer(1,ctx.sampleRate*.12,ctx.sampleRate)
 let a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
}

// Short percussive sounds never move the melody cursor.
function tapSound(at,level=.08){
 if(!ctx||muted)return
 const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=ctx.createGain()
 src.buffer=noise;filter.type='bandpass';filter.frequency.value=2150
 src.connect(filter).connect(g).connect(master)
 g.gain.setValueAtTime(level,at);g.gain.exponentialRampToValueAtTime(.0001,at+.09)
 src.start(at)
}
function pluck(at,hz,end,vol,len,type='sine'){
 const o=ctx.createOscillator(),g=ctx.createGain()
 o.type=type;o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(end,at+len*.67)
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.008)
 g.gain.exponentialRampToValueAtTime(.0001,at+len)
 o.connect(g).connect(master);o.start(at);o.stop(at+len)
}
// Use the accompaniment's root and fifth, never the lead melody cursor.
let lastHit=-Infinity,holdGain,holdVoices
function rootAtPlayhead(){
 const beat=Math.max(0,beatAt(playTime()))
 return (wish?wishChord(beat)[0]:bass[Math.floor(beat/4)%32])*keyRatio(beat)
}
function strike(dir){
 if(!ctx||muted)return
 const now=ctx.currentTime,gap=now-lastHit
 if(gap<.044)return
 lastHit=now
 const strength=.36+.64*Math.min(1,gap/.24)
 const hz=rootAtPlayhead()*(dir>0?2:3)
 tapSound(now,.075*strength)
 pluck(now,hz,hz,.072*strength,.165)
 pluck(now,hz*2,hz*2,.016*strength,.092)
}
// A short kick, wooden crack and open fifth share the current chord.
let lastBrake=-Infinity
function brakeSound(power){
 if(!ctx||muted)return
 const t=ctx.currentTime,gap=t-lastBrake
 if(gap<.085)return
 lastBrake=lastHit=t
 const root=rootAtPlayhead(),level=power*Math.min(1,.46+gap*2)
 pluck(t,340,root,.32*level,.15)
 pluck(t,560,root*2,.16*level,.085,'triangle')
 tapSound(t,.25*level)
 pluck(t+.026,root*6,root*6,.085*level,.21)
 pluck(t+.039,root*8,root*8,.048*level,.23)
}
function holdSound(active){
 if(!ctx)return
 if(!holdGain){
  holdGain=ctx.createGain();holdGain.gain.value=0;holdGain.connect(master)
  holdVoices=[2,3].map(ratio=>{
   const osc=ctx.createOscillator()
   osc.frequency.value=rootAtPlayhead()*ratio
   osc.connect(holdGain);osc.start()
   return osc
  })
 }
 const t=ctx.currentTime
 holdGain.gain.setTargetAtTime(active?.021:0,t,active?.045:.033)
 if(active){
  tuneHold(rootAtPlayhead(),t)

 }
}
function tuneHold(root,t){
 holdVoices.forEach((voice,i)=>{
  voice.frequency.cancelScheduledValues(t)
  voice.frequency.setTargetAtTime(root*(2+i),t,.018)
 })
}
// Soft pulse and bass outline the meter under the four solo voices.
const bass=[87.31,87.31,87.31,116.54,116.54,130.81,130.81,87.31,
 87.31,87.31,87.31,116.54,116.54,87.31,130.81,87.31,
 87.31,87.31,87.31,87.31,116.54,87.31,130.81,130.81,
 87.31,87.31,87.31,87.31,116.54,87.31,130.81,87.31]
// Close voicings of F, Bb, C7. Give the current solo room by staggering
// the synth bed, bell flash, bowed answer and woody offbeat.
function harmony(i,t){
 const bar=Math.floor(i/4)%32,root=bass[bar]
 const chord=root===87.31?[174.61,220,261.63]:root===116.54?[174.61,233.08,293.66]:[164.81,196,233.08]
 for(let k=0;k<chord.length;k++)chord[k]*=keyRatio(i)
 const beat=i%4,solo=route[passageAt(beatTime(i))].part
 if(beat===0){
  for(const f of chord){
   const osc=ctx.createOscillator(),g=ctx.createGain()
   osc.frequency.value=f
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(solo===1?.016:.028,t+.09)
   g.gain.linearRampToValueAtTime(0,t+4*fastBeat)
   osc.connect(g).connect(master);osc.start(t);osc.stop(t+4*fastBeat)
  }
  // Short bell overtones at the start of alternate bars.
  if(bar%2===0&&solo!==0)pluck(t,chord[2]*4,chord[2]*4,.024,.42)
 }
 if(beat===2&&solo!==2){
  const f=chord[1],osc=ctx.createOscillator(),g=ctx.createGain()
  osc.type='triangle';osc.frequency.setValueAtTime(f*.966,t)
  osc.frequency.exponentialRampToValueAtTime(f,t+.075)
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.043,t+.075)
  g.gain.linearRampToValueAtTime(0,t+.49)
  osc.connect(g);g.connect(master);g.connect(room);osc.start(t);osc.stop(t+.49)
 }
 if(beat%2&&solo!==3){
  const f=chord[beat===1?0:2]
  pluck(t+fastBeat/2,f,f,.056,.16)
  pluck(t+fastBeat/2,f*4,f*4,.016,.072)
 }
}
function twinSound(n,hit,t,offset){
 if(!ctx||muted)return
 if(hit){
  pluck(t,n.hz*2,n.hz*2,.048,.18)
  pluck(t+.065,n.hz*3,n.hz*3,.032,.15)
 }else{
  // Two broken, detuned echoes retain this planet's effect send.
  const up=offset>0
  for(let j=0;j<2;j++){
   const at=t+j*.082,o=ctx.createOscillator(),g=ctx.createGain()
   o.type=['sine','triangle','triangle','sine'][n.part]
   o.frequency.setValueAtTime(n.hz*(up?1.21:.89),at)
   o.frequency.exponentialRampToValueAtTime(n.hz*(up?1.55+j*.35:.7-j*.22),at+.074)
   g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.085,at+.007)
   g.gain.exponentialRampToValueAtTime(.0001,at+.124)
   o.connect(g);g.connect(master);g.connect(n.part===1?echo:room)
   o.start(at);o.stop(at+.124)
  }
 }
}
// Waltz voicings in F. The pickup belongs to the incoming key.
const waltzChords={
 F:[87.31,174.61,220,261.63],Bb:[116.54,174.61,233.08,293.66],
 C:[130.81,164.81,196,261.63],G7:[98,174.61,246.94,293.66],
 A7:[110,196,220,277.18],Dm:[73.42,174.61,220,293.66]
}
const waltzBars=[['F','Bb','G7','C','A7','Dm','Bb','F'],['F','C','Dm','C','F','C','Bb','F']]
function wishChord(i){
 const pos=Math.max(0,i)%24
 if(pos<1||pos>=20&&pos<22)return waltzChords.C
 return waltzChords[waltzBars[Math.floor(i/24)%2][Math.floor((pos-1)/3)]]
}
function waltz(i,t){
 if(!ctx||muted)return
 if(i<0){tapSound(t,i===-3?.15:.07);return}
 const [low,a,b,c]=wishChord(i).map(f=>f*keyRatio(i))
 const beat=(i+2)%3,fast=i>=roundBeats
 const len=fast?fastBeat:beatLength
 if(holding&&holdVoices)tuneHold(low,t)
 tapSound(t,beat===0?.104:.061)
 if(beat===0){
  pluck(t,low,low,.15,1.56*len,'triangle')
  pluck(t,a,a,.05,2*len)
  if(fast)for(const f of [a,b,c])pluck(t,f,f,.034,3*len)
 }else{
  for(const f of beat===1?[a,b,c]:[b,c])pluck(t,f,f,fast?.05:.04,.84*len,'triangle')
  if(fast){
   const chime=beat===1?c*2:b*2
   pluck(t+len/2,chime,chime,.032,.48*len)
  }
 }
}
function pulse(i,t){
 if(wish)return waltz(i,t)
 if(i>=128&&ctx&&!muted)harmony(i,t)
 const ratio=keyRatio(i)
 // Anticipate the next key with its dominant on the last beat of the phrase.
 if(i>=0&&i<255&&i%32===31&&ctx&&!muted){
  const root=130.81*keyRatio(i+1),len=i<128?beatLength:fastBeat
  for(const r of [1,1.25992,1.49831])pluck(t,root*r,root*r,.054,len*1.1,'triangle')
  if(holding&&holdVoices)tuneHold(root,t)
 }
 i%=128
 if(holding&&holdVoices&&i>=0&&i%4===0)tuneHold(bass[i/4]*ratio,t)
 if(!ctx||muted)return
 tapSound(t,i%2?.13:.06)
 if(i>=0&&i%2===0){
  let hz=bass[Math.floor(i/4)]*ratio*(i%4===2?1.5:1)
  pluck(t,hz,hz,.118,.55,'triangle')
 }
}
// Bend the planet's own partials together, retaining its filter, room and delay.
function bendMiss(param,hz,offset,t,dur){
 const amount=Math.min(1,Math.abs(offset)/6)
 const peak=offset>0?8+7*amount:-7-8*amount
 const semis=offset>0?[2,5,peak,peak-4,peak-1]:[-2,-4,peak,peak+3,peak]
 const times=[0,.26,.31,.6,1]
 semis.forEach((semi,i)=>{
  const f=hz*2**(semi/12)
  if(i===0)param.setValueAtTime(f,t)
  else param.exponentialRampToValueAtTime(f,t+times[i]*dur)
 })
}
function note(n,hit,t,offset){
 if(!ctx||muted)return
 const {hz,part}=n
 const accent=hit&&(wish?n.beat%3===1:n.beat%4===0),sustain=Math.max(.64,Math.min(2.45,n.length/.52))
 const bus=ctx.createGain(),wet=ctx.createGain()
 bus.gain.value=[.85,.66,.74,.92][part]*(hit?1:.82)
 bus.connect(master);bus.connect(wet)
 wet.gain.value=[.29,.19,.18,.15][part];wet.connect(part===1?echo:room)
 function tone(ratio,amp,dur,type='sine',slide=1,vibrato=false){
 dur*=sustain
 let osc=ctx.createOscillator(),gain=ctx.createGain()
 osc.type=type
 if(hit){
  osc.frequency.setValueAtTime(hz*ratio*slide,t)
  osc.frequency.exponentialRampToValueAtTime(hz*ratio,t+Math.min(.066,dur*.55))
 }else{
  const crack=Math.min(n.length-.10,[.28,.23,.31,.19][part])
  dur=Math.min(dur,crack)
  bendMiss(osc.frequency,hz*ratio,offset,t,crack)
 }
 if(vibrato){
 let lfo=ctx.createOscillator(),depth=ctx.createGain()
 lfo.frequency.value=hit?6.8:12;depth.gain.setValueAtTime(0,t);depth.gain.linearRampToValueAtTime(hit?27:72,t+(hit?.16:.07))
 lfo.connect(depth).connect(osc.detune);lfo.start(t);lfo.stop(t+dur)}
 let node=osc
 if(type==='sawtooth'||type==='square'){
 let filter=ctx.createBiquadFilter();filter.type='lowpass';filter.Q.value=part===1?4:1
 filter.frequency.setValueAtTime(Math.min(hz*8,7200),t);filter.frequency.exponentialRampToValueAtTime(hz*(part===1?1.15:2.8),t+dur*.65)
 osc.connect(filter);node=filter}
 node.connect(gain).connect(bus)
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(amp,t+.009)
 if(hit)gain.gain.exponentialRampToValueAtTime(amp*.52,t+dur*.34)
 else{
  gain.gain.linearRampToValueAtTime(amp*.15,t+dur*.27)
  gain.gain.linearRampToValueAtTime(amp*.86,t+dur*.36)
 }
 gain.gain.exponentialRampToValueAtTime(.0001,t+dur);osc.start(t);osc.stop(t+dur)
 }
 function drum(freq){
 let src=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter()
 src.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=2
 src.connect(f).connect(g).connect(bus);g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);src.start(t)}
 switch(part){
 case 0:
 tone(1,.27,.93);tone(2,.096,.49);tone(3.01,.05,.34);tone(5.38,.025,.16);break
 case 1:
 tone(1,.09,.48,'sawtooth',1.03);tone(1.009,.063,.43,'square');tone(.5,.21,.45)
 if(accent)tone(59/hz,.29,.24,'sine',3.2)
 break
 case 2:
 // Bowed lead, bent gong partials and clapper
 tone(1,.105,.68,'sawtooth',.946,true);tone(1,.17,.66,'sine',.946,true)
 tone(2,.055,.46,'triangle',.946,true);if(accent)drum(2400)
 if(accent)for(let k of [1,1.49,2.36,3.21])tone(k*174.61/hz,.045/k,.82,'sine',1.13)
 break
 case 3:
 tone(1,.32,.49);tone(4,.092,.19);tone(9.1,.035,.09)
 if(accent)tone(92/hz,.105,.23,'sine',1.85);break
 }
}
