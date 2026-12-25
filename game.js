const T=THREE,scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,6,-6,.1,100),renderer=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true})
cam.position.z=30
scene.add(new T.HemisphereLight(0xfff4eb,0xa6baff,1.75))
for(let [x,y,z,col,i] of [[-5,7,4,0xffdfba,2.1],[4,5,-4,0xffebb2,3]]){
 let light=new T.DirectionalLight(col,i);light.position.set(x,y,z);scene.add(light)}
let mats={},sphere=new T.SphereGeometry(1,28,18),cone=new T.ConeGeometry(1,1,16)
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
function tree(){
 let t=group(scene)
 star(t,0,0,.28)
 for(let i=0;i<5;i++){
 let w=.55+i*.14,y=-.78-i*.63
 ball(t,i%2?'#006653':mint,0,y,0,w,1.36,w,cone)
 ball(t,white,0,y+.18,0,w*.78,1.07,w*.78,cone)
 for(let k=-1;k<=1;k++)ball(t,[red,gold,'!#ffff97'][(i+k+1)%3],w*k*.61,y-.48,w*(k?.59:.86),.09)}
 ball(t,'#045546',0,-12,0,.83,16,.83,new T.CylinderGeometry(1,1,1,12))
 return t}
let demo=roots(),pool=Array.from({length:16},(_,i)=>i%2?tree():roots()),items=Array.from({length:12},()=>star(scene,0,0,.34))
let flakes=new Float32Array(450*3)
for(let i=0;i<flakes.length;i+=3){flakes[i]=Math.random()*48-24;flakes[i+1]=Math.random()*12-6;flakes[i+2]=-4}
let snow=new T.BufferGeometry();snow.setAttribute('position',new T.BufferAttribute(flakes,3));scene.add(new T.Points(snow,new T.PointsMaterial({size:.038,color:0xffffff,transparent:true,opacity:.72})))
let world=0,span,state='home',speed,y,v,time,points,idx,elapsed=0,beat=0,muted=false,ctx,bestValue=0
try{bestValue=+localStorage.orbitBest||0}catch{}
function resize(){
 backdrop(world);span=W/H*12;cam.left=-span/2;cam.right=span/2;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(W,H,false)
}
resize();window.onresize=resize
const melody=[4,4,4,4,4,4,4,7,0,2,4]
const dots=melody.map(()=>track.appendChild(document.createElement('em')))
function reset(){
 pool.concat(items).forEach(o=>o.visible=false)
 best.textContent='★　最佳 '+bestValue;demo.visible=home.hidden===false
}
reset()
function enter(){
 backdrop(world);time=0;y=v=0;reset();state='intro';cin.hidden=false
 cin.innerHTML='<div><small>—　ORBIT　0'+(world+1)+'　—</small>'+planet.textContent+'<small>'+gravity.textContent+ '　·　'+['标准重力','低重力','反向重力','强重力'][world]+'</small><small>'+['冰晶铃 · 空间混响','电子合成器 · 回声','京胡与锣鼓 · 滑音','木琴与手鼓 · 短混响'][world]+'</small></div>'
 items.forEach((o,i)=>{o.position.x=span*.32+i*Math.min(3.5,span*.38);o.position.y=Math.sin(i*1.19+world)*2.65;o.visible=true})
}
function begin(){
 world=points=idx=beat=0;dots.forEach(o=>o.className='')
 home.hidden=true;pause.hidden=score.hidden=false;score.textContent='★ 0';enter()
}
start.onclick=begin
function push(dir){
 if(state!=='run')return
 let t=pool[(idx++%8)*2+(dir<0?1:0)];t.visible=true;t.rotation.z=dir>0?0:pi;t.scale.setScalar(Math.min(1,span*.1))
 t.position.set(hero.position.x,y-dir*(hero.scale.x*1.52+.02),-.4)
 t.userData={age:0,dir,target:t.position.y};v=dir*5.9;burst(t.position.x,t.position.y,18);note(dir)
}
window.onpointerdown=e=>{if(!e.target.closest('button,dialog'))push(e.clientY<H/2?-1:1)}
sound.onclick=()=>{muted=!muted;if(ctx){if(muted)ctx.suspend();else ctx.resume()};waves.setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8M19 5q7 7 0 14')}
function show(title,msg,label,action){
 let old=state;state='paused';heading.textContent=title;info.innerHTML=msg;ok.textContent=label;modal.showModal()
 ok.onclick=()=>{modal.close();state=old;action?.()}}
modal.oncancel=e=>{e.preventDefault();ok.click()}
help.onclick=()=>show('飞行指南','点击上半屏召唤倒挂树，高音下压。<br>点击下半屏召唤倒置树根，低音上托。<br>也可用 ↓ 下压、↑ 上升。<br>收集金星，每 16 秒切换星球和音色。<br>完全飞出画面上沿或下沿才会失败。','知道了')
pause.onclick=()=>show('飞行暂停','已收集 '+points+' 颗金星','继续飞行')
window.onkeydown=e=>{if(e.repeat||modal.open)return
 if(e.key==='Escape'&&state==='run')pause.click()
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();push(e.key==='ArrowUp'?1:-1)}}
document.onvisibilitychange=()=>{if(document.hidden&&state==='run')pause.click()}
const bounds=new T.Box3()
function outOfFrame(z){
 if(Math.abs(y)<6)return false
 hero.position.y=y;hero.rotation.z=Math.max(-.38,Math.min(.38,v*.044))
 bounds.setFromObject(hero,true)
 return bounds.min.y>6||bounds.max.y< -6
}
function finish(){
 bestValue=Math.max(bestValue,points);try{localStorage.orbitBest=bestValue}catch{}
 best.textContent='★　最佳 '+bestValue
 show(y>0?'飞出了画面上沿':'掉出了画面下沿',planet.textContent+'　·　收集 '+points+' 颗金星<br>最佳纪录　'+bestValue,'再飞一次',begin)}

const sparks=Array.from({length:88},(_,i)=>{
 let o=ball(scene,i%2?'!#ffe067':'!#fff9d2',0,0,0,.04);o.visible=false;return o})
let cursor=0
function burst(x,y,count){
 for(let i=0;i<count;i++){
 let o=sparks[cursor++%sparks.length],a=Math.random()*pi*2
 o.position.set(x,y,1.4);o.visible=true
 o.userData={vx:Math.cos(a)*2-1.6,vy:Math.sin(a)*2,life:.3+Math.random()*.36}
 }}
let last=performance.now()
function frame(now){
 requestAnimationFrame(frame)
 let dt=Math.min(.05,(now-last)/1000);last=now
 if(state==='paused')return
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
 }else{
 let z=Math.min(.39,span*.047);hero.scale.setScalar(z);hero.position.x=-span*.215
 time+=dt
 if(state==='intro'){
 cin.style.opacity=Math.min(1,(2-time)*3)
 if(time>=2){cin.hidden=true;state='run';time=0}
 }else{
 speed=Math.min(5.2,span*.47)
 v-=worlds[world][1]*10*dt;y+=v*dt
 for(let t of pool)if(t.visible){
 let u=t.userData;u.age+=dt;if(u.age>.09)t.position.x-=speed*dt
 t.position.y=u.target+u.dir*Math.min(.35,u.age*5)-u.dir*(Math.max(0,1-u.age*19)**2*6+Math.max(0,u.age-.48)*8)
 if(u.age>2)t.visible=false}
 for(let o of items) {
 o.position.x-=speed*dt;o.rotation.y=a*2+o.position.y
 if(o.position.x<-span/2-1){o.position.x+=items.length*Math.min(3.5,span*.38);o.visible=true}
 if(o.visible&&Math.hypot(o.position.x-hero.position.x,o.position.y-y)<.88){burst(o.position.x,o.position.y,22);o.visible=false;score.textContent='★ '+(++points)}
 }
 if(outOfFrame(z))finish()
 else if(time>=16){world=(world+1)%worlds.length;enter()}
 }
 hero.position.y=y;hero.rotation.z=Math.max(-.38,Math.min(.38,v*.044))
 }
 if(state!=='intro'&&Math.random()<dt*26)burst(hero.position.x-2.25*hero.scale.x,hero.position.y-hero.scale.x*(1+2*hero.rotation.z)+Math.random()*.3,1)
 for(let o of sparks)if(o.visible){
 let u=o.userData;u.life-=dt;o.visible=u.life>0
 o.position.x+=dt*u.vx;o.position.y+=dt*u.vy;o.scale.setScalar(u.life*.099)}
 panels();renderer.render(scene,cam)
}
requestAnimationFrame(frame)




