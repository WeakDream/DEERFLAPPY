// 4/4 in F. Lowercase letters are below middle C in the untransposed score.
// Each space-separated token takes one beat. A pair shares a beat, '-' sustains.
const sections=[
 [
  'g E D C | g - - gg',
  'g E D C | a - - a',
  'a F E D | b - - g',
  'g F D E | C - - -'
 ],[
  'g E D C | g - - gg',
  'g E D C | a - - a',
  'a F E D | G G G G',
  'A G F D | C - G -'
 ],[
  'E E E - | E E E -',
  'E G C D | E - - -',
  'F F F F | F E E EE',
  'E D D E | D - G -'
 ],[
  'E E E - | E E E -',
  'E G C D | E - - -',
  'F F F F | F E E EE',
  'G G F D | C - - -'
 ]]
const beatLength=60/138, lead=4*beatLength, phrase=32*beatLength, duration=4*phrase
// A single speed step travels one chart unit per beat. Each straight
// run asks for 0–3 steps; leave one more in reserve for corrections.
const speedStep=1
const turns=[
 [-4,0],[3,7],[10,-7],[17,7],[24,-7],[30,5],[32,5],
 [38,-7],[43,3],[47,7],[54,-7],[61,7],[64,1],
 [68,-7],[73,8],[78,-7],[80,-7],[87,7],[92,-8],[96,0],
 [100,8],[105,-7],[110,8],[112,8],[117,-7],[122,8],[126,0],[128,0]
]
function starHeight(beat){
 const i=turns.findIndex(([b])=>b>=beat)
 const [start,a]=turns[i-1],[end,b]=turns[i]
 return (a+(b-a)*(beat-start)/(end-start))*speedStep*beatLength
}
const pitches={g:-5,a:-3,b:-1,C:0,D:2,E:4,F:5,G:7,A:9}
const song=[]
sections.forEach((rows,part)=>rows.forEach((pattern,row)=>{
 const beats=pattern.replace('|','').split(/ +/)
 beats.forEach((token,i)=>{
  if(token==='-')return
  Array.from(token).forEach((key,k)=>{
   const beat=part*32+row*8+i+k/token.length
   song.push({at:beat*beatLength,beat,part,y:starHeight(beat),hz:349.22823*2**(pitches[key]/12)})
  })
 })
 if(beats.length!==8)throw Error('Check phrase '+part+' / '+row)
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
