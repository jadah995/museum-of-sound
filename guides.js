// The keeper's feet, keyboard and wall art share a 512 x 256 stage.
const juneNotes=[60,64,67,71,69,67,64,62,57,60,64,69,67,64,62,60]
let entranceTime=0, pianoVoice=null, guideX=174, announcementUntil=0
function quietPiano(){
 if(pianoVoice){pianoVoice.close();pianoVoice=null}
}
function greetRoom(){
 guideX=174
 entranceTime=performance.now()
 announcementUntil=entranceTime+8000
 if(wing!==2||muted||!AudioEngine||document.hidden)return
 // Schedule the first phrase from the same clock as the entrance.
 try{
  const engine=pianoVoice=new AudioEngine()
  engine.resume().catch(()=>{if(engine===pianoVoice)quietPiano()})
  const mix=deviceChain(engine,listener.device)
  juneNotes.forEach((midi,i)=>{
   const start=engine.currentTime+(stillness?0:2.2)+i*.29
   const pitches=i%4?[midi]:[midi,[53,55,53,55][i/4]]
   for(const pitch of pitches){
    for(const harmonic of [1,2,3]){
     const osc=engine.createOscillator(),env=engine.createGain()
     osc.frequency.value=440*2**((pitch-69)/12)*harmonic
     env.gain.setValueAtTime(0,start)
     env.gain.linearRampToValueAtTime(.085/(harmonic*harmonic),start+.009)
     env.gain.exponentialRampToValueAtTime(.0001,start+.88/harmonic)
     osc.connect(env).connect(mix.input);osc.start(start);osc.stop(start+.95)
    }
   }
  })
 }catch{quietPiano()}
}
function performancePose(now){
 const elapsed=Math.max(0,now-entranceTime)
 const travel=stillness?1:Math.min(1,elapsed/1670)
 const sit=stillness?1:Math.min(1,Math.max(0,(elapsed-1670)/530))
 const beat=Math.floor((elapsed-(stillness?0:2200))/290)
 const live=Array.from(playedKeys).filter(([,until])=>until>now).map(([m])=>m)
 const playing=control?live:beat<0?[]:[[53,55,53,55][Math.floor(beat/4)%4],juneNotes[beat%16]]
 if(pianoVoice&&beat>=19)quietPiano()
 return {travel,sit,playing,beat}
}
function drawKeeper(now=performance.now()){
 const canvas=get('guide'),g=canvas.getContext('2d')
 const june=wing===2,pearl=wing===0
 const {travel,sit,playing,beat}=performancePose(now)
 const walking=june&&travel<1, seated=june&&sit>.35
 const stride=walking?Math.sin(travel*5*Math.PI):0
 const breath=stillness?0:Math.round(Math.sin(now/570))
 guideX=june?Math.round(174-66*travel):174
 const feet=june?Math.round(226-18*travel):226
 const button=get('host')
 button.style.left=guideX/5.12+'%'
 button.style.bottom=(256-feet)/2.56+'%'
 if(june){
  const bubble=get('blurb')
  bubble.hidden=mode!=='walk'||now>announcementUntil
  bubble.style.left=(guideX+8)/5.12+'%'
  const phrase=travel<1?'Come on over.':'I’m June. Which part would you play again?'
  if(bubble.textContent!==phrase)bubble.textContent=phrase
 }
 const ink='#170f20', gold='#ffc464', cream='#ffebbe'
 const [skin,lit,shade]=[['#995033','#db8a55','#643126'],['#78402e','#bf744d','#4a2521'],['#a85438','#e79362','#67322d']][wing]
 const [fabric,edge,fold]=[['#d68027','#ffc35a','#794026'],['#21716e','#66cdb4','#113948'],['#be2532','#ff6750','#76162c']][wing]
 g.clearRect(0,0,64,88)
 function box(x,y,w,h,c=ink){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 function line(x,y,X,Y,width,c){
  const count=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)))
  for(let j=0;j<=count;j++)box(x+(X-x)*j/count-width/2,y+(Y-y)*j/count-width/2,width,width,c)
 }
 function limb(x,y,X,Y,w,c){
  line(x,y,X,Y,w+2,ink);line(x,y,X,Y,w,c)
 }
 const lift=june?Math.round(10*sit-2*Math.abs(stride)):0
 const shoulder=lift+32+breath
 box(12,84,40,3,'#10071690')
 for(const s of [-1,1]){
  const knee=32+s*5+stride*s*5-(seated?9:0)
  const foot=32+s*5+stride*s*10-(seated?6:0)
  const y=80-Math.round(Math.max(0,stride*s*4))
  limb(32+s*4,54+lift,knee,66,7,'#33314b')
  limb(knee,66,foot,y,6,'#25253c')
  line(knee-2,67,foot-2,y,1,'#53516c')
  box(foot-6,y,10,5);box(foot-5,y+1,7,1,pearl?gold:'#736075')
  if(!june&&!pearl)box(foot-6,y+3,10,2,cream)
 }
 if(seated){
  box(15,67,32,5,'#371720');box(16,66,30,3,'#a7442b')
  box(17,71,3,14,'#402122');box(42,71,3,14,'#402122')
 }
 // Neck, tailored clothing and sleeve folds.
 const cx=32-(seated?3:0)
 box(cx-4,shoulder-10,8,12,shade)
 for(let y=0;y<27;y++){
  const w=10+(y<4?y:Math.max(0,3-Math.floor(y/4)))+(pearl&&y>18?Math.floor((y-18)/2):0)
  box(cx-w,shoulder+y,w*2,1)
  box(cx-w+1,shoulder+y,w*2-2,1,fabric)
  box(cx+w-5,shoulder+y,4,1,fold)
  box(cx-w+2,shoulder+y,2,1,edge)
 }
 if(!seated){
  line(cx-6,shoulder,cx,shoulder+8,3,cream)
  line(cx+5,shoulder,cx,shoulder+8,3,cream)
  for(let j=11;j<24;j+=5)box(cx-1,shoulder+j,2,2,gold)
 }else{
  line(21,shoulder+6,34,shoulder+9,2,fold)
  line(25,shoulder+17,36,shoulder+13,1,edge)
 }
 box(cx-10,shoulder+22,20,2,fold)
 for(const s of [-1,1]){
  let x=cx+s*10,y=shoulder+3
  const pitch=s===1?Math.max(...playing):Math.min(...playing)
  const reach=playing.length?Math.max(-5,Math.min(6,(pitch-(s===1?65:54))*.85)):0
  const handX=seated?cx+s*17+reach:cx+s*13-stride*s*7
  const handY=seated?41+((beat+Number(s===1))%2===0?2:0):shoulder+23
  const ex=seated?cx+s*14:cx+s*13,ey=seated?shoulder+10:y+10
  limb(x,y,ex,ey,6,fabric);limb(ex,ey,handX,handY+2,4,fold)
  line(x-2,y,ex-2,ey,1,edge);box(handX-3,handY+1,6,2,gold)
  box(handX-2,handY-1,5,4,skin);box(handX-2,handY-1,4,2,lit)
 }
 // Three-quarter face with brows, cheek light, jewelry and a blink.
 const hx=cx-(june?3:0),hy=shoulder-22+(seated&&!stillness?Math.round(Math.sin(now/190)):0)
 if(seated){
  // Back view as June turns toward the piano, with a visible cheek and hoop.
  box(hx-7,hy-4,16,4)
  box(hx-10,hy,22,16)
  box(hx-9,hy,20,15,'#30192b')
  box(hx-10,hy+6,3,9,skin);box(hx-9,hy+12,3,4,gold)
  for(let j=0;j<6;j++){
   const x=hx-6+j*3
   const len=18+(j%3)*2
   box(x,hy+1,4,len,ink);box(x,hy+2,3,len-1,'#392036')
   box(x,hy+6,1,8,'#5c3443');box(x,hy+len-2,2,2,gold)
  }
  box(hx-10,hy,21,3,fabric);box(hx+6,hy-2,6,5,edge)
  return
 }
 const hair=pearl?'#d6c6b7':'#26152a'
 box(hx-10,hy,20,17);box(hx-8,hy+10,16,9)
 box(hx-9,hy+3,17,12,skin);box(hx-7,hy+14,12,4,skin)
 box(hx-6,hy+18,9,2,ink);box(hx-6,hy+17,9,2,shade)
 box(hx-9,hy+5,3,10,lit);box(hx-6,hy+12,4,1,lit)
 box(hx-3,hy+11,2,3,shade);box(hx-5,hy+13,2,1,lit)
 const blink=!stillness&&now%3900<120
 for(const x of [hx-8,hx]){
  box(x,hy+6,4,1)
  box(x,hy+9,4,blink?1:2,blink?ink:cream)
  if(!blink)box(x,hy+9,2,2)
  if(pearl){box(x-1,hy+8,6,1,gold);box(x-1,hy+11,6,1,gold)}
 }
 box(hx-5,hy+15,5,1,'#75182a')
 box(hx-9,hy-2,19,7,hair);box(hx+5,hy+1,6,14,hair)
 box(hx+6,hy+11,3,4,lit);box(hx+7,hy+14,2,3,gold)
 if(pearl){
  box(hx-5,hy-6,13,5,hair);box(hx-3,hy-5,8,2,cream)
  box(hx-10,hy+1,8,3,cream);box(hx+6,hy+2,3,6,'#978d98')
 }else if(!june){
  box(hx-10,hy-3,19,5,fold);box(hx-14,hy+1,19,2,edge)
  box(hx+6,hy+2,3,10,ink);box(hx+5,hy+8,7,8,edge);box(hx+6,hy+9,5,6,fold)
 }else{
  box(hx-6,hy-5,14,5,hair)
  for(let j=0;j<5;j++){
   const x=hx+6+j*2
   box(x,hy+j,3,21+j%3*3,hair);box(x,hy+4+j,1,11,'#533047')
   box(x,hy+18+j,2,2,gold)
  }
  box(hx-9,hy,18,2,fabric);box(hx+6,hy-2,6,5,edge)
  box(hx+5,hy+13,3,4,gold)
 }
}
