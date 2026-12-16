let position=34,destination=34,walking=0
const loungeObjects=[
 ['Window',17,6,6,21,47],['Drums',41,35,38,12,21],
 ['Microphone',50,47,32,6,30],['Bass',55,53,30,5,28],
 ['Piano',62,58,39,8,20],['Jukebox',76,69,36,14,34],
 ['Albums',90,85,27,13,22]
]
const stops=loungeObjects.map(o=>o[1])
const instruments=new Set()
let loungeEngine,output,rainNode,beatTimer,frameID,bar=0
function lobby(){
 const label=match.length?'My record':answers.some(Number.isInteger)?'Resume quiz':'Start quiz'
 return `<article class="lobby lounge">
 <div class="sign"><h1>The 314 Jazz Lounge</h1><button onclick="show(5)">Archive (${saved.length}) ↗</button></div>
 <div class="club">
 <canvas id="weather" width="640" height="360" aria-hidden="true"></canvas>
 ${loungeObjects.map(([name,x,left,top,w,h],i)=>`<button aria-label="${name}" class="object" style="left:${left}%;top:${top}%;width:${w}%;height:${h}%" onclick="walk(${i})"><span>${name}</span></button>`).join('')}
 <canvas id="visitor" width="40" height="48" aria-hidden="true"></canvas></div>
 <div class="house"><div><small>After hours　 /　 St. Louis</small>
 <p aria-live="polite" id="cue">Tap the shelves to pick three albums. Try the window for rain or join the band.</p></div>
 <button class="action" onclick="walk(2)">${label} ▶</button></div>
 <div class="mix"><button onclick="walk(6)">Albums</button>${[0,1,3,4,5].map(i=>`<button data-channel="${i}" aria-pressed="false" onclick="walk(${i})">${i===0?'Rain':loungeObjects[i][0]}</button>`).join('')}</div>
 ${match.length?'<button class="back" onclick="finishVisit(true)">Take a new quiz ↻</button>':''}
 </article>`
}
function walk(i,open=true){
 cancelAnimationFrame(walking)
 destination=stops[i]
 if(open&&i!==2&&i!==6)toggleChannel(i)
 const start=position,t=performance.now(),duration=stillness?1:Math.max(120,Math.abs(destination-position)*11)
 function step(now){
  if(previous!==0)return
  const fraction=Math.min(1,Math.max(0,(now-t)/duration))
  position=start+(destination-start)*fraction
  drawVisitor(fraction===1?0:Math.floor(now/100)%2?2:-2)
  if(fraction<1)walking=requestAnimationFrame(step)
  else if(open){
   if(i===6)openCrate()
   if(i===2){
    if(match.length)show(4)
    else if(answers.some(Number.isInteger))show(1)
    else startQuiz()
   }
  }
 }
 walking=requestAnimationFrame(step)
}
document.addEventListener('keydown',e=>{
 if(previous!==0||document.querySelector('dialog[open]'))return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  const right=e.key==='ArrowRight'
  const i=right?stops.findIndex(x=>x>destination):stops.findLastIndex(x=>x<destination)
  const target=i<0?(right?0:stops.length-1):i
  document.querySelectorAll('.object')[target].focus()
  walk(target,false)
 }else if(e.key==='Enter'&&e.target.tagName!=='BUTTON')walk(2)
})
function closeLounge(){
 cancelAnimationFrame(walking);cancelAnimationFrame(frameID);clearTimeout(beatTimer)
 instruments.clear();beatTimer=null;bar=0;rainNode=null
 if(loungeEngine)loungeEngine.close()
 loungeEngine=null
}
function rainSound(){
 if(rainNode){rainNode.stop();rainNode=null;return}
 const engine=loungeEngine
 const buffer=engine.createBuffer(1,engine.sampleRate*4,engine.sampleRate)
 const samples=buffer.getChannelData(0)
 let drop=0
 for(let i=0;i<samples.length;i++){
  drop=Math.random()<.00055 ? .09:drop*.986
  samples[i]=(Math.random()*2-1)*(.035+drop)
 }
 rainNode=engine.createBufferSource()
 rainNode.buffer=buffer;rainNode.loop=true
 const filter=engine.createBiquadFilter()
 filter.type='lowpass';filter.frequency.value=2200
 rainNode.connect(filter).connect(output);rainNode.start()
}
function toggleChannel(i){
 const cue=get('cue')
 if(!AudioEngine){cue.textContent='Audio is unavailable in this browser. The quiz is still open.';return}
 if(!loungeEngine){
  loungeEngine=new AudioEngine()
  output=deviceChain(loungeEngine,listener.device).input
 }
 loungeEngine.resume()
 if(i===0)rainSound()
 const parts=[1,3,4]
 const channels=i===5?parts:[i]
 const enable=!channels.every(k=>instruments.has(k))
 channels.forEach(k=>enable?instruments.add(k):instruments.delete(k))
 const band=parts.every(k=>instruments.has(k))
 document.querySelectorAll('[data-channel]').forEach(btn=>{
  const id=Number(btn.dataset.channel)
  btn.setAttribute('aria-pressed',id===5?band:instruments.has(id))
 })
 const names=['Rain','Drums','','Bass','Piano']
 cue.textContent=instruments.size?'Now playing — '+[...instruments].map(k=>names[k]).join(' + ')+'. Tap again to mute.':'The lounge is quiet. Tap the microphone to enter the quiz.'
 if(!instruments.size){closeAudio();return}
 if(!beatTimer)beat()
}
function closeAudio(){
 clearTimeout(beatTimer);beatTimer=null;bar=0
 if(loungeEngine)loungeEngine.close()
 loungeEngine=null;rainNode=null
}
function beat(){
 const engine=loungeEngine
 function note(f,vol,dur,type='sine'){
  const o=engine.createOscillator(),v=engine.createGain(),t=engine.currentTime
  o.type=type;o.frequency.value=f
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(vol,t+.009)
  v.gain.exponentialRampToValueAtTime(.0001,t+dur)
  o.connect(v).connect(output);o.start();o.stop(t+dur)
 }
 const chord=Math.floor(bar/8)
 if(instruments.has(4)&&[0,3,6].includes(bar%8)){
  const jazz=[[294,349,440,523],[247,349,440,494],[262,330,392,494],[220,277,330,392]]
  jazz[chord].forEach(f=>note(f,.046,bar%8===0?1.2:.52,'triangle'))
 }
 if(instruments.has(3)&&bar%2===0)note([73,87,110,104,98,123,147,104,65,82,98,123,110,82,98,69][bar/2],.14,.54,'triangle')
 if(instruments.has(1)){
  if(bar%4===0)note(63,.14,.23)
  if(bar%4===2)note(173,.062,.1,'triangle')
  for(const f of [3821,5011,6623])note(f,.009,bar%2?.046:.11)
 }
 beatTimer=setTimeout(beat,bar%2?255:420)
 bar=(bar+1)%32
}
function openLounge(){
 const canvas=get('weather'),g=canvas.getContext('2d')
 let prev=-100
 function frame(ms){
  if(previous!==0)return
  if(!stillness)frameID=requestAnimationFrame(frame)
  if(ms-prev<40)return
  prev=ms
  const t=ms*.001
  g.clearRect(0,0,640,360)
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
  // Rain and river reflections stop at the iron window frame.
  g.save();g.beginPath()
  for(const x of [50,79,111,143])for(const [y,h] of [[23,15],[41,33],[78,36],[118,38],[161,22]])g.rect(x,y,25,h)
  g.clip()
  for(let k=0;k<180;k++){
   const y=22+(k*37+t*(58+k%7*15))%166
   rect(44+(k*71-y*.08+125)%125,y,1,3+k%6,k%4?'#88edff73':'#d3ffffba')
  }
  for(let k=0;k<40;k++)rect(51+(k*31)%117+Math.sin(t*3+k)*3,162+k%21,4,1,k%2?'#ffb952ba':'#95f5f899')
  g.restore()
  for(const [x,y,r] of [[320,35,69],[585,105,41],[621,90,36]]){
   const glow=g.createRadialGradient(x,y,0,x,y,r)
   glow.addColorStop(0,'#ffb74366');glow.addColorStop(1,'#ff8b2900')
   g.globalAlpha=.63+.28*Math.sin(t*2+x)
   g.fillStyle=glow;g.fillRect(x-r,y-r,r*2,r*2)
  }
  g.globalAlpha=1
  for(let k=0;k<24;k++){
   const a=Math.PI+k*Math.PI/23
   if(Math.sin(t*3-k*.5)>.1)rect(486+30*Math.cos(a),172+30*Math.sin(a),2,2,'#ffef9e')
  }
  for(let k=0;k<44;k++)rect([96,320,488][k%3]+Math.sin(t*1.5+k)*21,258+(k*19)%80,3+k%8,1,k%3?'#ffbd6b55':'#84edff55')
  for(const [id,x,y] of [[1,260,147],[3,356,133],[4,394,162]]){
   if(!instruments.has(id))continue
   const p=(t*.5+id*.34)%1
   g.globalAlpha=Math.sin(Math.PI*p)
   const u=x+6*Math.sin(6*p),v=y-38*p
   rect(u,v,4,2,'#ffdc87');rect(u+3,v-6,1,7,'#ffdc87');rect(u+4,v-6,3,2,'#ffdc87')
  }
  g.globalAlpha=1
  if(instruments.has(4))rect(380+(bar*7)%26,169,3,3,'#ffe047')
  if(instruments.has(1))rect(284,bar%2?143:144,12,1,'#ffeaa6')
 }
 frame(0)
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&loungeEngine)loungeEngine.suspend()
 else if(loungeEngine)loungeEngine.resume()
})
