// The same route drives the music and the wipe crossing the flight line.
const layers=[]
let lastLayout=''
function backdrop(n){
 if(!layers.length||innerWidth!==W||innerHeight!==H){
  W=innerWidth;H=innerHeight;mobile=W<=H
  const d=Math.min(devicePixelRatio,1.5,1920/W,1600/H)
  sky.replaceChildren()
  worlds.forEach((_,i)=>{
   const p=document.createElement('canvas')
   p.width=W*d;p.height=H*d
   const c=p.getContext('2d');c.scale(d,d);paint(c,i)
   sky.appendChild(p);layers[i]=p
  })
  lastLayout=''
 }
 planet.textContent=worlds[n][0];instrument.textContent=worlds[n][1]
 document.querySelector('#place i').style.background='linear-gradient(150deg,'+worlds[n][6]+','+worlds[n][7]+')'
}
function panels(){
 const homeMode=state==='home',slant=mobile?.043:.064
 // A short wipe between solos, then long, parallel bands for the coda.
 // Measure each band in bars so the transition stays centered on its downbeat.
 const progress=b=>wish?(b<168?(b-96)/6:12+(b-168)/3):b<128?(b-112)/4:b<224?4+(b-128)/8:16+(b-224)/4
 const current=progress(beatAt(time))
 const lines=route.slice(1).map((r,i)=>.285+(i<3?(r.at-time)*1.6:.43*(progress(r.beat)-current)))
 const key=homeMode?'home':lines.map(x=>Math.min(1.1,Math.max(-.1,x)).toFixed(4)).join()
 if(lastLayout===key)return
 lastLayout=key
 for(const p of layers)p.hidden=true
 function slice(n,left,right,offset){
  if(left>1+slant||right<-slant)return
  let p=layers[n]
  p.hidden=false
  p.style.transform='translateX('+offset*100+'%)'
  left=(left-offset)*100-.08;right=(right-offset)*100+.08
  const a=slant*100
  p.style.clipPath='polygon('+(left+a)+'% 0,'+(right+a)+'% 0,'+(right-a)+'% 100%,'+(left-a)+'% 100%)'
 }
 if(homeMode){
  slice(3,-1,.31,-.37);slice(0,.31,.675,-.0075);slice(1,.675,2,.3575)
 }else{
  route.forEach((r,i)=>slice(r.part,lines[i-1]??-1,lines[i]??2,0))
 }
}
