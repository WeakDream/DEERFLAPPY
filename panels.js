const layers=[],screenCtx=sky.getContext('2d')
let lastPanel=''
function backdrop(n){
 if(!layers.length||innerWidth!==W||innerHeight!==H){
 W=innerWidth;H=innerHeight;mobile=W<=H
 let d=Math.min(devicePixelRatio,1.5,2000/W)
 sky.width=W*d;sky.height=H*d;screenCtx.setTransform(d,0,0,d,0,0)
 worlds.forEach((_,i)=>{
 let layer=document.createElement('canvas');layer.width=sky.width;layer.height=sky.height
 let c=layer.getContext('2d');c.scale(d,d);paint(c,i);layers[i]=layer})
 }
 let [name,g,,,,,l,r]=worlds[n]
 planet.textContent=name;gravity.textContent=(g<0?'↑ ':'↓ ')+Math.abs(g).toFixed(2)+' G'
 document.querySelector('#place i').style.background='linear-gradient(150deg,'+l+','+r+')'
 lastPanel=''
}
function panels(){if(state==='paused')return
 let homeMode=state==='home',progress=state==='run'?time/16:0
 let key=state+world+':'+Math.floor(progress*W)
 if(key===lastPanel)return
 lastPanel=key
 let c=screenCtx,w=W*(homeMode?.365:.405),slant=W*(mobile?.048:.076)
 let origin=homeMode?W*.31:W*.285-progress*w
 for(let i=-2;i<=3;i++){
 let x=origin+i*w,n=(world+i+4)%4
 if(x+w+slant<0||x-slant>W)continue
 c.save();c.beginPath()
 c.moveTo(x+slant-1,0);c.lineTo(x+w+slant+1,0);c.lineTo(x+w-slant+1,H);c.lineTo(x-slant-1,H);c.closePath();c.clip()
 c.drawImage(layers[n],x+w/2-W/2,0,W,H)
 c.beginPath();c.moveTo(x+slant,0);c.lineTo(x-slant,H)
 c.strokeStyle='#cffaffaa';c.lineWidth=2;c.stroke();c.restore()
 }
}

