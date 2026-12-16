const book=document.createElement('dialog')
book.id='guest'
book.setAttribute('aria-label','Hall of Records')
document.body.append(book)
const regulars=[
 ['VelvetJay',[27,5,4],[0,10],{cut:1}],
 ['Lou314',[3,1,8],[4,2],{style:4,shirt:3,device:1}],
 ['BlueNote',[0,6,9],[3,7],{style:8,shirt:4,skin:4}]
].map(([name,picks,songs,look])=>({name,picks,songs,look:{...defaultLook,...look},demo:true}))
let entries=[],page=0
try{entries=JSON.parse(localStorage.getItem('hallRecords1')||'[]')}catch{}
let justFinished=false
function finishRecord(event){
 event.preventDefault()
 const form=event.currentTarget
 const name=form.elements.nickname.value
 if(!/^[a-zA-Z0-9_]{1,12}$/.test(name)||match.length!==2||favorites.length!==3)return
 const entry={name,look:{...listener},picks:[...favorites],songs:[...match],taste:profile()}
 entries=[entry,...entries.filter(e=>JSON.stringify(e)!==JSON.stringify(entry))]
 
 try{localStorage.setItem('hallRecords1',JSON.stringify(entries))}
 catch{entry.temporary=true}
 page=0
 openBook(true)
}
function openBook(finished=false){
 justFinished=finished
 document.querySelector('audio')?.pause()
 book.showModal()
 turnPage(0)
}
function closeBook(){
 book.close()
}
book.onclose=()=>{
 book.querySelector('audio')?.pause()
 if(location.hash==='#guestbook')history.replaceState(null,'',location.pathname+location.search)
}
function turnPage(delta){
 book.querySelector('audio')?.pause()
 const all=entries.concat(regulars)
 page=(page+delta+all.length)%all.length
 const e=all[page]
 const ready=match.length===2&&favorites.length===3&&listenerConfirmed
 const own=justFinished&&page===0;let score='St. Louis • MO'
 if(ready&&!own){
  const taste=profile()
  const target=e.taste||taste.map((_,i)=>e.picks.reduce((s,k)=>s+albums[k][3+i],0)/3)
  const similarity=1-taste.reduce((s,v,i)=>s+Math.abs(v-target[i]),0)/16
  score=Math.round(80*similarity+20*e.picks.filter(k=>favorites.includes(k)).length/3)+'% taste match'
 }
 book.innerHTML=`<div class="desk">
 <div class="head"><strong>Hall of Records</strong><button onclick="closeBook()">← ${previous===4?'Results':'Museum'}</button></div>
 <div class="spread">
 <section><h2>The Listener’s Guestbook</h2>
 <div class="identity"><canvas width="40" height="48"></canvas><div><b id="alias"></b><small>${page+1} / ${all.length}</small></div></div>
 <h3>Top three albums</h3>
 <div class="picks">${e.picks.map(k=>`<div><img src="covers/${k}.jpg" alt="${albums[k][0]}">${albums[k][1]}</div>`).join('')}</div></section>
 <section><h2>On the record</h2>
 ${e.songs.map((k,i)=>`<div class="song"><i></i><div><small>Side ${i?'B':'A'}</small><strong>${records[k][0]}</strong>${records[k][1]}<button onclick="spin(this,${k})">▶ Preview</button></div></div>`).join('')}
 <div class="stamp">${score}</div><audio></audio></section></div>
 <div class="controls"><button onclick="turnPage(-1)">◀ Previous</button>${justFinished?'<button onclick="closeBook();finishVisit()">Start over</button>':'<button onclick="signBook()">Add my record</button>'}<button onclick="turnPage(1)">Next ▶</button></div>
 <div id="sign" aria-live="polite"></div><div style="text-align:center;color:#ffdfa4;font:14px Georgia;padding:10px">Museum regulars are fictional characters. Visitor records stay on this device.</div></div>`
 book.querySelector('#alias').textContent=e.name
 paintListener(book.querySelector('canvas'),e.look)
 book.scrollTop=0
}
function spin(btn,k){
 const audio=book.querySelector('audio')
 const row=btn.closest('.song')
 const playing=row.classList.contains('playing')
 audio.pause()
 const reset=()=>book.querySelectorAll('.playing').forEach(el=>{
  el.classList.remove('playing')
  el.querySelector('button').textContent='▶ Preview'
 })
 reset()
 if(playing)return
 row.classList.add('playing')
 btn.textContent='Ⅱ Pause'
 const [url,link]=clips[records[k][0]]
 audio.src=url
 audio.onended=reset
 audio.play().catch(err=>{
  if(err.name==='AbortError')return
  reset()
  btn.outerHTML='<a target="_blank" rel="noopener" href="'+link+'">Open in Apple Music ↗</a>'
 })
}
function signBook(){
 const panel=book.querySelector('#sign')
 if(match.length!==2||favorites.length!==3||!listenerConfirmed){
  panel.innerHTML='Finish the museum quiz to add your albums and both songs. <button onclick="closeBook()">Return to museum →</button>'
 }else{
  panel.innerHTML='<form>Saved only in this browser. <label>Nickname <input required maxlength="12" pattern="[a-zA-Z0-9_]{1,12}" title="Use letters, numbers or underscores"></label> <button>Save record</button> <button type="button" onclick="turnPage(0)">Cancel</button></form>'
  const input=panel.querySelector('input')
  input.focus()
  panel.querySelector('form').onsubmit=event=>{
   event.preventDefault()
   const next=[{name:input.value,look:{...listener},picks:[...favorites],songs:[...match],taste:profile()},...entries]
   try{localStorage.setItem('hallRecords1',JSON.stringify(next))}catch{panel.textContent='Storage unavailable. Your record was not saved.';return}
   entries=next;page=0;turnPage(0)
  }
 }
 panel.scrollIntoView({block:'nearest'})
}
if(location.hash==='#guestbook')openBook()
