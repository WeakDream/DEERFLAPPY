// Both registers share a melody cursor. Create the audio graph on the first gesture.
let master,echo,room,noise
function initAudio(){
 ctx=new AudioContext()
 master=ctx.createDynamicsCompressor()
 master.threshold.value=-14; master.ratio.value=5
 master.connect(ctx.destination)
 echo=ctx.createDelay();echo.delayTime.value=.185
 let feedback=ctx.createGain();feedback.gain.value=.32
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
function note(dir){
 dots.forEach((o,i)=>o.className=i===beat?'on':'')
 const high=dir<0,accent=[0,3,6,10].includes(beat)
 const hz=(high?523.251:130.813)*2**(melody[beat]/12)
 beat=(beat+1)%melody.length
 if(muted||!window.AudioContext)return
 if(!ctx)initAudio()
 ctx.resume()
 const t=ctx.currentTime,bus=ctx.createGain(),wet=ctx.createGain()
 bus.gain.value=high?.76:1
 bus.connect(master);bus.connect(wet)
 wet.gain.value=[.39,.27,.22,.17][world];wet.connect(world===1?echo:room)
 function tone(ratio,amp,dur,type='sine',slide=1,vibrato=false){
 let osc=ctx.createOscillator(),gain=ctx.createGain()
 osc.type=type;osc.frequency.setValueAtTime(hz*ratio*slide,t)
 osc.frequency.exponentialRampToValueAtTime(hz*ratio,t+Math.min(.066,dur*.55))
 if(vibrato){
 let lfo=ctx.createOscillator(),depth=ctx.createGain()
 lfo.frequency.value=6.8;depth.gain.setValueAtTime(0,t);depth.gain.linearRampToValueAtTime(27,t+.16)
 lfo.connect(depth).connect(osc.detune);lfo.start(t);lfo.stop(t+dur)}
 let node=osc
 if(type==='sawtooth'||type==='square'){
 let filter=ctx.createBiquadFilter();filter.type='lowpass';filter.Q.value=world===1?4:1
 filter.frequency.setValueAtTime(Math.min(hz*8,7200),t);filter.frequency.exponentialRampToValueAtTime(hz*(world===1?1.15:2.8),t+dur*.65)
 osc.connect(filter);node=filter}
 node.connect(gain).connect(bus)
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(amp,t+.006)
 gain.gain.exponentialRampToValueAtTime(amp*.52,t+dur*.24)
 gain.gain.exponentialRampToValueAtTime(.0001,t+dur);osc.start(t);osc.stop(t+dur)
 }
 function drum(freq){
 let src=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter()
 src.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=2
 src.connect(f).connect(g).connect(bus);g.gain.setValueAtTime(.32,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);src.start(t)}
 switch(world){
 case 0:
 tone(1,.27,.93);tone(2,.096,.49);tone(3.01,.05,.34);tone(5.38,.025,.16);break
 case 1:
 tone(1,.13,.48,'sawtooth',1.03);tone(1.009,.09,.43,'square');tone(.5,.21,.45)
 if(!high||accent)tone(59/hz,.29,.24,'sine',3.2)
 else drum(7600);break
 case 2:
 // Bowed lead, bent gong partials and clapper
 tone(1,.18,.68,'sawtooth',.89,true);tone(1,.17,.66,'sine',.89,true)
 tone(2,.055,.46,'triangle',.89,true);drum(high?2900:960)
 if(accent||!high)for(let k of [1,1.49,2.36,3.21])tone(k*(high?390:158)/hz,.064/k,.82,'sine',1.13)
 break
 case 3:
 tone(1,.32,.49);tone(4,.092,.19);tone(9.1,.035,.09)
 tone((high?213:80)/hz,.18,.23,'sine',1.85);drum(high?1750:420);break
 }
}
