let saved=[]
try{saved=JSON.parse(localStorage.getItem('quizSongs2')||'[]').filter(k=>Number.isInteger(k)&&k>=0&&k<records.length)}catch{}
function persist(){try{localStorage.setItem('quizSongs2',JSON.stringify(saved))}catch{}}
function removeSide(k){saved=saved.filter(x=>x!==k);persist();show(5)}
function saveSide(btn){
 const k=match[side]
 saved=saved.includes(k)?saved.filter(x=>x!==k):[...saved,k]
 persist()
 btn.textContent=saved.includes(k)?'Remove from collection':'+ Save this side'
}
const cache=new Map()
function search(t,a){return 'https://music.apple.com/us/search?term='+encodeURIComponent(a+' '+t)}
function normalize(s){return s.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'')}
async function lookup(title,artist){
 const box=document.querySelector('#catalog')
 const [url,page]=clips[title]
 const id=new URL(page).searchParams.get('i')
 const link=document.createElement('a')
 link.href=page
 link.target='_blank'
 link.rel='noopener'
 link.textContent='Open in Apple Music ↗'
 box.textContent=''
 const metadata=document.createElement('small')
 box.append(metadata)
 addPreview(box,cache.get(id)?.previewUrl||url,title)
 box.append(link)
 try{
  if(!cache.has(id)){
   const res=await fetch('https://itunes.apple.com/lookup?id='+id,{signal:AbortSignal.timeout(5500)})
   const data=await res.json()
   const song=data.results.find(s=>String(s.trackId)===id)
   if(!song)return
   cache.set(id,song)
  }
  const song=cache.get(id)
  metadata.textContent=song.collectionName+' · '+song.releaseDate.slice(0,4)
  const player=box.querySelector('audio')
  if(box.isConnected&&player?.error&&song.previewUrl&&song.previewUrl!==url){
   box.replaceChildren(metadata)
   addPreview(box,song.previewUrl,title)
   box.append(link)
  }
 }catch{ /* The direct preview and track link work independently of metadata. */ }
}
function ticket(){
 const c=document.createElement('canvas');c.width=1200;c.height=680
 const g=c.getContext('2d')
 g.fillStyle='#f2e8cf';g.fillRect(0,0,1200,680)
 g.fillStyle='#852317';g.fillRect(0,0,420,680)
 g.fillStyle='#f2e8cf';g.font='italic 134px Georgia';g.fillText('Side B',35,180,350)
 g.font='25px monospace';g.fillText('ST. LOUIS  /  MO',42,245)
 for(let i=0;i<60;i++)g.fillRect(42+i*5.5,510,1+(i*i%7)/2,90)
 g.fillStyle='#261713';g.fillText('MUSEUM OF SOUND    /    ADMIT ONE',475,85)
 match.map(k=>records[k]).forEach(([title,artist],i)=>{
  g.font='62px Georgia';g.fillText((i?'B. ':'A. ')+title,475,214+i*180,670)
  g.font='30px Georgia';g.fillText(artist,475,265+i*180)
 })
 g.font='24px monospace';g.fillText(genres[records[match[side]][2]]+'  /  09 OF 09  /  MUSEUM QUIZ',475,600)
 const a=document.createElement('a');a.href=c.toDataURL();a.download='Side-B-ticket.png';a.click()
}
startHall()
