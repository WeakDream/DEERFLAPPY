const T=THREE,scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,6,-6,.1,100),renderer=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true})
cam.position.z=30
scene.add(new T.HemisphereLight(0xfff4eb,0xa6baff,1.75))
for(let [x,y,z,col,i] of [[-5,7,4,0xffdfba,2.1],[4,5,-4,0xffebb2,3]]){
 let light=new T.DirectionalLight(col,i);light.position.set(x,y,z);scene.add(light)}
let mats={},sphere=new T.SphereGeometry(1,18,12),cone=new T.ConeGeometry(1,1,16)
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function group(p,x,y,z){return add(p,new T.Group(),x,y,z)}
function ball(p,col,x,y,z,w,h=w,d=w,geo=sphere){
 let mat=mats[col]??=(col[0]=='!'?new T.MeshBasicMaterial({color:col.slice(1)}):new T.MeshStandardMaterial({color:col,roughness:.58}))
 let o=add(p,new T.Mesh(geo,mat),x,y,z);o.scale.set(w,h,d);return o}
const red='#e31632',white='#fff9ec',brown='#a04522',tan='#df803b',black='#23142a',gold='#ffae17',mint='#008973'
const hero=group(scene),s=group(hero,0,-.94),deer=group(hero,-.49,.34)
s.rotation.y=-.29;deer.rotation.y=-.57
ball(s,red,-.38,0,0,1.44,.66,.7)
ball(s,black,-.92,0,0,.32,.68,.705)
ball(s,gold,-.92,0,.68,.19,.21,.05)
for(let k of [-1,1]){
 ball(s,red,-1.78,-k*.18,k*.27,.72,.32,.31).rotation.z=k*.21
 ball(s,black,-2.32,-k*.29,k*.27,.33,.43,.32).rotation.z=-.46
 ball(s,red,.73,-.26,k*.61,1,.286,.28).rotation.z=-.15
 ball(s,white,1.5,-.38,k*.61,.18,.31,.31)
 ball(s,mint,1.83,-.37,k*.61,.37,.29,.29)}
let head=group(s,1.12,.26)
ball(head,white,.14,-.06,0,.96,.87,.89)
ball(head,'#ffb586',.45,.18,0,.73,.65,.78)
for(let k of [-1,1]){
 ball(head,white,.82,-.23,k*.28,.48,.32,.48)
 ball(head,black,1.04,.24,k*.38,.083,.125,.09)
 ball(head,white,.97,.46,k*.38,.087,.073,.18)
 ball(head,'#fc7968',.89,.02,k*.56,.16,.095,.13)}
ball(head,'#fc8964',1.23,.04,0,.23,.19,.22)
ball(head,red,-.26,.93,0,.84,.66,.81).rotation.z=.36
ball(head,red,-.84,.84,0,.61,.32,.39).rotation.z=.44
ball(head,white,-1.34,.53,0,.26)
ball(head,white,.03,.64,0,1.03,.278,1.03).rotation.z=-.14
ball(deer,tan,0,-.24,0,.54,.73,.48)
ball(deer,'#ffd598',.29,-.3,.2,.3,.53,.32)
for(let k of [-1,1]){
 ball(deer,tan,-.22,-.69,k*.57,.35,.43,.22)
 ball(deer,black,-.13,-.99,k*.61,.29,.23,.22)
 ball(deer,tan,.49,-.19,k*.46,.56,.17,.18).rotation.z=-.29
 ball(deer,brown,.91,-.31,k*.46,.19,.19,.185)}
ball(deer,red,-1,.06,0,1.18,.155,.135).rotation.z=-.12
ball(deer,red,-1,-.09,0,.94,.13,.14).rotation.z=.09
ball(deer,red,0,.097,0,.63,.225,.61)
ball(deer,gold,.46,-.02,.44,.154)
let face=group(deer,0,.78)
ball(face,tan,0,0,0,.95,.82,.91)
for(let k of [-1,1]){
 ball(face,tan,-.17,.41,k*.93,.29,.26,.49).rotation.x=-k*.44
 ball(face,'#ffad84',.02,.44,k*1.01,.17,.15,.33).rotation.x=-k*.44
 let horn=group(face,-.16,.51,k*.49)
 ball(horn,brown,0,.44,k*.13,.117,.58,.12).rotation.x=k*.32
 ball(horn,brown,0,.46,k*.37,.102,.33,.105).rotation.x=k*1.1
 ball(horn,brown,0,.76,k*.08,.095,.27,.095).rotation.x=-k*.64
 ball(face,black,.77,.08,k*.46,.114,.174,.125)
 ball(face,white,.846,.15,k*.51,.044)
 ball(face,'#f48156',.62,-.16,k*.62,.13,.089,.12)}
ball(face,'#ffe1ab',.79,-.218,0,.46,.35,.53)
ball(face,red,1.18,-.044,0,.238,.204,.245)
ball(face,white,1.33,.044,.12,.042)
let shape=new T.Shape()
for(let i=0;i<10;i++){let a=i*pi/5,R=i%2?.51:1;shape[i?'lineTo':'moveTo'](Math.sin(a)*R,Math.cos(a)*R)}
shape.closePath()
let starGeo=new T.ExtrudeGeometry(shape,{depth:.19,bevelThickness:.09,bevelSize:.065,bevelSegments:3})
function star(p,x,y,r){return ball(p,gold,x,y,0,r,r,r,starGeo)}
// Branch tiers continue beyond the viewport even with the tip at the opposite edge.
// Batch repeated geometry by material to keep rapid volleys inexpensive on mobile.
function tree(){
 const t=group(scene),branches=group(t)
 star(t,0,0,.28)
 for(let i=0;i<25;i++){
  const w=.55+1.12*(1-Math.exp(-i*.134)),y=-.78-i*.79
  ball(branches,i%2?'#006653':mint,0,y,0,w,1.65,w,cone)
  ball(branches,white,0,y+.22,0,w*.815,1.32,w*.815,cone)
  for(let k=-1;k<=1;k++){
   const theta=k*.82+.12*Math.sin(i*3)
   ball(branches,[red,gold,'!#ffff97'][(i+k+1)%3],w*.89*Math.sin(theta),y-.65,w*.905*Math.cos(theta),.096)
  }
 }
 const batches=new Map()
 for(const b of branches.children){
  if(!batches.has(b.material))batches.set(b.material,[])
  batches.get(b.material).push(b)
 }
 for(const batch of batches.values()){
  const mesh=new T.InstancedMesh(batch[0].geometry,batch[0].material,batch.length)
  batch.forEach((b,i)=>{b.updateMatrix();mesh.setMatrixAt(i,b.matrix)})
  t.add(mesh)
 }
 t.remove(branches)
 return t
}
const demo=tree(),pool=Array.from({length:8},tree),braces=[tree(),tree()]
function placeTree(t,dir,at){
 t.visible=true;t.rotation.z=dir>0?0:pi
 const width=Math.min(1,span*.098)
 t.scale.set(width,Math.max(.72,width),width)
 t.position.set(hero.position.x,y-dir*hero.scale.x*1.7,-.45)
 t.userData={at,dir,base:t.position.y}
}
const items=Array.from({length:12},()=>{
 const item=group(scene)
 const outline=ball(item,'!#8b462b',0,0,-.11,.389,.389,.3,starGeo)
 const body=star(item,0,0,.335)
 const ring=ball(item,'!#fff6ba',0,0,-.15,1,1,1,new T.RingGeometry(.44,.47,32))
 const twin=group(item)
 for(const side of [-1,1]){
  const x=side*.18,y=side*.15
  ball(twin,'!#093156',x,y,.04*side,.31,.31,.24,starGeo)
  ball(twin,side===1?'!#65fff3':'!#ebffff',x,y,.04*side+.085,.257,.257,.22,starGeo)
 }
 item.userData={ring,body,outline,twin};return item
})
let flakes=new Float32Array(450*3)
for(let i=0;i<flakes.length;i+=3){flakes[i]=Math.random()*48-24;flakes[i+1]=Math.random()*12-6;flakes[i+2]=-4}
let snow=new T.BufferGeometry();snow.setAttribute('position',new T.BufferAttribute(flakes,3));scene.add(new T.Points(snow,new T.PointsMaterial({size:.038,color:0xffffff,transparent:true,opacity:.72})))
let world=0,passage=0,span,state='home',time=-lead,elapsed=0,muted=false,bestValue=0
let points=0,combo=0,longest=0,next=0,tick=-4,idx=0,anchor=0,captionAt=0
let y=0,motion=null,contact=-1
let twins=0,turnHint=null,rebound=0
const slideMax=10
let slideCharge=0
function showPower(){
 if(freeGlide()){
  slidePower.classList.remove('ending')
  slidePower.classList.add('ready')
  slidePower.textContent='↕ 单指滑动 ∞'
  return
 }
 if(sliding){slidePower.classList.add('ready');return}
 slidePower.classList.remove('ending')
 slidePower.textContent=slideCharge===slideMax?'双按滑动':'↕ '+slideCharge+' / '+slideMax
 slidePower.classList.toggle('ready',sliding||slideCharge===slideMax)
}
const songClock=()=>ctx?ctx.currentTime:performance.now()/1000
try{bestValue=+localStorage.jingleBest||0}catch{}
// Smooth 1x -> 0.25x -> 1x. Integrate once for playfield time, invert
// the same curve to schedule each beat without pitching down the instruments.
const slowLength=.76
let slowStart=null
function slowPhase(now){
 return slowStart===null?0:T.MathUtils.clamp((now-slowStart)/slowLength,0,1)
}
function playTime(now=songClock()){
 const u=slowPhase(now)
 return now-anchor-.375*slowLength*(u-Math.sin(2*pi*u)/(2*pi))
}
function audioTime(target){
 const now=songClock()
 if(slowStart===null)return Math.max(now,anchor+target)
 let lo=now,hi=Math.max(now,target+anchor+.375*slowLength)
 for(let i=0;i<12;i++){
  const mid=(lo+hi)/2
  if(playTime(mid)<target)lo=mid
  else hi=mid
 }
 return hi
}
function slideTransition(on){
 if(state!=='run')return
 const now=songClock()
 anchor=now-playTime(now)
 slowStart=now
 slowCue.classList.toggle('leaving',!on)
 slowTitle.textContent=on?'滑动开启':'滑动结束'
 slowDetail.textContent=on?'6 秒 · 可松开一指':holding?'松开后轻点起飞':'轻点恢复飞行'
 slowCue.hidden=false
 slowCue.style.opacity=0
}
function resize(){
 backdrop(world);span=W/H*12;cam.left=-span/2;cam.right=span/2;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,2200/W));renderer.setSize(W,H,false)
 if(state!=='home')sizeHero()
 panels()
}
let impactAt=-Infinity,impactPower=0
const shockwaves=[0xfff4be,0x78fff6].map(color=>{
 const ring=new T.Mesh(new T.RingGeometry(.93,1,64),
  new T.MeshBasicMaterial({color,transparent:true,depthWrite:false}))
 ring.visible=false;scene.add(ring);return ring
})
function brakeImpact(speed){
 impactPower=.82+.38*Math.min(1,speed/(speedStep*3))
 impactAt=songClock()
 for(const dir of [-1,1])burst(hero.position.x,y+dir*.39,17)
 brakeSound(impactPower)
 holdSound(true)
 if(!muted)navigator.vibrate?.(16)
}
function animateBrake(){
 const age=songClock()-impactAt
 const squeeze=age<.28?Math.sin((age-.018)*43)*Math.exp(-age*12)*impactPower:0
 sizeHero()
 hero.scale.y*=1-.39*squeeze
 hero.scale.x*=1+.23*squeeze
 shockwaves.forEach((ring,i)=>{
  const u=(age-.025-i*.043)/.24
  ring.visible=u>=0&&u<1
  if(!ring.visible)return
  const radius=hero.scale.x*(1.6+5*(1-(1-u)**2))*impactPower
  ring.position.set(hero.position.x,y,.9)
  ring.scale.set(radius,radius*(i?.35:.87),1)
  ring.material.opacity=(1-u)**2
 })
 braces.forEach((t,i)=>{
  if(!holding&&age>=.2){t.visible=false;return}
  placeTree(t,i?-1:1,time)
  const retreat=holding?0:Math.max(0,(age-.095)/.105)**2*14
  const gap=1.6*Math.max(0,1-age/.045)**2+retreat+.12+.028*Math.sin(elapsed*5)
  t.position.y-=t.userData.dir*(gap-.46*squeeze)
  t.scale.x*=1+.32*squeeze
 })
}
function sizeHero(){
 hero.scale.setScalar(Math.min(.37,span*.048))
 hero.position.x=-span*.215
}
function hud(){
 showPower()
 score.innerHTML='★ '+points+' / '+song.length+'<span>'+combo+' 连击</span>'
 best.textContent='★　最佳 '+bestValue
}
function caption(){
 world=route[passage].part;backdrop(world);captionAt=time
 cin.hidden=false
 const replay=time>=encoreAt,launch=route[passage].beat===128
 if(launch){
  slideCharge=0
  if(sliding)slideEnd=Infinity
  else activateSlide()
  showPower()
 }
 if(launch||passage===0){
  if(ctx)echo.delayTime.setValueAtTime((replay?fastBeat:beatLength)/2,ctx.currentTime)
 }
 const label=launch?'ENCORE　·　192 BPM':replay?'加速重奏':passage>=4?'尾声':'ORBIT　0'+(world+1)
 cin.innerHTML='<small>—　'+label+'　—</small>'+(launch?'高潮 · 单指自由滑动':planet.textContent+' · '+instrument.textContent)
 track.textContent=replay?'♫　高潮　192 BPM':'♫　首遍　138 BPM'

}
function begin(){
 initAudio();clearControls();impactAt=-Infinity;slowStart=null;slowCue.hidden=true;controls.hidden=false
 passage=world=points=idx=next=combo=longest=y=0
 slideCharge=twins=rebound=0;turnHint=null;hint.hidden=true;slidePower.hidden=false
 motion=null;contact=-1;cue.until=null;tick=-4;state='run';time=-lead;anchor=songClock()+lead
 for(const o of [...pool,...items,...sparks,demo])o.visible=false
 home.hidden=true;meter.hidden=pause.hidden=score.hidden=false
 hero.position.y=hero.rotation.z=0;sizeHero();hud();caption()
}
start.onclick=begin

// Count whole impulses so even after many taps equal braking reaches exact zero.
const maxSteps=4
// Ramp up over 90 ms, brake immediately. Integrate the ramp so input timing
// stays independent of refresh rate.
function velocityAt(t=time){
 if(!motion)return 0
 const {steps,initial=0,at,ramp=0}=motion
 const age=Math.max(0,t-at)
 const base=steps*speedStep
 return base+(ramp?(initial-base)*Math.max(0,1-age/ramp):0)
}
function heightAt(t){
 if(!motion)return 0
 const {steps,initial=0,at,from,ramp=0}=motion
 const age=Math.max(0,t-at),span=Math.min(age,ramp)
 return from+steps*speedStep*age+(ramp?(initial-steps*speedStep)*span*(1-span/(2*ramp)):0)
}
function push(dir,at=playTime()){
 if(state!=='run'||holding)return
 y=heightAt(at)
 const prev=motion?.steps??0
 const spring=rebound===dir&&prev===0
 rebound=0
 const steps=T.MathUtils.clamp(prev+dir*(spring?2:1),-maxSteps,maxSteps)
 const initial=velocityAt(at)
 const ramp=dir*prev<0?0:spring?.055:prev===0?.09:.04
 motion={from:y,at,steps,dir,initial,ramp}
 const t=pool[idx++%pool.length]
 placeTree(t,dir,at)
 burst(t.position.x,t.position.y,spring?32:14);strike(dir)
 if(spring&&ctx&&!muted){
  const hz=rootAtPlayhead()*4
  pluck(ctx.currentTime,hz,hz*1.5,.042,.15)
 }
}
sound.onclick=()=>{
 muted=!muted
 if(ctx)output.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.012)
 waves.setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8M19 5q7 7 0 14')
}
function show(title,msg,label,action){
 clearControls()
 slowStart=null;slowCue.hidden=true
 const old=state
 if(old==='run')ctx?.suspend()
 state='paused';heading.textContent=title;info.innerHTML=msg;ok.textContent=label;modal.showModal()
 ok.onclick=()=>{
  modal.close();state=old
  if(old==='run'){ctx?.resume();anchor=songClock()-time}
  action?.()
 }
}
modal.oncancel=e=>{e.preventDefault();ok.click()}
help.onclick=()=>show('星星就是音符','点左侧上升，点右侧下降。<br>随时同时按住两侧急停，松手保持静止。<br>到青色双星处双按，接住后松手，<br>按箭头反向点一下，直接起步 2 档。<br>首遍 10 连击后双按，单指可滑 6 秒。<br>高潮全程单指上下滑，随时松手再滑。<br>键盘可用 ← → 或 A D。','知道了')
pause.onclick=()=>show('演奏暂停','已收集 '+points+' / '+song.length+' 颗星<br>双星　'+twins+'　·　最长连击　'+longest,'继续飞行')
document.onvisibilitychange=()=>{if(document.hidden&&state==='run')pause.click()}
const bounds=new T.Box3()
function outOfFrame(){
 if(Math.abs(y)<6)return false
 bounds.setFromObject(hero,true)
 return bounds.min.y>6||bounds.max.y< -6
}
function finish(clear){
 state='ended';controls.hidden=hint.hidden=slidePower.hidden=true
 bestValue=Math.max(bestValue,points);try{localStorage.jingleBest=bestValue}catch{}
 hud();cue.hidden=cin.hidden=true
 let title=clear?(points===song.length?'完美演奏！':'曲终 · 圣诞快乐'):(y>0?'飞出了画面上沿':'掉出了画面下沿')
 show(title,'《铃儿响叮当》<br>命中 '+points+' / '+song.length+'　·　跑调 '+(next-points)+' 次<br>双星 '+twins+'　·　最长连击 '+longest+'　·　最佳 '+bestValue,'再奏一次',begin)
}
function judge(){
 // Remember contact near the leading edge. Play at the scheduled beat,
 // with a short grace period for late catches.
 while(next<song.length){
  const n=song[next],delta=n.at-time
  if(delta>(n.turnDir?.18:.11))break
  const twin=!!n.turnDir
  if(Math.abs(n.y-y)<(twin?1.42:1.04)&&(!twin||holding))contact=next
  if(delta>.035)break
  const hit=contact===next
  if(!hit&&delta>-.085)break
  const offset=y-n.y
  const when=audioTime(n.at)
  note(n,hit,when,offset)
  if(twin){
   twinSound(n,hit,when,offset)
   rebound=hit&&!sliding&&velocityAt()===0?n.turnDir:0
   turnHint={dir:n.turnDir,until:n.at+Math.min(.78,n.length+.18)}
  }
  if(hit){
   if(twin)twins++
   const wasReady=slideCharge===slideMax
   if(!freeGlide()&&!sliding)slideCharge=Math.min(slideMax,slideCharge+1)
   if(!wasReady&&slideCharge===slideMax){
    activateSlide()
    slidePower.animate([{transform:"scale(1.18)"},{transform:"scale(1)"}],350)
   }
   points++;combo++;longest=Math.max(longest,combo)
   burst(hero.position.x,n.y,twin?32:22)
  }else{
   combo=0
   if(slideCharge<slideMax)slideCharge=0
   burst(hero.position.x,n.y,9,true)
  }
  if(!twin)rebound=0
  next++;hud()
  if(!hit||twin||combo%10===0){
   cue.textContent=twin?(hit?'双星命中！':'双星漏接'):hit?combo+' 连击！':(offset>0?'唱高啦 ↗':'唱低啦 ↘')
   cue.style.color=hit?'#fff1a9':'#ffd6dd';cue.hidden=false;cue.until=time+.43
  }
 }
}
function flight(){
 time=playTime()
 updateSlide()
 flushPending(time)
 const section=passageAt(time)
 if(section!==passage){passage=section;caption()}
 const age=time-captionAt
 cin.style.opacity=Math.min(1,Math.max(0,((route[passage].beat===128?2.55:passage>=4?1.23:2.15)-age)*3))
 cin.hidden=+cin.style.opacity===0
 fill.style.transform='scaleX('+Math.max(0,Math.min(1,time/duration))+')'
 while(tick<totalBeats&&beatTime(tick)<time+.09){
  pulse(tick,audioTime(beatTime(tick)));tick++
 }
 y=heightAt(time);hero.position.y=y
 const kick=motion?Math.max(0,1-(time-motion.at)/.18)*motion.dir:0
 const v=velocityAt()
 hero.rotation.z=.34*Math.tanh(v*.077)+kick*.105+.022*Math.sin(elapsed*4)
 deer.rotation.z=-.12*kick
 deer.position.y=.34-.14*kick
 head.rotation.z+=.13*kick
 face.rotation.z+=.105*kick
 if(holding)hero.rotation.z=0
 animateBrake()
 if(outOfFrame()){finish(false);return}
 if(time>=duration){finish(true);return}
 if(time<-.12&&!motion){
  cue.hidden=false;cue.style.color='#fff3bc';cue.textContent='点左侧 ↑　'+Math.ceil(-time/beatLength)
 }else if(Math.abs(y)>4.15&&y*v>0){
  cue.hidden=false;cue.style.color='#ffd6dd';cue.textContent='双按急停'
 }else if(!cue.until||time>cue.until)cue.hidden=true
 judge()
 const shift=transitionAt(time)
 const upcoming=song[next]
 const turnSoon=upcoming?.turnDir&&upcoming.at-time<.8
 let label=''
 if(turnSoon){
  const aligned=Math.abs(upcoming.y-y)<1.42
  if(aligned)label=sliding?'对准双星 · 稳住':holding?'对准双星 · 保持双按':freeGlide()?'滑动稳住 · 接双星':'青色双星 · 双按急停'
  else if(sliding||freeGlide())label=upcoming.y>y?'向上滑至双星 ↑':'向下滑至双星 ↓'
  else label='靠近双星再急停'
 }
 else if(turnHint&&time<turnHint.until){
  const up=turnHint.dir>0
  label=sliding||freeGlide()?(up?'向上滑 ↑':'向下滑 ↓'):(holding?'松开 · ':'')+(up?'点左侧 ↑':'点右侧 ↓')+(rebound?' ×2':'')
 }else if(shift)label='转调  ·  '+keyNames[Math.floor(shift.beat/32)]+' → '+shift.key
 hint.hidden=!label
 if(hint.textContent!==label)hint.textContent=label
 const speed=span*(mobile?.44:.32)
 const travel=t=>beatAt(t)*beatLength
 for(let t of pool)if(t.visible){
  const u=t.userData,a=time-u.at
  t.position.x=hero.position.x-Math.max(0,a-.045)*speed*1.15
  t.position.y=u.base+u.dir*(Math.min(.5,a*10)-Math.max(0,1-a*28)**2*5-Math.max(0,a-.25)*17)
  if(a>.98||t.position.x<-span/2-1.6)t.visible=false
 }
 items.forEach((o,i)=>{
  const n=song[next+i]
  if(!n||(n.beat*beatLength-travel(time))*speed>span*.715+.55){o.visible=false;return}
  const twin=!!n.turnDir
  o.visible=true;o.position.set(hero.position.x+(n.beat*beatLength-travel(time))*speed,n.y,.85)
  o.rotation.z=Math.sin(elapsed*3+n.beat)*.13
  o.scale.setScalar(Math.min(1,span*.105))
  o.userData.outline.visible=o.userData.body.visible=!twin
  o.userData.twin.visible=twin
  o.userData.ring.visible=i===0
  if(!i)o.userData.ring.scale.setScalar(1.14+.13*Math.cos((n.beat-beatAt(time))*2*pi))
 })
}
const sparks=Array.from({length:88},(_,i)=>{
 let o=ball(scene,i%2?'!#ffe067':'!#fff9d2',0,0,0,.04);o.visible=false;return o})
let cursor=0
function burst(x,y,count,miss=false){
 for(let i=0;i<count;i++){
 let o=sparks[cursor++%sparks.length],a=Math.random()*pi*2
 o.material=miss?mats[red]:mats[i%2?"!#ffe067":"!#fff9d2"];o.position.set(x,y,1.4);o.visible=true
 o.userData={vx:Math.cos(a)*2-1.6,vy:Math.sin(a)*2,life:.3+Math.random()*.36}
 }}
let last=performance.now()
function frame(now){
 requestAnimationFrame(frame)
 let dt=Math.min(.05,(now-last)/1000);last=now
 if(state==='paused')return
 if(slowStart!==null){
  const u=slowPhase(songClock())
  dt*=1-.75*Math.sin(pi*u)**2
  slowCue.style.opacity=Math.min(1,u*7,(1-u)*5)
  if(u>=1){anchor+=.375*slowLength;slowStart=null;slowCue.hidden=true}
 }
 elapsed+=dt
 let a=elapsed
 for(let i=0;i<flakes.length;i+=3){
 flakes[i]-=dt*(.5+i%7*.18);flakes[i+1]-=dt*(.5+i%5*.2)
 if(flakes[i]<-24)flakes[i]+=48;if(flakes[i+1]<-6)flakes[i+1]+=12}
 snow.attributes.position.needsUpdate=true;snow.setDrawRange(0,450)
 face.rotation.z=.055*Math.sin(3*a);head.rotation.z=.06*Math.cos(3*a)
 if(state==='home'){
 let z=Math.min(span*(mobile?.132:.074),mobile?.97:1.22)
 hero.scale.setScalar(z);hero.position.set(mobile?0:span*.197,(mobile?-2:.24)+.135*Math.sin(a*2),0)
 hero.rotation.z=.113+.036*Math.sin(a*2)
 demo.scale.setScalar(z*1.08);demo.position.set(hero.position.x-.37*z,hero.position.y-2*z,-.7)
 }else flight()
 if(Math.random()<dt*26)burst(hero.position.x-2.25*hero.scale.x,hero.position.y-hero.scale.x*(1+2*hero.rotation.z)+Math.random()*.3,1)
 for(let o of sparks)if(o.visible){
 let u=o.userData;u.life-=dt;o.visible=u.life>0
 o.position.x+=dt*u.vx;o.position.y+=dt*u.vy;o.scale.setScalar(u.life*.099)}
 panels();renderer.render(scene,cam)
}
resize();window.onresize=resize;hud();pool.concat(items,braces).forEach(o=>o.visible=false)
requestAnimationFrame(frame)
