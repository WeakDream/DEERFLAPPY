// Family sleigh. All parts are procedural, with separate pivots for the riders and pets.
function buildFamily(hero){
 const ink='#21192a',hair='#302131',peach='#ffbd91',cream='#fff0cd',fur='#ffb339'
 const ruby='#c50e36',pine='#008675',trim='#ffbc32',dark='#47192d'
 const dot=(p,c,x,y,z,r)=>ball(p,c,x,y,z,r)
 function line(p,c,r,points){
  const path=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
  return ball(p,c,0,0,0,1,1,1,new T.TubeGeometry(path,20,r,7,false))
 }
 function eye(p,x,y,z,r,c=ink){
  ball(p,c,x,y,z,r,r*1.32,r*.62)
  dot(p,'!#ffffff',x-.23*r,y+.53*r,z+.55*r,r*.29)
 }
 function bow(p,x,y,z){
  for(const k of [-1,1])ball(p,red,x+k*.16,y+.03,z,.2,.14,.085).rotation.z=k*.45
  dot(p,trim,x,y,z+.08,.09)
 }
 const sled=group(hero)
 // Curled brass runners and the lacquered side of the sleigh.
 for(const z of [-.38,.38]){
  line(sled,trim,.068,[[-4.1,-1.57,z],[-3.76,-1.72,z],[-.23,-1.72,z],[.39,-1.59,z],[.6,-1.26,z],[.45,-1.18,z]])
  for(const x of [-3.35,-.65])line(sled,trim,.08,[[x,-1.27,z],[x+.09,-1.54,z],[x+.25,-1.7,z]])
 }
 const outline=new T.Shape()
 outline.moveTo(-4.22,-.12)
 outline.bezierCurveTo(-3.4,-.82,-.66,-.86,.24,-.27)
 outline.bezierCurveTo(.17,-1.33,-.26,-1.42,-1.03,-1.42)
 outline.lineTo(-3.16,-1.42)
 outline.quadraticCurveTo(-4.04,-1.4,-4.22,-.12)
 ball(sled,ruby,0,0,-.51,1,1,1,new T.ExtrudeGeometry(outline,{depth:1.12,bevelThickness:.06,bevelSize:.055,bevelSegments:3}))
 line(sled,trim,.08,[[-4.23,-.11,.7],[-3.58,-.45,.7],[-2,-.66,.7],[-.56,-.55,.7],[.24,-.26,.7]])
 line(sled,'#ff7043',.034,[[-3.9,-.98,.69],[-3.47,-1.24,.69],[-2,-1.3,.69],[-.56,-1.25,.69],[-.07,-.99,.69]])
 for(let i=-2;i<=2;i++){
  const starlet=star(sled,-2+i*.71,-.97+.037*i*i,i===0?.235:.125)
  starlet.position.z=.7
 }
 for(const [x,h] of [[-4.22,-.11],[.24,-.26]])dot(sled,trim,x,h,.66,.13)
 function rider(x,y,z,role,color){
  const kid=role==='girl',mom=role==='mom'
  const body=group(sled,x,y,z)
  const head=group(body,0,0,.04)
  head.rotation.y=kid?.33:.2
  if(kid)body.scale.setScalar(.9)
  ball(body,color,0,-1,0,.59,.79,.45)
  ball(body,kid?red:cream,0,-.66,0,.61,.205,.49)
  dot(body,trim,.11,-.88,.465,.076)
  if(mom)ball(head,hair,-.04,-.14,-.23,.8,.98,.49)
  ball(head,hair,0,.13,-.11,.756,.77,.63)
  ball(head,peach,0,-.028,.07,.691,.662,.62)
  for(const k of [-1,1]){
   dot(head,peach,.681*k,-.095,.09,.122)
   ball(head,'#ff806f',.398*k,-.216,.547,.122,.066,.036)
   if(kid){
    dot(head,hair,k*.72,.03,-.04,.235)
    dot(head,red,k*.645,.23,.16,.102)
    line(head,ink,.031,[[k*.365,-.102,.642],[k*.26,-.047,.67],[k*.16,-.096,.678]])
   }else{
    eye(head,.273*k,-.067,.642,.069)
    ball(head,hair,.265*k,.115,.636,.107,.029,.025).rotation.z=-k*.11
   }
   if(mom){
    ball(head,hair,k*.655,.036,.15,.12,.51,.21)
    ball(head,ink,k*.296,-.036,.736,.249,.187,.24,new T.TorusGeometry(1,.128,7,32))
   }
  }
  if(mom){
   ball(head,ink,0,-.012,.738,.088,.034,.032)
   bow(head,-.53,.57,.362)
  }
  if(kid){
   for(let i=-3;i<=3;i++)ball(head,hair,i*.164,.475,.533-Math.abs(i)*.036,.112,.255+.024*Math.cos(i*3),.099).rotation.z=.11*i
   ball(head,dark,0,-.294,.66,.168,.136,.048)
   ball(head,'#fa5767',0,-.348,.699,.108,.056,.016)
   ball(head,red,0,.76,-.05,.57,.38,.53)
   ball(head,white,0,.657,.08,.665,.133,.58)
   dot(head,white,-.19,1.11,.02,.177)
  }else{
   ball(head,hair,-.22,.519,.416,.527,.245,.225).rotation.z=.32
   ball(head,hair,.452,.447,.365,.318,.233,.196).rotation.z=-.68
   line(head,dark,.026,[[-.145,-.25,.657],[0,-.322,.659],[.145,-.25,.657]])
  }
  return head
 }
 const dad=rider(-2.08,1.01,-.38,'dad',red)
 const mom=rider(-3.36,.635,.01,'mom',pine)
 const girl=rider(-.735,.46,.255,'girl','#f9484d')
 // Mittens, reins and tug lines.
 ball(sled,red,-.43,-.444,.835,.487,.146,.165).rotation.z=.33
 for(const k of [-1,1]){
  const h=-.29+k*.105
  line(hero,k>0?trim:dark,.038,[[-.11,h,.89],[.79,h-.36,.85],[1.76,h-.42,.81],[2.84,h+.03,.76]])
  dot(sled,pine,-.076,h,.89,.155)
 }
 ball(sled,pine,-3.849,-.277,.58,.21,.2,.15)
 ball(sled,red,-2.344,-.496,.65,.202,.16,.126)
 // Sculpt the silhouette and coat together in local coordinates. The markings
 // follow the face as it turns, without separate floating patches.
 const coat=new T.MeshStandardMaterial({vertexColors:true,roughness:.87})
 const tint=(a,b,u)=>new T.Color(a).lerp(new T.Color(b),T.MathUtils.smoothstep(u,0,1))
 function sculpt(parent,at,scale,form,paint,segments=24){
  const geo=new T.SphereGeometry(1,segments,segments*2/3)
  const pos=geo.attributes.position,colors=[]
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   pos.setXYZ(i,...form(x,y,z))
   const c=paint(x,y,z)
   colors.push(c.r,c.g,c.b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.computeVertexNormals()
  const mesh=add(parent,new T.Mesh(geo,coat),...at)
  mesh.scale.set(...scale)
  return mesh
 }
 const honey='#ef9839',butter='#ffda8c',ivory='#fff7ea',seal='#57424a',cocoa='#372537'
 function tuft(p,x,y,z,w,h,angle,base,tip){
  const lock=sculpt(p,[x,y,z],[w,h,w*.79],
   (u,v,d)=>[u*(1+.52*v)+.34*v*v,v,d*(1+.5*v)],
   (u,v)=>tint(tip,base,v+.91),15)
  lock.rotation.z=angle
  return lock
 }
 const eyes=[]
 function gaze(p,k,x,y,z,r,blue){
  const socket=group(p,k*x,y,z)
  socket.rotation.y=k*.32
  const iris=group(socket)
  eyes.push(iris)
  const shine=blue?'#86d6ff':'#d48537'
  ball(iris,'#241729',0,0,0,r*1.07,r*1.16,r*.53)
  ball(iris,blue?'#608bdc':'#a45222',0,-r*.092,r*.19,r*.94,r*.99,r*.43)
  ball(iris,shine,0,-r*.44,r*.39,r*.72,r*.53,r*.21)
  ball(iris,'#130e20',0,r*.106,r*.434,r*.68,r*.81,r*.36)
  dot(iris,'!#ffffff',-r*.26,r*.49,r*.743,r*.25)
  dot(iris,'!#fff6d6',r*.42,-r*.32,r*.703,r*.095)
 }
 const dog=group(hero,2.12,-.56)
 const tail=group(dog,-.68,.03,-.16)
 // Swept, feathered tail and a deep chest narrowing toward the waist.
 sculpt(tail,[-.48,.33,0],[.63,.225,.168],
  (x,y,z)=>[x,y*(1+.53*x)+1.12*x*x,z*(1+.53*x)],
  (x,y)=>tint(butter,honey,x+.97)).rotation.z=-.52
 for(let i=0;i<3;i++)tuft(tail,-.55+i*.122,.283-i*.123,.04,.142,.44-i*.043,-2.03+i*.12,honey,butter)
 sculpt(dog,[0,0,0],[1.18,.554,.51],
  (x,y,z)=>[x,y*(1+.16*x)+.085*x*x,z*(1+.17*x)],
  (x,y)=>tint('#ffdc97',honey,y+1.03))
 ball(dog,fur,.75,.109,.035,.585,.694,.522)
 for(let i=0;i<4;i++)tuft(dog,.604+.173*i,-.099+.04*i,.34,.213,.52-.049*i,.06+i*.144,'#ffcf75',cream)
 const paws=[]
 for(const k of [-1,1])for(const dir of [-1,1]){
  const paw=group(dog,dir*.69,-.106,k*.285)
  sculpt(paw,[dir*.36,-.214,0],[.604,.171,.186],
   (x,y,z)=>[x,y*(1-dir*x*.42),z*(1-dir*x*.42)],
   (x,y)=>tint(k>0?honey:'#bc6227',k>0?butter:honey,dir*x+.12)).rotation.z=-dir*.44
  ball(paw,k>0?butter:fur,dir*.86,-.428,0,.231,.143,.175)
  paws.push({paw,k,dir})
 }
 ball(dog,pine,.083,0,0,.154,.584,.556)
 dot(dog,trim,.113,-.246,.519,.094)
 ball(dog,red,.89,.266,.14,.637,.205,.609).rotation.z=-.29
 dot(dog,trim,1.113,.01,.663,.168)
 const muzzle=group(dog,1.115,.886,.139)
 muzzle.rotation.y=.54
 sculpt(muzzle,[0,0,0],[.853,.763,.747],
  (x,y,z)=>[x*(1-.05*y),y,z*(1-y*.07)],
  (x,y,z)=>tint('#f4a73d','#ffe29d',(-y-.19)*1.7+Math.max(0,z-.6)*.53),45)
 const ears=[]
 for(const k of [-1,1]){
  const flap=group(muzzle,k*.658,.346,-.121)
  ears.push({flap,k})
  sculpt(flap,[k*.195,-.455,0],[.331,.634,.269],
   (x,y,z)=>[x*(1-.24*y)-k*y*.35,y,z+.35*y*y-.25*x*k],
   (x,y)=>tint('#b35621','#ed942d',y+.54),30)
  for(let i=0;i<2;i++)tuft(flap,k*(.305+i*.135),-.823+i*.099,.021,.137,.282,.47*k,'#b96023','#d67825')
  gaze(muzzle,k,.371,.099,.661,.126,false)
  ball(muzzle,'#ffda80',k*.388,.304,.576,.096,.032,.039).rotation.z=-k*.25
 }
 // The bridge, jowls and bottom jaw overlap into a long rounded muzzle.
 ball(muzzle,'#ffdc93',0,-.391,.734,.428,.279,.355)
 ball(muzzle,'#482032',0,-.376,.906,.344,.217,.231)
 const tongue=group(muzzle,0,-.45,1.101)
 ball(tongue,'#fa6276',0,-.097,0,.131,.218,.079)
 line(tongue,'#d53756',.008,[[0,-.083,.08],[0,-.15,.078],[0,-.201,.069]])
 ball(muzzle,'#ffce76',0,-.142,.79,.291,.205,.395)
 for(const k of [-1,1]){
  ball(muzzle,'#ffe5ab',k*.164,-.259,.944,.254,.175,.282)
  for(let j=0;j<3;j++)dot(muzzle,'#ae6939',k*(.213+.055*j),-.284+.045*(j%2),1.219-j*.018,.014)
 }
 sculpt(muzzle,[0,-.144,1.182],[.227,.142,.128],
  (x,y,z)=>[x*(1+y*.32),y,z],(x,y)=>tint('#211626','#50404a',y+.07))
 ball(muzzle,'!#ffe8cf',-.063,-.079,1.289,.046,.016,.014)
 for(const k of [-1,1])dot(muzzle,'#170f1d',k*.104,-.148,1.289,.032)
 const riderCat=group(dog,-.411,.482,.036)
 ball(riderCat,ivory,0,.255,.076,.502,.55,.428)
 const cat=group(riderCat,0,1.038,.06)
 cat.rotation.y=.155
 for(const k of [-1,1]){
  // Rounded ear tips with inset pink skin, and a layered white ruff.
  sculpt(cat,[.49*k,.453,-.123],[.299,.444,.196],
   (x,y,z)=>[x*(1-.65*y)+k*.38*y,y,z*(1-.48*y)],
   (x,y,z)=>tint(seal,'#f3a89d',(z-.65)*5),30)
  for(let i=0;i<3;i++)tuft(riderCat,k*(.302-i*.102),.332-i*.067,.35,.172,.27,k*(.87-.31*i),'#f7e7d7',white)
  ball(riderCat,white,k*.339,-.05,.439,.151,.358,.151).rotation.z=k*.243
  ball(riderCat,ivory,k*.392,-.306,.459,.163,.138,.147)
 }
 ball(riderCat,ruby,0,.525,.097,.511,.153,.478)
 dot(riderCat,trim,0,.418,.586,.113)
 // Bicolour ragdoll: a white inverted V breaks the seal mask between the eyes.
 sculpt(cat,[0,0,0],[.755,.621,.585],
  (x,y,z)=>[x*(1-.135*y),y,z],
  (x,y,z)=>{
   const distance=Math.abs(x)-.056-1.12*Math.pow(Math.max(0,.495-y),1.68)
   const shade=tint('#503641','#ac8f82',y+.15)
   return tint(ivory,shade,Math.min(6*distance+.44,(y+.51)*6,(.877-y)*6,(z-.045)*4))
  },72)
 for(const k of [-1,1]){
  gaze(cat,k,.303,.001,.546,.157,true)
  for(let i=0;i<3;i++)tuft(cat,k*(.604-.092*i),-.222-.09*i,.177,.186,.219,k*(1.11-.224*i),ivory,white)
  ball(cat,white,k*.127,-.204,.54,.185,.134,.117)
  for(let j=-1;j<=1;j++)line(cat,'!#fff6e5',.0055,[[k*.308,-.259+j*.03,.56],[k*.551,-.26+j*.064,.529],[k*.842,-.287+j*.108,.453]])
  line(cat,seal,.014,[[0,-.17,.659],[k*.071,-.243,.66],[k*.138,-.213,.656]])
 }
 sculpt(cat,[0,-.135,.657],[.084,.055,.046],(x,y,z)=>[x*(1+.434*y),y,z],(x,y)=>tint('#c85965','#ffac9d',y+.5))
 return (t,kick)=>{
  const step=t*8.3
  dog.position.y=-.56+Math.sin(step)*.067-.14*kick
  dog.rotation.z=-.105*kick
  muzzle.rotation.z=Math.sin(step+.4)*.045+.1*kick-.094
  muzzle.rotation.y=.394+.044*Math.sin(t*1.76)
  tongue.rotation.z=.14*Math.cos(step)
  tongue.scale.y=1+.151*Math.cos(step)
  tail.rotation.z=Math.sin(t*7)*.181
  for(const {flap,k} of ears)flap.rotation.z=k*(.099+.15*Math.sin(step-.73))
  for(const {paw,k,dir} of paws)paw.rotation.z=k*dir*.396*Math.cos(step)
  for(let i=0;i<eyes.length;i++){
   const phase=(t+(i%2)*1.69)%4.3
   eyes[i].scale.y=1-.93*Math.max(0,1-Math.abs(phase-2.1)/.096)
  }
  cat.rotation.z=.108*Math.sin(t*2.66)-.145*kick-.077
  cat.rotation.y=.172+.128*Math.cos(t*1.62)
  cat.position.y=1.038+.037*Math.sin(step-.9)
  girl.rotation.z=.07*Math.sin(3*t)+.135*kick
  mom.rotation.z=.049*Math.sin(3*t+.9)-.06
  dad.rotation.z=.052*Math.cos(3*t)+.065
 }
}
