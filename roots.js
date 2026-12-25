function roots(){
 let t=group(scene)
 function limb(coords,radius,end,color){
 let points=coords.map(([x,y,z=0])=>new T.Vector3(x,y,z))
 let tube=new T.TubeGeometry(new T.CatmullRomCurve3(points),14,1,9,false)
 let pos=tube.attributes.position,normal=tube.attributes.normal
 for(let i=0;i<pos.count;i++){
 let r=radius+(end-radius)*Math.floor(i/10)/14
 for(let k=0;k<3;k++)pos.array[3*i+k]+=normal.array[3*i+k]*(r-1)}
 tube.computeVertexNormals()
 ball(t,color,0,0,0,1,1,1,tube)
 }
 limb([[0,-16],[0,-4],[.06,-2.7],[-.13,-1.73],[.08,-.94],[0,-.27]],.61,.099,'#914332')
 for(let side of [-1,1]){
 let m=side,z=.22*side
 limb([[0,-2.8],[.46*m,-1.9,z],[.81*m,-1.58,z],[.92*m,-1,z],[1.22*m,-.62,z]],.31,.024,'#ae5434')
 limb([[.83*m,-1.52,z],[1.22*m,-1.31,z],[1.39*m,-1,z]],.126,.018,'#da7942')
 limb([[0,-1.6],[.43*m,-1.02,.21],[.48*m,-.5,.2],[.78*m,-.19,.2]],.19,.024,'#d97439')
 limb([[0,-3.7,.22],[.51*m,-3,.29],[.63*m,-2.5,.27],[.99*m,-2.09,.26]],.21,.012,'#b36036')
 for(let [x,y,d] of [[1.22,-.62,z],[.78,-.19,.2],[.99,-2.09,.26]]){
 ball(t,'!#ffdc80',x*m,y,d,.068)
 ball(t,mint,x*m-.067*m,y-.13,d,.079,.164,.064).rotation.z=.82*m}
 ball(t,red,m*.77,-1.69,z+.2,.119)
 }
 for(let i=0;i<19;i++){
 let a=i*.52,r=.53-i*.009
 ball(t,i%4?'#f7ac37':'!#fff6aa',r*Math.sin(a),-3.52+i*.103,r*Math.cos(a),.064)}
 star(t,0,-.05,.28)
 return t
}
