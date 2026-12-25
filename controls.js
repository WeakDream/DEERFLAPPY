// Keep each finger assigned to its starting half, even if it slips across center.
const pressed=new Map(),fingers=new Map()
// The pickup to the reprise opens after the last first-pass note.
const freeGlide=()=>time>=glideAt
let dragStart=null,sliding=false
function enterGlide(){
 sliding=true
 pending=null
 rebound=0
 y=T.MathUtils.clamp(heightAt(glideAt),-5.1,5.1)
 motion={from:y,at:time,steps:0,dir:0}
 pool.forEach(t=>t.visible=false)
 if(fingers.size)setHold(true,time,true)
 resetDrag()
 controls.hidden=true
 showPower()
}
function resetDrag(){
 const [id,center]=fingers.entries().next().value||[]
 dragStart=sliding&&id!==undefined?{id,center,y}:null
 lockLabel.textContent=sliding?'↕ 单指滑动':'❄ 悬停'
}
function slideFinger(e){
 if(!fingers.has(e.pointerId))return
 fingers.set(e.pointerId,e.clientY)
 if(!sliding||dragStart?.id!==e.pointerId||state!=='run')return
 const delta=dragStart.center-e.clientY
 const dest=T.MathUtils.clamp(dragStart.y+delta*16/innerHeight,-5.1,5.1)
 motion.from=y=dest
}
window.addEventListener('pointermove',slideFinger)
const keyDirs={ArrowLeft:1,KeyA:1,ArrowRight:-1,KeyD:-1}
let pending=null,holding=false
function renderControls(){
 const dirs=new Set(pressed.values())
 upPad.classList.toggle('lit',dirs.has(1))
 downPad.classList.toggle('lit',dirs.has(-1))
 lockLabel.hidden=!holding
}
function setHold(active,at,soft=false){
 if(active===holding)return
 if(active)pending=null
 holding=active
 if(active){
  const speed=Math.abs(velocityAt(at))
  y=heightAt(at)
  motion={from:y,at,steps:0,dir:0}
  pool.forEach(t=>t.visible=false)
  if(!soft)brakeImpact(speed)
 }else{
  holdSound(false)
 }
 resetDrag();renderControls()
}
function clearControls(){
 fingers.clear();pressed.clear();pending=null;setHold(false);renderControls()
}
// A short chord window prevents the earlier finger from nudging the player.
// Backdate a single impulse to the actual touch, including a quick tap.
function flushPending(now,force=false){
 if(pending&&(force||now-pending.at>=.05)){
  push(pending.dir,pending.at)
  pending=null
 }
}
function press(id,dir){
 if(state!=='run'||pressed.has(id))return
 const at=playTime()
 flushPending(at)
 pressed.set(id,dir)
 if(sliding&&fingers.has(id)){
  setHold(true,at,true)
  renderControls();return
 }
 if(new Set(pressed.values()).size===2)setHold(true,at)
 else{
  flushPending(at,true)
  pending={id,dir,at}
 }
 renderControls()
}
function release(id,cancelled=false){
 if(!pressed.delete(id))return
 if(fingers.delete(id))resetDrag()
 if(pending?.id===id){
  if(cancelled)pending=null
  else flushPending(playTime(),true)
 }
 if(sliding&&fingers.size){renderControls();return}
 if(new Set(pressed.values()).size<2)setHold(false)
 renderControls()
}
window.addEventListener('pointerdown',e=>{
 if(state!=='run'||e.button!==0||e.target.closest('button,dialog'))return
 e.preventDefault()
 document.body.setPointerCapture(e.pointerId)
 fingers.set(e.pointerId,e.clientY)
 press(e.pointerId,e.clientX<innerWidth/2?1:-1)
 resetDrag()
})
window.addEventListener('pointerup',e=>release(e.pointerId))
for(const name of ['pointercancel','lostpointercapture']){
 window.addEventListener(name,e=>release(e.pointerId,true))
}
window.addEventListener('keydown',e=>{
 if(e.repeat||modal.open||state!=='run')return
 if(e.code==='Escape')pause.click()
 if(keyDirs[e.code]){e.preventDefault();press(e.code,keyDirs[e.code])}
})
window.addEventListener('keyup',e=>release(e.code))
window.addEventListener('blur',clearControls)
window.addEventListener('contextmenu',e=>{if(state==='run')e.preventDefault()})
