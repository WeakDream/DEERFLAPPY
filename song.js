// 4/4 in F. Lowercase letters are below middle C in the untransposed score.
// Each space-separated token takes one beat. A pair shares a beat, '-' sustains.
// Digits describe the height of each star, from 0 (bottom) to 4 (top).
const stepHeight=1.8
const sections=[
 [
  ['g E D C | g - - gg', '3432 100'],
  ['g E D C | a - - a', '1234 31'],
  ['a F E D | b - - g', '0123 42'],
  ['g F D E | C - - -', '1012 4']
 ],[
  ['g E D C | g - - gg', '3210 244'],
  ['g E D C | a - - a', '3210 24'],
  ['a F E D | G G G G', '3201 3420'],
  ['A G F D | C - G -', '1243 10']
 ],[
  ['E E E - | E E E -', '123 432'],
  ['E G C D | E - - -', '0134 2'],
  ['F F F F | F E E EE', '0124 32011'],
  ['E D D E | D - G -', '1242 03']
 ],[
  ['E E E - | E E E -', '420 024'],
  ['E G C D | E - - -', '3102 4'],
  ['F F F F | F E E EE', '3210 24311'],
  ['G G F D | C - - -', '1024 2']
 ]]
const beatLength=60/138, lead=4*beatLength, phrase=32*beatLength, duration=4*phrase
const pitches={g:-5,a:-3,b:-1,C:0,D:2,E:4,F:5,G:7,A:9}
const song=[]
sections.forEach((rows,part)=>rows.forEach(([pattern,heights],row)=>{
 const beats=pattern.replace('|','').split(/ +/)
 const path=heights.replaceAll(' ','')
 let j=0
 beats.forEach((token,i)=>{
  if(token==='-')return
  Array.from(token).forEach((key,k)=>{
   const beat=part*32+row*8+i+k/token.length
   const level=Number(path[j++])-2
   song.push({at:beat*beatLength,beat,part,y:level*stepHeight,hz:349.22823*2**(pitches[key]/12)})
  })
 })
 if(beats.length!==8||j!==path.length)throw Error('Check phrase '+part+' / '+row)
}))
song.forEach((n,i)=>n.length=(song[i+1]?.at??duration)-n.at)
// The last four bars bring back all four colors. Changes happen on downbeats.
const route=[0,32,64,96,112,116,120,124].map((beat,i)=>({at:beat*beatLength,part:i%4}))
function passageAt(t){
 let i=0
 while(i+1<route.length&&t>=route[i+1].at)i++
 return i
}
for(const n of song)n.part=route[passageAt(n.at)].part
