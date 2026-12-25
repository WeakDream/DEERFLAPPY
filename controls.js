// Keep each finger assigned to its starting half, even if it slips across center.
const pressed=new Map(),fingers=new Map()
// Two sides start the reward. During it, one or two fingers can steer.
let dragStart=null,sliding=false,slideEnd=0
const slideSeconds=6
function endSlide(){
 if(!sliding)return
 sliding=false
 resetDrag();showPower()
 slideTransition(false)
 if(holding&&new Set(pressed.values()).size<2)setHold(false)
}
function updateSlide(){
 if(!sliding)return
 const left=slideEnd-songClock()
 if(left<=0){endSlide();return}
 const label='↕ 滑动 '+left.toFixed(1)+' s'
 if(slidePower.textContent!==label)slidePower.textContent=label
 slidePower.classList.toggle('ending',left<1.5)
}
// Check both when a hold starts and when its hit fills the meter.
function activateSlide(){
 if(!holding||sliding||fingers.size!==2||slideCharge<slideMax)return
 slideCharge=0
 rebound=0
 slideEnd=songClock()+slideSeconds
 sliding=true
 resetDrag()
 updateSlide()
 slideTransition(true)
 showPower()
}
function midpoint(){
 if(!fingers.size)return null
 let total=0
 for(const value of fingers.values())total+=value
 return total/fingers.size
}
function resetDrag(){
 const center=midpoint()
 dragStart=holding&&sliding&&center!==null?{center,y}:null
 lockLabel.textContent=dragStart?'↕ 单指可滑':'❄ 悬停'
}
function slideFinger(e){
 if(!fingers.has(e.pointerId))return
 fingers.set(e.pointerId,e.clientY)
 if(sliding&&songClock()>=slideEnd)endSlide()
 if(!sliding||!holding||!dragStart||state!=='run')return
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
 if(active)pending=null
 holding=active
 if(active){
  y=heightAt(at)
  motion={from:y,at,steps:0,dir:0}
  activateSlide()
  pool.forEach(t=>t.visible=false)
  burst(hero.position.x,y,18)
 }else{
  endSlide()
  braces.forEach(t=>t.visible=false)
 }
 resetDrag();holdSound(active);renderControls()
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
 if(sliding){renderControls();return}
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
 if(sliding){
  if(fingers.size){renderControls();return}
  endSlide()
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
