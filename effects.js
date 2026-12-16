// Each profile processes the same music. Nothing changes system audio settings.
const soundNotes=[
 'Wide stereo with a soft echo around the melody.',
 'Clear, close vocals with less low bass.',
 'Warm, softer highs with a little vinyl crackle.',
 'Thin, compressed mono sound with much less bass.',
 'Fuller bass and a stronger beat.'
]
const AudioEngine=window.AudioContext||window.webkitAudioContext
function deviceChain(engine,device){
 const input=engine.createGain()
 let tail=input,noise
 function add(node){tail.connect(node);tail=node;return node}
 function eq(type,hz,amount=0){
  const f=add(engine.createBiquadFilter())
  f.type=type;f.frequency.value=hz;f.gain.value=amount;f.Q.value=.707
 }
 if(device===0){
  // Send two quiet, differently delayed reflections to the left and right.
  const mix=engine.createGain()
  input.connect(mix)
  for(const side of [-1,1]){
   const delay=engine.createDelay(),level=engine.createGain(),pan=engine.createStereoPanner()
   pan.pan.value=side;delay.delayTime.value=side < 0 ? .018 : .032
   level.gain.value=.21
   input.connect(delay).connect(level).connect(pan).connect(mix)
  }
  tail=mix
 }else if(device===1){
  eq('lowshelf',160,-5);eq('peaking',2600,3.5)
 }else if(device===2){
  eq('lowshelf',350,3);eq('lowpass',4800)
  const buffer=engine.createBuffer(1,engine.sampleRate*3,engine.sampleRate)
  const samples=buffer.getChannelData(0)
  let pop=0
  for(let i=0;i<samples.length;i++){
   pop=Math.random() < .00035 ? .03 : pop*.87
   samples[i]=(Math.random()*2-1)*(.0025+pop)
  }
  noise=engine.createBufferSource();noise.buffer=buffer;noise.loop=true
  noise.connect(tail);noise.start()
 }else if(device===3){
  input.channelCount=1;input.channelCountMode='explicit'
  eq('highpass',360);eq('lowpass',3600);eq('peaking',1300,4)
  const compressor=add(engine.createDynamicsCompressor())
  compressor.threshold.value=-28;compressor.ratio.value=6
 }else{
  eq('lowshelf',170,7);eq('peaking',450,-1.5)
 }
 const level=add(engine.createGain())
 level.gain.value=[.72,.83,.78,.86,.64][device]
 const limiter=add(engine.createDynamicsCompressor())
 limiter.threshold.value=-5;limiter.ratio.value=12;limiter.knee.value=3
 tail.connect(engine.destination)
 return {input,disconnect(){noise?.stop();input.disconnect();limiter.disconnect()}}
}
let previewSession
function stopPreview(){
 if(!previewSession)return
 const {engine,player}=previewSession
 previewSession=null
 player.pause()
 if(engine.state!=='closed')engine.close()
}
function addPreview(box,url,title){
 if(!box.isConnected)return
 const player=new Audio()
 const button=document.createElement('button')
 const label='Side '+(side?'B':'A')+' sample'
 button.className='playClip'
 button.textContent='▶ Play '+label
 player.setAttribute('aria-label',label+' — '+title)
 button.onclick=async()=>{
  if(!player.paused){player.pause();return}
  try{await player.play()}
  catch{if(box.isConnected&&!player.error)info.textContent='Try the player below or open Apple Music.'}
 }
 player.onplaying=()=>{button.textContent='Ⅱ Pause '+label}
 player.onended=()=>{button.textContent='▶ Replay '+label}

 const info=document.createElement('small')
 player.controls=true;player.preload='metadata'
 let raw=!AudioEngine,engine
 if(!raw)player.crossOrigin='anonymous'
 info.textContent=raw?'Standard preview':wardrobe.device[listener.device]+' mix'
 function fallback(){
  if(!box.isConnected)return
  if(raw){button.disabled=true;button.textContent='Sample unavailable';info.textContent='Try Apple Music below.';return}
  raw=true;stopPreview()
  player.removeAttribute('crossorigin')
  info.textContent='Standard preview · Device effects unavailable for this track'
  player.src=url
 }
 player.onerror=fallback
 player.onplay=()=>{
  if(!raw){
   try{
    if(!engine){
     engine=new AudioEngine()
     previewSession={engine,player}
     const chain=deviceChain(engine,listener.device)
     engine.createMediaElementSource(player).connect(chain.input)
    }
    engine.resume().catch(fallback)
   }catch{fallback();return}
  }
  document.querySelector('.disc')?.classList.add('playing')
 }
 player.onpause=()=>{
  button.textContent='▶ Play '+label
  if(!box.isConnected)return
  if(engine&&engine.state!=='closed')engine.suspend().catch(()=>{})
  document.querySelector('.disc')?.classList.remove('playing')
 }
 box.append(button,info,player)
 player.src=url
}
