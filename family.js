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
  const mom=role==='mom'
  const body=group(sled,x,y,z)
  const head=group(body,0,0,.04)
  head.rotation.y=.2
  ball(body,color,0,-1,0,.59,.79,.45)
  ball(body,cream,0,-.66,0,.61,.205,.49)
  dot(body,trim,.11,-.88,.465,.076)
  if(mom)ball(head,hair,-.04,-.14,-.23,.8,.98,.49)
  ball(head,hair,0,.13,-.11,.756,.77,.63)
  ball(head,peach,0,-.028,.07,.691,.662,.62)
  for(const k of [-1,1]){
   dot(head,peach,.681*k,-.095,.09,.122)
   ball(head,'#ff806f',.398*k,-.216,.547,.122,.066,.036)
   eye(head,.273*k,-.067,.642,.069)
   ball(head,hair,.265*k,.115,.636,.107,.029,.025).rotation.z=-k*.11
   if(mom){
    ball(head,hair,k*.655,.036,.15,.12,.51,.21)
    ball(head,ink,k*.296,-.036,.736,.249,.187,.24,new T.TorusGeometry(1,.128,7,32))
   }
  }
  if(mom){
   ball(head,ink,0,-.012,.738,.088,.034,.032)
   bow(head,-.53,.57,.362)
  }
  ball(head,hair,-.22,.519,.416,.527,.245,.225).rotation.z=.32
  ball(head,hair,.452,.447,.365,.318,.233,.196).rotation.z=-.68
  line(head,dark,.026,[[-.145,-.25,.657],[0,-.322,.659],[.145,-.25,.657]])
  return head
 }
 const dad=rider(-2.08,1.01,-.38,'dad',red)
 const mom=rider(-3.36,.635,.01,'mom',pine)
 const wool='#ffda66'
 // Mittens, reins and tug lines.
 ball(sled,wool,-.47,-.423,.835,.467,.165,.174).rotation.z=.33
 for(const k of [-1,1]){
  const h=-.29+k*.105
  line(hero,k>0?trim:dark,.038,[[-.11,h,.89],[.79,h-.36,.85],[1.76,h-.42,.81],[2.84,h+.03,.76]])
  dot(sled,peach,-.096,h,.89,.132)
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
 // The little driver has her own rounded face and ribbed yellow outfit.
 const driver=group(sled,-.705,.465,.265)
 driver.scale.setScalar(.915)
 const girl=group(driver,0,0,.078)
 const babyEyes=[]
 const skin='#ffc195'
 sculpt(driver,[0,-1,0],[.604,.744,.466],
  (x,y,z)=>[x,y,z],(x,y)=>tint('#ffce55','#ffed9e',.52+.44*Math.sin(y*92)),72)
 ball(driver,wool,0,-.657,0,.623,.197,.5)
 for(const k of [-1,1]){
  dot(girl,skin,k*.68,-.052,.023,.124)
  ball(girl,'#f18d6d',k*.709,-.044,.113,.058,.076,.032)
 }
 sculpt(girl,[0,-.014,.04],[.709,.686,.642],
  (x,y,z)=>[x*(1+.066*Math.exp(-16*(y+.32)**2)),y,z*(1-.05*y)],
  (x,y,z)=>tint(skin,'#ff8474',Math.exp(-22*((Math.abs(x)-.585)**2+1.82*(y+.321)**2))*Math.max(0,z)),66)
 for(const k of [-1,1]){
  const iris=group(girl,k*.273,-.061,.632)
  iris.rotation.y=k*.359
  babyEyes.push(iris)
  ball(iris,'#391e20',0,0,0,.086,.072,.042)
  ball(iris,'#170e1e',-.01,.014,.026,.064,.055,.029)
  dot(iris,'!#fffaf3',-.034,.038,.049,.021)
  line(iris,'#452429',.012,[[-.102*k,.015,0],[0,.057,.024],[.121*k,.044,0]])
  line(girl,'#6d3b2c',.017,[[.143*k,.117,.662],[.263*k,.151,.622],[.374*k,.133,.57]])
 }
 ball(girl,'#ffac80',0,-.209,.663,.082,.056,.059)
 line(girl,'#923f39',.022,[[-.159,-.338,.591],[-.071,-.373,.595],[0,-.38,.595],[.076,-.369,.593],[.159,-.321,.602]])
 ball(girl,'#f47568',0,-.393,.586,.087,.033,.036)
 // Knit the folds into the cap mesh, so individual ribs catch the light.
 const cap=group(girl,0,.078,-.021)
 const capProfile=[[.65,.139],[.777,.14],[.808,.23],[.797,.325],[.749,.539],[.656,.756],[.526,.963],[.421,1.059],[.327,1.101],[.21,1.065],[0,1.033]]
 const knit=new T.LatheGeometry(capProfile.map(([r,y])=>new T.Vector2(r,y)),240)
 const pos=knit.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
  const rib=1+.008*Math.cos(60*Math.atan2(x,z))
  pos.setXYZ(i,x*rib-.127*y*y,y+.116*z-.038*x,z*rib*.94)
 }
 knit.computeVertexNormals()
 ball(cap,wool,0,0,0,1,1,1,knit)
 const hem=ball(cap,'#ffdf75',0,.193,0,.762,.716,.736,new T.TorusGeometry(1,.078,10,72))
 hem.rotation.x=pi/2-.11
 hem.rotation.z=-.04
 for(let i=0;i<3;i++)line(girl,hair,.012+i*.003,[[.02+i*.031,.38,.579],[-.013+i*.032,.283,.662],[-.119+i*.04,.162+.037*i,.686]])
 const flower=group(cap,-.38,.884,.471)
 flower.rotation.y=-.34
 flower.rotation.x=-.48
 for(let i=0;i<5;i++){
  const a=2*pi*i/5
  ball(flower,'#ffca10',.158*Math.sin(a),.158*Math.cos(a),0,.117,.158,.076).rotation.z=-a
 }
 dot(flower,'#ff9328',0,0,.068,.111)
 const honey='#d98c42',butter='#ffdb91',ivory='#fff7ea',seal='#57424a',cocoa='#372537'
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
 // Long wavy feathering around the throat and ears.
 function feather(p,at,scale,bend,phase,base,tip){
  return sculpt(p,at,scale,(x,y,z)=>{
   const u=(1-y)*.5,w=1.14-.69*u*u
   const wave=Math.sin(7*u+phase)
   return [x*w+bend*u+.19*wave,y,z*w+.2*wave]
  },(x,y,z)=>tint(tip,base,(y+1)*.63+.09*x),21)
 }
 sculpt(dog,[.894,.195,.039],[.622,.825,.565],
  (x,y,z)=>[x+.24*y,y,z],(x,y)=>tint(butter,honey,y+.78))
 for(let i=0;i<6;i++){
  const u=i/5
  feather(dog,[.51+.172*i,.025+.087*u,.403+.14*Math.sin(pi*u)],
   [.196,.54+.18*Math.sin(pi*u),.139],-.83+.62*u,i*.84,'#e49a46','#ffdf99')
 }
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
 ball(dog,red,.89,.266,.14,.637,.155,.609).rotation.z=-.29
 dot(dog,trim,1.113,.01,.663,.168)
 const muzzle=group(dog,1.022,.93,.127)
 muzzle.scale.z=.915
 // The forehead slopes into the bridge. Warm shading around the eyes
 // and a lighter stripe at the brow are part of the coat.
 sculpt(muzzle,[0,0,0],[.751,.725,.789],
  (x,y,z)=>[x*(1-.07*y),y+.06*z,z*(1-.15*y)],(x,y,z)=>{
   const brow=Math.exp(-18*((Math.abs(x)-.56)**2+(y-.38)**2))
   const socket=Math.exp(-20*((Math.abs(x)-.6)**2+(y-.135)**2))
   return tint(tint('#de9448','#ffdb8f',.2-.88*y+.64*brow+.21*z),'#845034',socket*.98)
  },54)
 const ears=[]
 for(const k of [-1,1]){
  const flap=group(muzzle,k*.534,.466,-.218)
  ears.push(flap)
  sculpt(flap,[k*.171,-.485,-.09],[.242,.64,.405],
   (x,y,z)=>{
    const wave=Math.sin(10*z+1.2*Math.sin(y*5)+y)
    return [x*(1+.091*wave)-.21*k*y,y+.052*wave*(1-y),z+.39*y+.085*Math.sin(y*5)]
   },(x,y,z)=>tint('#99512a','#df984f',y*.55+.55+.14*z+.087*Math.sin(10*z+1.2*Math.sin(y*5)+y)),54)
  gaze(muzzle,k,.494,.172,.543,.118,false)
  eyes[eyes.length-1].parent.rotation.y=k*.825
  eyes[eyes.length-1].parent.scale.y=.842
 }
 // Each ring defines depth, centre height, half width and half height.
 // Interpolate the rings to keep the smiling jaw and curled tongue smooth.
 function profile(parent,rings,base,tip){
  const curve=new T.CatmullRomCurve3(rings.map(([z,y,w])=>new T.Vector3(z,y,w)))
  const heights=new T.CatmullRomCurve3(rings.map(([z,y,w,h])=>new T.Vector3(z,y,h)))
  const sections=36,steps=24,positions=[],colors=[],indices=[]
  for(let i=0;i<=sections;i++){
   const f=i/sections,v=curve.getPoint(f),h=heights.getPoint(f).z
   for(let j=0;j<steps;j++){
    const a=2*pi*j/steps,c=tint(base,tip,.23*f+.55-.54*Math.sin(a))
    positions.push(v.z*Math.cos(a),v.y+h*Math.sin(a),v.x)
    colors.push(c.r,c.g,c.b)
    if(i){
     const l=(i-1)*steps+j,n=(i-1)*steps+(j+1)%steps
     indices.push(l,n,l+steps,n,n+steps,l+steps)
    }
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  return add(parent,new T.Mesh(geo,coat),0,0,0)
 }
 profile(muzzle,[[.18,-.235,0,0],[.49,-.36,.522,.294],[.84,-.529,.379,.18],[1.09,-.614,.27,.091],[1.19,-.606,0,0]],'#ad602a','#ffdc99')
 profile(muzzle,[[.206,-.114,0,0],[.444,-.179,.622,.125],[.782,-.373,.482,.213],[1.043,-.469,.307,.166],[1.203,-.441,0,0]],'#301929','#511f2c')
 profile(muzzle,[[.284,-.03,0,0],[.562,-.09,.521,.255],[.894,-.146,.402,.223],[1.207,-.166,.348,.221],[1.379,-.176,.244,.163],[1.45,-.197,0,0]],'#d68a40','#ffdb9d')
 for(const k of [-1,1]){
  for(let j=0;j<3;j++)dot(muzzle,'#a06a47',k*(.353-.014*j),-.205-.037*(j%2),1.122+j*.077,.013)
 }
 const tongue=group(muzzle,-.103,-.436,.782)
 tongue.rotation.y=-.21
 profile(tongue,[[0,0,0,0],[.2,-.057,.203,.104],[.417,-.196,.226,.097],[.57,-.249,.216,.094],[.66,-.18,.164,.089],[.685,-.089,0,0]],'#ff9a9a','#ed5775')
 sculpt(muzzle,[0,-.105,1.374],[.255,.161,.144],
  (x,y,z)=>[x*(1+y*.26),y,z],(x,y)=>tint('#1c1420','#463438',y+.05))
 ball(muzzle,'!#fff6ea',-.132,-.024,1.473,.045,.013,.013)
 for(const k of [-1,1])dot(muzzle,'#170f1d',k*.148,-.114,1.487,.037)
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
  muzzle.rotation.x=.157+.043*Math.sin(step+.4)-.1*kick
  muzzle.rotation.y=1.409+.063*Math.sin(t*1.76)
  tongue.rotation.z=.14*Math.cos(step)
  tongue.scale.y=1+.09*Math.cos(step)
  tail.rotation.z=Math.sin(t*7)*.181
  for(const flap of ears)flap.rotation.x=.106+.11*Math.sin(step-.73)
  for(const {paw,k,dir} of paws)paw.rotation.z=k*dir*.396*Math.cos(step)
  for(let i=0;i<eyes.length;i++){
   const phase=(t+(i%2)*1.69)%4.3
   eyes[i].scale.y=1-.93*Math.max(0,1-Math.abs(phase-2.1)/.096)
  }
  cat.rotation.z=.108*Math.sin(t*2.66)-.145*kick-.077
  cat.rotation.y=.172+.128*Math.cos(t*1.62)
  cat.position.y=1.038+.037*Math.sin(step-.9)
  girl.rotation.z=-.238+.065*Math.sin(3*t)+.135*kick
  girl.rotation.y=.121+.127*Math.cos(t*1.56)
  girl.rotation.x=.052+.032*Math.sin(step)
  flower.rotation.z=.114*Math.sin(4*t)
  for(const e of babyEyes)e.scale.y=1-.94*Math.max(0,1-Math.abs(t%3.75-2.63)/.092)
  mom.rotation.z=.049*Math.sin(3*t+.9)-.06
  dad.rotation.z=.052*Math.cos(3*t)+.065
 }
}
