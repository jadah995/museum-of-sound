// Rooms use a 512 by 256 coordinate system, independent of screen size.
const wings=['The Gold Room','Midnight Radio','The Green Room']
const hosts=['Miss Pearl','DJ Ellis','June']
const objects=['Record bin','Microphone','Mirror ball','Rainy window','Tape deck','Guitar','Piano','Headphones','Gold record']
const greetings=[
 'I kept one blank record from the old club. Help me fill it. Touch the crates, the mic and the mirror ball.',
 'They’re about to pull the plug on my midnight show. Give me three sounds to leave the city with.',
 'That record has two sides. One will sound like you. The other might catch you off guard.'
]
const memories=[
 'Which three records are coming home with you?',
 'You recorded a voice note at a show. What do you keep rewinding?',
 'Nobody’s dancing yet. What would get you out there first?',
 'Your ride just pulled up. The windows are fogging over. What do you need the radio to do?',
 'You’re making someone a tape. Which version of their favorite song goes first?',
 'The band asks what you’d lose before the encore. What gets cut?',
 'June has three loops on the piano. Which would you leave playing after closing?',
 'The house is quiet. You put the headphones on. Where does your mind go?',
 'One groove left. What makes you hold on to a song for years?'
]
let wing=0, pending=null, raf=0, mode='walk', last=0, target=null, muted=false
const held=new Set()
const actor={x:47,y:226,face:1}
// Every room needs three answers and its hands-on activity.
// A visit counts only after activating the exhibit and confirming its answer.
const visited=new Set()
let activeObject=null
let tasks={beat:false,tape:false,mix:false,piano:false}
function needs(i){
 if(i===0 && (favorites.length!==3||new Set(favorites).size!==3||!favorites.every(n=>Number.isInteger(n)&&albums[n])))return 'Choose three albums.'
 if(i===2&&!tasks.beat)return 'Tap a beat four times.'
 if(i===4&&(!tasks.tape||!tasks.mix))return [!tasks.tape?'Press Play on the tape.':'',!tasks.mix?'Switch Keys, Bass or Lead on or off.':''].join(' ').trim()
 if(i===6&&!tasks.piano)return 'Play a key on June’s piano.'
 return ''
}
function finished(i){
 return visited.has(i)&&!needs(i)&&Number.isInteger(answers[i])&&!!questions[i][2][answers[i]]
}
const completed=()=>questions.filter((_,i)=>finished(i)).length
const done=w=>[0,1,2].every(i=>finished(w*3+i))
const unlockedRoom=()=>[0,1,2].find(w=>!done(w))??3
function markTask(key){
 if(previous!==1||mode!=='dialogue')return
 tasks[key]=true
 remember()
 const message=needs(q)
 get('requirement').textContent=message||'✓ Activity complete. Choose your answer.'
 document.querySelectorAll('#speech .reply').forEach(btn=>btn.disabled=!!message)
}
function checklist(){
 return '<div class="checklist" aria-label="Room progress">'+[0,1,2].map(i=>{
  const id=wing*3+i
  return `<button data-done="${finished(id)}" onclick="locateObject(${i})" title="Locate ${objects[id]}">${finished(id)?'✓':'◇'} ${objects[id]}</button>`
 }).join('')+'</div>'
}
const at=i=>[94,256,428,guideX][i]
const get=id=>document.getElementById(id)
function resetQuiz(){
 visited.clear();activeObject=null
 for(const key in tasks)tasks[key]=false
 favorites=[];answers=[];match=[];wing=0;q=0;side=0;bpm=96
 remember()
}
function startQuiz(){resetQuiz();show(1)}
function finishVisit(restart=false){
 if(match.length===2){
  lastPair=[...match]
  lastLook={...listener}
 }
 allowRepeats=false
 listener={...defaultLook}
 if(lastLook&&!lastLook.character&&Object.keys(defaultLook).every(k=>k==='device'||listener[k]===lastLook[k]))listener.style=8
 draft=null;customLook=null;binDraft=[]
 try{
  localStorage.setItem('listener1',JSON.stringify(listener))
  localStorage.removeItem('customLook')
 }catch{}
 resetQuiz()
 listenerConfirmed=false
 returnRoom=0
 position=destination=34
 show(3)
 if(restart)show(2)
}
function leaveRoom(){
 activeObject=null
 quietPiano();cancelAnimationFrame(raf);held.clear();target=null;pending=null;mode='walk'
}
function roomMarkup(){
 return `<article class="walk"><div class="rail"><button onclick="roomBack()">◀ ${wing?wings[wing-1]:'Lobby'}</button>
 <strong>${wings[wing]}</strong><button id="mute" onclick="toggleMusic()">${muted?'Sound off':'Sound on'}</button></div>
 <div id="floor" class="preparing">
 <canvas width="512" height="256" id="effects"></canvas>
 <canvas id="visitor" width="40" height="48"></canvas>
 ${[0,1,2].map(i=>`<button class="hot" id="exhibit-${i}" style="left:${at(i)/5.12}%" onclick="approach(${i})" aria-label="${objects[wing*3+i]}"><span></span></button>`).join('')}
 <button id="host" class="keeper" onclick="approach(3)" aria-label="Talk to ${hosts[wing]}"><canvas width="64" height="88" id="guide"></canvas>${wing===2?"":"<b>...</b>"}</button><div id="blurb" hidden></div>
 </div><div id="speech" aria-live="polite"></div>
 <div class="rail foot"><span id="count"></span><span>WASD · E / Tap an object</span><button onclick="show(5)">Archive</button></div></article>`
}
function mountRoom(){
 const floor=get('floor'),art=roomArt[wing]
 floor.prepend(art)
 function ready(){floor.classList.remove('preparing')}
 if(art.complete&&art.naturalWidth)ready()
 else{
  art.onload=ready
  art.onerror=()=>{
   art.remove()
   floor.style.background='url(wings.png) center '+wing*50+'% / 100% 300%'
   ready()
  }
  if(art.complete)art.onerror()
 }
 actor.x=47;actor.y=226;last=0
 get('floor').onclick=e=>{
  if(e.target!==get('floor')||mode!=='walk')return
  pending=null
  const r=e.currentTarget.getBoundingClientRect()
  moveTo((e.clientX-r.left)*512/r.width,(e.clientY-r.top)*256/r.height)
 }
 remember();greetRoom();drawKeeper();brief(recall());raf=requestAnimationFrame(animateRoom)
}
function moveTo(x,y){
 target={x:Math.min(484,Math.max(28,x)),y:Math.min(250,Math.max(214,y))}
}
function locateObject(i){
 if(previous!==1||mode!=='walk')return
 pending=null;target=null
 const obj=get('exhibit-'+i)
 document.querySelectorAll('.hot').forEach(b=>b.classList.remove('located'))
 obj.classList.add('located')
 obj.focus({preventScroll:true})
 obj.scrollIntoView({block:'nearest'})
 get('hint').textContent='Tap the highlighted '+objects[wing*3+i].toLowerCase()+' in the room.'
}
function approach(i){
 if(previous!==1)return
 document.querySelectorAll('.hot').forEach(b=>b.classList.remove('located'))
 if(mode!=='walk'){stopLoop();brief()}
 pending=i;moveTo(at(i)+(i===3?30:0),230)
}
function roomBack(){if(wing){wing--;show(1)}else show(0)}
function advance(){
 if(previous!==1||mode!=='walk'||pending!==null)return
 const first=unlockedRoom()
 if(first<wing){wing=first;show(1);return}
 if(!done(wing))return
 if(wing===2){match=rank();side=0;if(stillness)show(4);else pressRecord()}
 else{wing++;show(1)}
}
function brief(line){
 activeObject=null;mode='walk';pending=null;target=null
 const next=[0,1,2].find(i=>!finished(wing*3+i))
 document.querySelectorAll('.hot span').forEach((node,i)=>{
  const marked=finished(wing*3+i)
  node.textContent=marked?'✓':'◆';node.className=marked?'marked':''
 })
 get('count').textContent=completed()+' / 9 grooves'
 const ready=next===undefined
 get('speech').innerHTML=`<div class="talk"><div><small>${hosts[wing]}　/　${wing+1} of 3</small>${checklist()}
 <p id="hint" role="status">${line||(ready?'That’s all three. Ready to hear what comes next?':'Tap each object in the room. The checklist shows you where to look.')}</p></div>
 <button class="action" onclick="${ready?'advance()':'locateObject('+next+')'}">${ready?(wing===2?'Reveal my songs':'Next room'):'Find '+objects[wing*3+next]} ▶</button></div>`
}
function interact(i){
 activeObject=i<3?wing*3+i:null
 if(!wing&&!i)return openCrate()
 if(i===3){
  if(wing===2)announcementUntil=performance.now()+4800
  brief(done(wing)?'Every groove is filled. Go on, take the record with you.':greetings[wing]+' The little diamonds show what’s left.')
  return
 }
 quietPiano();mode='dialogue';q=wing*3+i;held.clear();stopLoop()
 const opts=questions[q][2]
 get('speech').innerHTML=`<small>${hosts[wing]} / ${objects[q]}</small><p>${memories[q]}</p>${experiment(q)}
 ${[2,4,6].includes(q)?`<div id="requirement" role="status">${needs(q)||'✓ Activity complete. Choose your answer.'}</div>`:''}
 <div class="replies">${opts.map(([name],j)=>`<div>${q===6?`<button class="sample" data-name="Hear" onclick="play(${j},this)" aria-label="Hear ${name}">▷ Hear</button>`:''}<button class="reply" ${needs(q)?'disabled':''} aria-pressed="${answers[q]===j}" onclick="pick(${j})"><b>${j+1}</b> ${name}</button></div>`).join('')}</div>
 <button class="cancel" onclick="stopLoop();brief()">← Keep walking</button>`
 get('speech').scrollIntoView({block:'nearest'})
}
function pick(i){
 if(previous!==1||activeObject!==q||mode!=='dialogue'||Math.floor(q/3)!==wing||needs(q)||!questions[q][2][i])return
 stopLoop();visited.add(q);answers[q]=i;match=[];remember()
 bpm=[72,94,115,136][answers[2]??1]
 const feedback=[
 'I’ll pull something from the '+genres[answers[0]]+' bin.',
 'Got it. I’ll mark that moment on the tape.',
 'There it is. Watch the light from the mirror ball.',
 'I’ll set the lights to match that ride home.',
 'That’s our opening track.',
 'I’ll leave that out of the mix.',
 'That phrase is staying on the record.',
 'I know that feeling. Keep those headphones a while.',
 'That’s the part I’d write on the sleeve.'
 ]
 brief(feedback[q]+(done(wing)?' All three grooves are cut.':''))
 if(!muted)chime(i)
}
function toggleMusic(){muted=!muted;remember();get('mute').textContent=muted?'Sound off':'Sound on';if(muted){stopLoop();stopBell();quietPiano()}}
let bell,bellTimer
function stopBell(){
 clearTimeout(bellTimer)
 if(bell)bell.close()
 bell=null
}
function chime(i){
 if(!AudioEngine)return
 stopBell()
 bell=new AudioEngine();bell.resume()
 const mix=deviceChain(bell,listener.device)
 bellTimer=setTimeout(stopBell,1200)
 const time=bell.currentTime
 ;[0,4,7].forEach((v,n)=>{
  const o=bell.createOscillator(),g=bell.createGain(),t=time+n*30/bpm/3
  o.frequency.value=220*2**((v+i*2)/12)
  o.connect(g).connect(mix.input);g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0001,t+.48);o.start(t);o.stop(t+.5)
 })
}
window.addEventListener('keydown',e=>{
 if(previous!==1||document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return
 const k=e.key.toLowerCase()
 if(mode==='dialogue'){
  if(k==='escape'){stopLoop();brief()}
  if(!e.repeat&&/^[1-6]$/.test(k))pick(Number(k)-1)
  return
 }
 if(['arrowright','arrowleft','arrowup','arrowdown','a','d','w','s'].includes(k)){
  held.add(k);target=null;pending=null;e.preventDefault()
 }
 if(k==='e'&&!e.repeat){
  const near=[0,1,2,3].sort((a,b)=>Math.abs(at(a)-actor.x)-Math.abs(at(b)-actor.x))[0]
  if(Math.abs(at(near)-actor.x)>40)return
  if(near===3)approach(3)
  else get('exhibit-'+near).click()
 }
})
window.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()))
window.addEventListener('blur',()=>held.clear())
function animateRoom(now){
 if(previous!==1)return
 const dt=Math.min(.05,(now-last)/1000);last=now
 const dir=(a,b)=>Number(held.has(a)||held.has(b))
 const x=target?target.x-actor.x:dir('d','arrowright')-dir('a','arrowleft')
 const y=target?target.y-actor.y:dir('s','arrowdown')-dir('w','arrowup')
 const distance=Math.hypot(x,y)
 if(distance>0){
  const speed=Math.min(target?distance:Infinity,dt*185)/distance
  actor.x=Math.min(484,Math.max(28,actor.x+x*speed))
  actor.y=Math.min(250,Math.max(214,actor.y+y*speed))
  if(x)actor.face=Math.sign(x)
 }
 if(target&&distance<1){
  const id=pending;target=null;pending=null
  if(id!==null)interact(id)
 }
 const sprite=get('visitor')
 drawVisitor(distance?Math.floor(now/130)%2?2:-2:0)
 sprite.style.left=actor.x/5.12+'%'
 sprite.style.bottom=(256-actor.y)/2.56+'%'
 sprite.style.transform='translateX(-50%) scaleX('+actor.face+')'
 drawKeeper(now);drawLights(now)
 raf=requestAnimationFrame(animateRoom)
}
const stillness=matchMedia('(prefers-reduced-motion: reduce)').matches
function drawLights(ms){
 const g=get('effects').getContext('2d')
 g.clearRect(0,0,512,256)
 const t=stillness?0:ms/1000
 const tint=['#2849b8','#5937b5','#ff8920','#df2263'][answers[3]]
 if(tint){g.fillStyle=tint+'33';g.fillRect(0,0,512,256)}
 for(let j=0;j<3;j++){
  const a=answers[wing*3+j]
  if(a==null)continue
  g.fillStyle=['#ffcf55','#70ffdc','#ff877c','#cc92ff','#b6ff67','#fff4ae','#ffae75'][a%7]
  for(let n=0;n<14;n++){
   let k=t*bpm/105+n*3
   g.globalAlpha=.55+.4*Math.sin(k)
   g.fillRect(Math.round(at(j)+53*Math.cos(k*.7+n)),Math.round(205-((k*15+n*11)%164)),2,2)
  }
 }
 g.globalAlpha=1
 if(!stillness)exhibits(g,t)
}

// Only the visitor's selections stay on this device.
function remember(){
 try{localStorage.setItem('museumWalk1',JSON.stringify({answers,wing,muted,favorites,tasks,lastPair,lastLook,allowRepeats,visited:[...visited]}))}catch{}
}
function restore(){
 try{
  const state=JSON.parse(localStorage.getItem('museumWalk1'))
  if(!state||!Array.isArray(state.answers)||state.answers.length>9)return
  if(!state.answers.every((a,i)=>a===null||(Number.isInteger(a)&&questions[i][2][a])))return
  answers=state.answers.map(a=>a??undefined)
  wing=[0,1,2].includes(state.wing)?state.wing:0
  muted=!!state.muted
  const ids=state.favorites
  if(Array.isArray(ids)&&ids.length===3&&new Set(ids).size===3&&ids.every(i=>Number.isInteger(i)&&albums[i])){
   favorites=ids
   answers[0]=albums[ids[0]][2]
  }else{delete answers[0];wing=0}
  for(const key in tasks)tasks[key]=state.tasks?.[key]===true
  visited.clear()
  if(Array.isArray(state.visited))for(const id of state.visited){
   if(Number.isInteger(id)&&id>=0&&id<questions.length&&Number.isInteger(answers[id]))visited.add(id)
  }
  if(Array.isArray(state.lastPair)&&state.lastPair.length===2&&state.lastPair.every(i=>Number.isInteger(i)&&records[i])){
   lastPair=state.lastPair
   lastLook=state.lastLook
   allowRepeats=state.allowRepeats===true
  }
  wing=Math.min(wing,unlockedRoom())
  match=completed()===9?rank():[]
  bpm=[72,94,115,136][answers[2]??1]
 }catch{}
}
function recall(){
 if(wing===1&&Number.isInteger(answers[0])){
  return 'Pearl called ahead. You picked '+albums[favorites[0]][0]+'? I’ve got one last broadcast. Try the window, the tape deck and the guitar.'
 }
 if(wing===2&&Number.isInteger(answers[3])){
  return ['Ellis said you let the rain get to you. I turned the lights down.','Ellis said you wanted a movie. Let’s score the last scene.','Ellis told me about that summer. I left the warm lights on.','Ellis says you’re going back out tonight. One last stop before you go.'][answers[3]]+' Try the piano, the headphones and the gold record.'
 }
 return greetings[wing]
}
restore()
