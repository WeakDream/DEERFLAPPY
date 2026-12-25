const wish=new URLSearchParams(location.search).get('song')==='wish'
const songTitle=wish?'祝你圣诞快乐':'铃儿响叮当'
const bpm=wish?144:138,encoreBpm=wish?186:192
const phraseBeats=wish?24:32,roundBeats=phraseBeats*4
// Each line starts with a pickup, then seven bars and two beats of cadence.
// H is the upper octave of g.
const wishVerse='g | C CD Cb | a a a | D DE DC | b g g | E EF ED | C a gg | a D b | C -'
const wishChorus='g | C C C | b - b | C b a | g - D | E D C | H g gg | a D b | C -'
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
const beatLength=60/bpm, fastBeat=60/encoreBpm, lead=4*beatLength
const encoreAt=roundBeats*beatLength,totalBeats=2*roundBeats
const beatTime=b=>b<roundBeats?b*beatLength:encoreAt+(b-roundBeats)*fastBeat
const beatAt=t=>t<encoreAt?t/beatLength:roundBeats+(t-encoreAt)/fastBeat
const duration=beatTime(totalBeats)
// A single speed step travels one chart unit per beat. Each straight
// run asks for 0–3 steps; leave one more in reserve for corrections.
const speedStep=1
// Straight runs let a two-step launch carry most of a phrase. No hidden
// plateau before a reversal: each apex now coincides with a playable note.
const turns=wish?[[-4,0],...Array.from({length:16},(_,i)=>[2+i*6,i%2?-6:6]),[96,2]]:[
 [-4,0],[3,7],[10,-7],[17,7],[24,-7],[32,8],[39,-6],[47,8],
 [54,-6],[62,8],[68,-5],[73,8],[80,-6],[87,7],[92,-6],[100,8],
 [105,-5],[112,8],[117,-5],[122,8],[124,4],[roundBeats,0]
]
function starHeight(beat){
 const i=turns.findIndex(([b])=>b>=beat)
 const [start,a]=turns[i-1],[end,b]=turns[i]
 return (a+(b-a)*(beat-start)/(end-start))*speedStep*beatLength
}
const pitches={g:-5,a:-3,b:-1,C:0,D:2,E:4,F:5,G:7,A:9,H:14}
const song=[]
const phrases=wish?[wishVerse,wishChorus,wishVerse,wishChorus]:sections.map(rows=>rows.join(' '))
phrases.forEach((pattern,part)=>{
 const beats=pattern.replaceAll('|','').trim().split(/ +/)
 if(beats.length!==phraseBeats)throw Error('Check phrase '+part)
 beats.forEach((token,i)=>{
  if(token==='-')return
  Array.from(token).forEach((key,k)=>{
   const beat=part*phraseBeats+i+k/token.length
   song.push({at:beat*beatLength,beat,part,keyNote:key,y:starHeight(beat),hz:349.22823*2**(pitches[key]/12)})
  })
 })
})
const firstCount=song.length
// Keep the same scale degrees on the same lanes through key changes.
const lanes=wish?'gabCDEFGH':'gabCDEFGA'
const glideAt=encoreAt-(wish?.68:.85)
song.push(...song.map(n=>({...n,y:(lanes.indexOf(n.keyNote)-4)*.88,beat:n.beat+roundBeats,at:beatTime(n.beat+roundBeats)})))
function revealLead(n){
 if(n.beat===roundBeats)return encoreAt-glideAt
 return [.7,.62,.55,.5][Math.floor(n.beat/phraseBeats)-4]
}
function visibleHeight(n,now){
 if(n.beat<roundBeats)return n.y
 const u=Math.max(0,Math.min(1,(now-n.at+revealLead(n))/.18))
 return n.y*u*u*(3-2*u)
}
song.forEach((n,i)=>n.length=(song[i+1]?.at??duration)-n.at)
// Solos, first coda, then a faster full reprise with two-bar and one-bar cuts.
const cuts=wish?[0,24,48,72]:[0,32,64,96,112,116,120,124]
for(let b=roundBeats;b<totalBeats;b+=(b<7*phraseBeats?2:1)*(wish?3:4))cuts.push(b)
const route=cuts.map((beat,i)=>({beat,at:beatTime(beat),part:i%4}))
function passageAt(t){
 let i=0
 while(i+1<route.length&&t>=route[i+1].at)i++
 return i
}
for(const n of song)n.part=route[passageAt(n.at)].part
// Modulations follow musical phrases. Twin stars follow changes of flight direction.
const keyNames=['F','G','F','G','A','G','A','B♭']
const transpositions=[0,2,0,2,4,2,4,5]
function keyRatio(beat){
 return 2**(transpositions[Math.max(0,Math.min(7,Math.floor(beat/phraseBeats)))]/12)
}
const changes=[]
song.forEach((n,i)=>{
 n.hz*=keyRatio(n.beat)
 const after=song[i+1]
 if(after&&Math.floor(after.beat/phraseBeats)>Math.floor(n.beat/phraseBeats)){
  n.changeAt=after.at
  n.key=keyNames[Math.floor(after.beat/phraseBeats)]
  changes.push(n)
 }
})
function transitionAt(t){
 return changes.find(n=>t>=n.at-1.35&&t<n.changeAt)
}
// Use the last note on a plateau as the turning point. Never mark the
// seam between rounds just because the first note resets to the start.
for(let i=1;i<song.length-1;i++){
 if(i===firstCount-1||i===firstCount)continue
 const n=song[i]
 let prev=i-1
 while(prev>0&&song[prev].y===n.y)prev--
 const incoming=n.y-song[prev].y,outgoing=song[i+1].y-n.y
 if(incoming*outgoing<0)n.turnDir=Math.sign(outgoing)
}
