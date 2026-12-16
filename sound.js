let ctx,timer,control,bus,chain
function switchMix(device){
 if(!ctx)return
 bus.disconnect()
 chain?.disconnect()
 chain=deviceChain(ctx,device)
 bus.connect(chain.input)
}
function stopLoop(){
 playedKeys.clear()
 clearTimeout(timer)
 if(ctx)ctx.close()
 chain=null;bus=null
 ctx=null
 if(control)control.textContent=control.id==='audition'?'▷ Play sample':'▷ '+control.dataset.name
 control=null
 document.querySelector('.disc')?.classList.remove('playing')
}
function setSpeed(v){
 bpm=Number(v)
 document.querySelector('output').textContent=bpm+' BPM'
 document.querySelector('.disc span').style.animationDuration=240/bpm+'s'
}
function play(track,button){
 const pause=button===control
 stopLoop()
 if(pause)return
 if(!AudioEngine){button.textContent='Audio unavailable';return}
 if(muted&&previous===1)toggleMusic()
 ctx=new AudioEngine()
 ctx.resume()
 bus=ctx.createGain()
 switchMix(previous===2?draft.device:listener.device)
 control=button
 button.textContent='Ⅱ Pause '+button.dataset.name
 document.querySelector('.disc')?.classList.add('playing')
 let step=0
 function tone(hz,length,level,wave='sine'){
  strikeKey(hz,length)
  const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
  o.frequency.value=hz;o.type=wave
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.014)
  g.gain.exponentialRampToValueAtTime(.0001,t+length)
  o.connect(g).connect(bus);o.start();o.stop(t+length)
 }
 function tick(){
  const chord=Math.floor(step/4),beat=60/bpm
  if((track===0||track===3||(track===4&&layers[0]))&&step%4===0){
   const keys=[[220,262,330,392],[196,247,294,370],[175,220,262,330],[196,247,294,330]]
   keys[chord].forEach(f=>tone(f,beat*2,.065))
  }
  if((track===1||track===3||(track===4&&layers[1]))&&step%2===0)tone([110,82,98,123,87,110,98,74][step/2],beat,.15,'triangle')
  if(track===2||track===3||(track===4&&layers[2])){
   const f=[659,0,587,523,494,0,392,440,523,0,440,392,494,587,0,392][step]
   if(f)tone(f,beat*.65,.08,'triangle')
  }
  step=(step+1)%16;timer=setTimeout(tick,beat*500)
 }
 tick()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopLoop();stopBell();quietPiano();document.querySelector('audio')?.pause()}})
