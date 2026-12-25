// Family sleigh. All parts are procedural, with separate pivots for the riders and pets.
function buildFamily(hero){
 const ink='#21192a',hair='#302131',peach='#ffbd91',cream='#fff0cd',fur='#ffb339',ear='#ca6417'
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
 const dog=group(hero,2.13,-.56)
 const tail=group(dog,-.832,.01,-.22)
 ball(tail,fur,-.327,.264,0,.535,.157,.148).rotation.z=-.63
 ball(tail,cream,-.681,.594,0,.249,.118,.125).rotation.z=-1.07
 ball(dog,fur,0,0,0,1.166,.552,.526)
 ball(dog,cream,.55,-.09,.09,.592,.49,.47)
 const paws=[]
 for(const k of [-1,1])for(const dir of [-1,1]){
  const paw=group(dog,dir*.709,-.137,k*.284)
  ball(paw,k>0?fur:ear,dir*.304,-.252,0,.54,.181,.16).rotation.z=-dir*.55
  ball(paw,k>0?cream:fur,dir*.737,-.451,0,.239,.162,.172)
  paws.push({paw,k,dir})
 }
 ball(dog,pine,.101,0,0,.164,.575,.564)
 dot(dog,trim,.106,-.25,.52,.099)
 ball(dog,red,.918,.245,.13,.591,.235,.562).rotation.z=-.33
 dot(dog,trim,1.082,.035,.611,.168)
 const muzzle=group(dog,1.156,.793,.144)
 muzzle.rotation.y=.635
 ball(muzzle,fur,0,0,0,.778,.703,.658)
 for(const k of [-1,1]){
  ball(muzzle,ear,.724*k,-.051,-.04,.285,.623,.284).rotation.z=.4*k
  eye(muzzle,.321*k,.052,.592,.101)
  ball(muzzle,cream,.326*k,.277,.55,.117,.052,.04)
 }
 ball(muzzle,dark,0,-.335,.665,.281,.243,.148)
 ball(muzzle,'#ff6171',.01,-.498,.78,.146,.203,.078)
 for(const k of [-1,1])ball(muzzle,cream,.166*k,-.183,.716,.256,.19,.201)
 ball(muzzle,ink,0,-.076,.919,.207,.135,.119)
 ball(muzzle,'!#fff6dd',-.054,-.039,1.026,.05,.019,.016)
 const cat=group(dog,-.316,1.439,.043)
 const seal='#665059'
 ball(cat,white,0,-.756,0,.412,.561,.399)
 for(const k of [-1,1]){
  ball(cat,seal,k*.412,.466,0,.255,.546,.235,cone).rotation.z=-k*.34
  ball(cat,'#ed9c99',k*.427,.494,.119,.156,.36,.117,cone).rotation.z=-k*.34
  ball(cat,white,k*.271,-.891,.381,.134,.367,.141).rotation.z=k*.26
 }
 ball(cat,red,0,-.558,0,.444,.147,.44)
 dot(cat,trim,.019,-.621,.449,.099)
 ball(cat,white,0,0,0,.672,.563,.519)
 for(const k of [-1,1]){
  ball(cat,seal,.296*k,.129,.381,.27,.349,.147).rotation.z=k*.398
  eye(cat,.26*k,.022,.535,.127,'#47caff')
  eye(cat,.25*k,.023,.59,.077)
  ball(cat,white,k*.118,-.187,.491,.164,.128,.094)
  for(const j of [-1,1])line(cat,cream,.012,[[k*.347,-.17,.453],[k*.757,-.173+j*.107,.432]])
 }
 for(const k of [-1,1])line(cat,seal,.014,[[0,-.154,.599],[k*.063,-.213,.598],[k*.129,-.186,.59]])
 ball(cat,'#f67f93',0,-.114,.603,.084,.058,.047)
 return (t,kick)=>{
  const step=t*9
  dog.position.y=-.56+Math.sin(step)*.077-.14*kick
  dog.rotation.z=-.105*kick
  muzzle.rotation.z=Math.sin(step+.4)*.07+.1*kick
  tail.rotation.z=Math.sin(t*12)*.26
  for(const {paw,k,dir} of paws)paw.rotation.z=k*dir*.416*Math.cos(step)
  cat.rotation.z=.095*Math.sin(t*4)-.145*kick
  cat.position.y=1.439+.055*Math.sin(step-.9)
  girl.rotation.z=.07*Math.sin(3*t)+.135*kick
  mom.rotation.z=.049*Math.sin(3*t+.9)-.06
  dad.rotation.z=.052*Math.cos(3*t)+.065
 }
}
