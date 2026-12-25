// Keep each finger assigned to its starting half, even if it slips across center.
const pressed=new Map(),fingers=new Map()
// Only finger displacement after the encore starts can move the clamped pair.
let dragStart=null,sliding=false
// Spend only at a new two-finger hold, or on the downbeat if that hold
// bridges into the encore. Re-anchoring a pointer never spends a second charge.
function activateSlide(){
 if(!holding||sliding||fingers.size!==2||slideCharge<slideMax)return
 slideCharge=0
 sliding=true
 showPower()
}
function midpoint(){
 if(fingers.size!==2)return null
 const [a,b]=fingers.values()
 return (a+b)/2
}
function resetDrag(){
 const center=midpoint()
 dragStart=holding&&sliding&&time>=encoreAt&&center!==null?{center,y}:null
 lockLabel.textContent=dragStart?'↕ 双指滑动':'❄ 悬停'
}
function slideFinger(e){
 if(!fingers.has(e.pointerId))return
 fingers.set(e.pointerId,e.clientY)
 if(!sliding||!holding||time<encoreAt||!dragStart||state!=='run')return
 const delta=dragStart.center-midpoint()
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
function setHold(active,at){
 if(active===holding)return
 if(active){
  pending=null
  const turn=transitionAt(at)
  if(!turn||charge<chargeMax||at>turn.at+.085)return
  heldStar=turn;charge=0;showPower()
 }
 holding=active
 if(active){
  if(at>=encoreAt)activateSlide()
  y=heightAt(at)
  motion={from:y,at,steps:0,dir:0}
  pool.forEach(t=>t.visible=false)
  burst(hero.position.x,y,18)
 }else{
  sliding=false;showPower()
  braces.forEach(t=>t.visible=false)
 }
 resetDrag();holdSound(active)
}
function clearControls(){
 fingers.clear();pressed.clear();pending=null;setHold(false);renderControls()
}
// A short chord window prevents the earlier finger from nudging the player.
// Backdate a single impulse to the actual touch, including a quick tap.
function flushPending(now,force=false){
 if(pending&&(force||now-pending.at>=(transitionAt(now)?.075:.034))){
  push(pending.dir,pending.at)
  pending=null
 }
}
function press(id,dir){
 if(state!=='run'||pressed.has(id))return
 const at=songClock()-anchor
 flushPending(at)
 pressed.set(id,dir)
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
  else flushPending(songClock()-anchor,true)
 }
 if(new Set(pressed.values()).size<2)setHold(false)
 renderControls()
}
window.addEventListener('pointerdown',e=>{
 if(state!=='run'||e.button!==0||e.target.closest('button,dialog'))return
 e.preventDefault()
 document.body.setPointerCapture(e.pointerId)
 if(e.pointerType==='touch')fingers.set(e.pointerId,e.clientY)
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
