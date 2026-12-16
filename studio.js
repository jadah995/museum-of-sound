// Small listening experiments live inside the existing exhibit questions.
let taps=[],layers=[true,true,true]
function experiment(id){
 taps=[]
 layers=[true,true,true]
 if(id===2)return `<div class="lab"><button onclick="tapBeat()">Tap a beat</button><span id="tempo" aria-live="polite">Tap four times to find your pace.</span></div>`
 if(id===4)return `<div class="lab"><button data-name="Tape" onclick="markTask('tape');play(4,this)">▷ Play tape</button>${['Keys','Bass','Lead'].map((name,i)=>`<button aria-pressed="true" onclick="markTask('mix');layers[${i}]=!layers[${i}];this.setAttribute('aria-pressed',layers[${i}])">${name}</button>`).join('')}<small>Play the tape and switch parts on or off.</small></div>`
 if(id===6)return `<div class="lab keys" aria-label="Play June’s piano">${['C','D','E','F','G','A','B','C'].map((name,i)=>`<button aria-label="Play ${name}${i===7?5:4}" onclick="pianoKey(${i})">${name}</button>`).join('')}</div>`
 return ''
}
function tapBeat(){
 const now=performance.now()

 if(now===taps.at(-1))return
 taps.push(now)
 taps=taps.slice(-5)
 if(!muted)chime(0)
 const readout=get('tempo')
 if(taps.length<4){readout.textContent=taps.length+' / 4';return}
 markTask('beat')
 const speed=Math.round(60000*(taps.length-1)/(now-taps[0]))
 if(speed<40||speed>240){readout.textContent='Four taps recorded.';return}
 const tempos=[72,94,115,136]
 const best=tempos.reduce((i,v,j)=>Math.abs(v-speed)<Math.abs(tempos[i]-speed)?j:i,0)
 readout.innerHTML=speed+' BPM · <button onclick="pick('+best+')">Use answer '+(best+1)+'</button>'
}
function pianoKey(i){
 markTask('piano')
 if(!AudioEngine)return
 if(muted)toggleMusic()
 if(control)stopLoop()
 if(!ctx){ctx=new AudioEngine();bus=ctx.createGain();switchMix(listener.device)}
 ctx.resume()
 const f=[262,294,330,349,392,440,494,523][i]
 strikeKey(f,.7)
 const t=ctx.currentTime
 for(const [multiple,level] of [[1,.13],[2,.035],[3,.018]]){
  const o=ctx.createOscillator(),gain=ctx.createGain()
  o.frequency.value=f*multiple
  gain.gain.setValueAtTime(0,t)
  gain.gain.linearRampToValueAtTime(level,t+.008)
  gain.gain.exponentialRampToValueAtTime(.0001,t+.85)
  o.connect(gain).connect(bus);o.start();o.stop(t+.86)
 }
}

// Press the visitor's three picks into a record before showing the title.
let revealTimer
function pressRecord(){
 if(unlockedRoom()!==3||match.length!==2)return
 show(6)
 if(previous!==6)return
 paintListener(get('pressVisitor'),listener)
 revealTimer=setTimeout(()=>{if(previous===6)show(4)},2600)
}
function pressing(){
 return `<article class="press"><small>Museum of Sound　 /　 St. Louis</small>
 <h1>Pressing your record</h1>
 <div class="pressArt">${favorites.map((id,i)=>`<img src="covers/${id}.jpg" alt="${albums[id][1]}" style="--slot:${i-1}">`).join('')}${disc('A')}<canvas id="pressVisitor" width="40" height="48" aria-hidden="true"></canvas></div>
 <small>Three records · Nine grooves · Two sides</small>
 <button onclick="show(4)">Skip to my song ▶</button></article>`
}
