const worlds=[
['极光星','冰晶铃','#0b1036','#254581','#65d6d3','#52ffdb','#ffca84','#d25b82'],
['蜜糖星','合成器','#230d48','#853e88','#ffac80','#ff85ba','#ffffbc','#f78e45'],
['冰镜星','京胡锣鼓','#091f47','#115f85','#83e6ff','#56e6fd','#c6ffff','#5371df'],
['暮火星','木琴手鼓','#220e37','#8a3059','#ff825e','#ffa959','#ffe885','#ee414d']]
const pi=Math.PI
let W,H,mobile
function paint(c,n){ let seed=483+n*731,rand=()=> (seed=seed*16807%2147483647)/2147483647
 let [name,instrument,a,b,e,f,l,r]=worlds[n]
 function grad(y,h,...colors){let t=c.createLinearGradient(0,y,0,h);colors.forEach((x,i)=>t.addColorStop(i/(colors.length-1),x));return t}
 function circle(x,y,R,color){c.fillStyle=color;c.beginPath();c.arc(x,y,R,0,2*pi);c.fill()}
 function poly(color,...p){c.fillStyle=color;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill()}
 c.fillStyle=grad(0,H*.84,a,b,e);c.fillRect(0,0,W,H)
 c.globalCompositeOperation='lighter'
 for(let x=0;x<W;x++){
 let y=H*(.38+.085*Math.sin(x/W*8)+.075*Math.sin(x/W*4+1)),h=H*(.22+.1*Math.sin(x/W*9)+rand()*.04)
 c.fillStyle=grad(y-h,y+H*.09,f+'00',f+'15',f+'43',f+'00');c.fillRect(x,0,1,H)
 }
 for(let i=0;i<W*H/2000;i++){
 let x=rand()*W,y=rand()*H*.8,s=rand()**4*1.5+.35
 circle(x,y,s,'#fff4d699')
 if(i%16===0){s+=2;poly('#fff2bf',x-s,y,x-1,y-1,x,y-2*s,x+1,y-1,x+s,y,x+1,y+1,x,y+2*s,x-1,y+1)}
 }
 for(let i=0;i<5;i++){let x=W*rand(),y=H*.4*rand();poly('#beeeff88',x,y,x+W*.08,y-W*.035,x+2,y+1)}
 c.globalCompositeOperation='source-over'
 let R=Math.min(W*[.087,.082,.096,.056][n],H*.123)
 c.save();c.translate(W*(mobile?.513:.54),H*(mobile?.118:[.164,.245,.196,.153][n]));c.rotate(-.32+n*.19)
 c.shadowColor=l;c.shadowBlur=R*.52;circle(0,0,R,grad(-R,R,l,r));c.shadowBlur=0
 c.save();c.clip()
 for(let i=0;i<18;i++){c.fillStyle=i%2?'#fffacf21':'#a3456d18';c.fillRect(-R,(rand()*2-1)*R,R*2,rand()*R*.16)}
 c.restore()
 if(n===1||n===3){for(let j=0;j<12;j++)circle((rand()-.5)*R*1.28,(rand()-.5)*R*1.26,R*rand()*.18,"#8c3a672f")}else for(let [s,width] of [[1.52,.16],[1.69,.021],[1.38,.034]]){
 c.strokeStyle=l+'cc';c.lineWidth=R*width;c.beginPath();c.ellipse(0,0,R*s,R*.29,0,-.87,pi+.87);c.stroke()}
 c.restore()
 for(let j=0;j<3;j++){
 let color=[['#52669e','#32477c','#203263'],['#b06394','#783e7c','#483066'],['#4c9fb2','#2b7594','#18416a'],['#ae505a','#783355','#4e244a']][n][j]
 for(let x=-H*.3;x<W+H*.3;x+=H*.13){
 let y=H*(.61+j*.074+rand()*.13),w=H*(.16+rand()*.15)
 poly(color,x-w,H,x,y,x+w,H)
 poly('#bdebff66',x-w,H,x,y,x-w*.13,y+(H-y)*.42,x+w*.13,H)
 let h=(H-y)*.26
 poly('#dbf5ffab',x,y,x-w*.26,y+h,x-w*.075,y+h*.65,x,y+h*.98,x+w*.08,y+h*.56,x+w*.24,y+h*.93)
 }}
 function pine(x,y,h,col){
 for(let k=0;k<4;k++){let t=y-h+k*h*.17,w=h*(.116+k*.029)
 poly(col,x,t,x-w,t+h*.47,x+w,t+h*.47)
 poly('#d3f7ff48',x,t,x-w*.67,t+h*.315,x-w*.1,t+h*.24,x+w*.67,t+h*.315)}
 }
 for(let i=0;i<W/10;i++)pine(rand()*W,.91*H,H*(.06+rand()*.11),'#17325a')
 for(let i=0;i<W/109;i++){
 let x=rand()*W,y=H*(.849+rand()*.055),u=H*(.014+rand()*.022)
 c.fillStyle='#342746';c.fillRect(x-u,y-u,2*u,2*u)
 poly('#e1f5ff',x-u*1.35,y-u,x,y-u*2,x+u*1.35,y-u)
 c.fillStyle='#ffcc69';c.shadowColor='#ff9822';c.shadowBlur=8
 for(let k=-1;k<2;k++)c.fillRect(x+u*(k*.57-.13),y-u*.62,u*.26,u*.49)
 c.shadowBlur=0}
 c.fillStyle=grad(.89*H,H,'#8eb3e0','#132550');c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+5;x+=5)c.lineTo(x,H*(.895+.018*Math.sin(x*.009)));c.lineTo(W,H);c.fill()
 for(let i=0;i<W/24;i++){let x=rand()*W;pine(x,H*1.05,H*(.11+rand()*.16+Math.pow(Math.abs(2*x/W-1),6)*.24),'#0c2144')}
 c.fillStyle=grad(.88*H,H,'#09163800','#091638');c.fillRect(0,.88*H,W,H)
}
