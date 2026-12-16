// Artist, album, genre, energy, brightness, beat, layers. IDs follow the cover filenames.
const albums=[
 ["Bobby Caldwell", "What You Won't Do for Love", 0, 2, 3, 2, 2],
 ["KAYTRANADA", "99.9%", 6, 3, 3, 4, 4],
 ["TV Girl", "French Exit", 2, 2, 2, 3, 3],
 ["OutKast", "Stankonia", 1, 4, 3, 4, 4],
 ["Deftones", "Diamond Eyes", 3, 4, 1, 3, 4],
 ["Beyoncé", "RENAISSANCE", 6, 4, 4, 4, 4],
 ["Amy Winehouse", "Back to Black", 0, 2, 1, 2, 3],
 ["Brent Faiyaz", "WASTELAND", 0, 1, 1, 2, 3],
 ["KAYTRANADA", "BUBBA", 6, 3, 2, 4, 4],
 ["Bobby Caldwell", "Cat in the Hat", 0, 2, 3, 2, 3],
 ["TV Girl", "Who Really Cares", 2, 2, 1, 3, 3],
 ["Deftones", "Koi No Yokan", 3, 4, 1, 3, 3],
 ["OutKast", "Aquemini", 1, 2, 2, 3, 4],
 ["Beyoncé", "Lemonade", 0, 3, 2, 3, 4],
 ["Brent Faiyaz", "Sonder Son", 0, 1, 1, 1, 2],
 ["Amy Winehouse", "Frank", 0, 2, 2, 2, 3],
 ["Daft Punk", "Discovery", 6, 4, 4, 4, 4],
 ["Disclosure", "Settle", 6, 3, 3, 4, 4],
 ["Moodymann", "Black Mahogani", 6, 2, 2, 4, 3],
 ["Fred again..", "Actual Life 3", 6, 3, 3, 4, 3],
 ["Frankie Knuckles", "Beyond the Mix", 6, 3, 3, 4, 4],
 ["Peggy Gou", "I Hear You", 6, 3, 3, 4, 3],
 ["Kerri Chandler", "Spaces and Places", 6, 2, 2, 4, 3],
 ["SG Lewis", "times", 6, 3, 4, 4, 4],
 ["SZA", "SOS", 0, 2, 2, 2, 3],
 ["SZA", "Ctrl", 0, 2, 1, 2, 3],
 ["Lauryn Hill", "The Miseducation of Lauryn Hill", 0, 2, 2, 3, 3],
 ["Frank Ocean", "Blonde", 0, 1, 1, 1, 3],
 ["Sade", "Love Deluxe", 0, 1, 2, 2, 3],
 ["Erykah Badu", "Baduizm", 0, 1, 2, 3, 2],
 ["Musiq Soulchild", "Aijuswanaseing", 0, 2, 3, 2, 3],
 ["Daniel Caesar", "Freudian", 0, 1, 2, 1, 2],
 ["Kendrick Lamar", "DAMN.", 1, 3, 2, 3, 3],
 ["J. Cole", "2014 Forest Hills Drive", 1, 2, 2, 3, 2],
 ["Nelly", "Country Grammar", 1, 3, 4, 4, 3],
 ["Tyler, The Creator", "IGOR", 1, 3, 2, 4, 4],
 ["A Tribe Called Quest", "The Low End Theory", 1, 2, 2, 3, 2],
 ["MF DOOM", "Operation: Doomsday", 1, 2, 2, 4, 3],
 ["Radiohead", "In Rainbows", 3, 2, 1, 2, 4],
 ["Paramore", "RIOT!", 3, 4, 3, 4, 3],
 ["Fleetwood Mac", "Rumours", 3, 2, 3, 3, 3],
 ["Mazzy Star", "So Tonight That I Might See", 3, 1, 0, 1, 3],
 ["The Strokes", "Is This It", 3, 3, 2, 3, 3],
 ["Lorde", "Melodrama", 2, 3, 2, 3, 4],
 ["Billie Eilish", "Happier Than Ever", 2, 1, 1, 1, 3],
 ["Joni Mitchell", "Blue", 4, 1, 0, 0, 1],
 ["Tracy Chapman", "Tracy Chapman", 4, 2, 1, 2, 1],
 ["Nick Drake", "Pink Moon", 4, 1, 2, 0, 0],
 ["M83", "Hurry Up, We're Dreaming", 5, 3, 3, 3, 4],
 ["Massive Attack", "Mezzanine", 5, 1, 1, 3, 4],
 ["Miles Davis", "Kind of Blue", 7, 1, 1, 2, 2],
 ["John Coltrane", "Blue Train", 7, 2, 3, 3, 3],
 ["Herbie Hancock", "Head Hunters", 7, 3, 3, 4, 4],
 ["Ella Fitzgerald & Louis Armstrong", "Ella and Louis", 7, 1, 3, 1, 1],
 ["Dolly Parton", "Jolene", 8, 2, 2, 2, 2],
 ["Kacey Musgraves", "Golden Hour", 8, 2, 3, 2, 3],
 ["Chris Stapleton", "Traveller", 8, 2, 1, 2, 2],
 ["Shania Twain", "Come On Over", 8, 3, 4, 3, 3],
 ["Burna Boy", "Love, Damini", 9, 3, 3, 4, 3],
 ["Wizkid", "Made in Lagos", 9, 2, 2, 4, 3],
 ["Tems", "Born in the Wild", 9, 1, 2, 2, 3],
 ["Rema", "Rave & Roses", 9, 3, 3, 4, 4],
 ["Bob Marley & The Wailers", "Exodus", 10, 2, 3, 3, 3],
 ["Jimmy Cliff", "The Harder They Come", 10, 3, 3, 3, 2],
 ["Koffee", "Gifted", 10, 3, 4, 4, 3],
 ["Chronixx", "Chronology", 10, 2, 2, 3, 3],
 ["Kirk Franklin", "The Nu Nation Project", 11, 3, 4, 4, 4],
 ["Mary Mary", "Thankful", 11, 3, 4, 3, 3],
 ["CeCe Winans", "Believe For It", 11, 2, 3, 3, 4],
 ["Tasha Cobbs Leonard", "Heart. Passion. Pursuit.", 11, 2, 2, 3, 4],
 ["Metallica", "Master of Puppets", 12, 4, 1, 4, 4],
 ["Black Sabbath", "Paranoid", 12, 4, 1, 3, 3],
 ["System of a Down", "Toxicity", 12, 4, 2, 4, 4],
 ["Linkin Park", "Hybrid Theory", 12, 4, 1, 4, 4],
 ["Stevie Wonder", "Songs in the Key of Life", 13, 3, 3, 4, 4],
 ["Marvin Gaye", "What's Going On", 13, 2, 2, 3, 4],
 ["Aretha Franklin", "Lady Soul", 13, 3, 3, 3, 3],
 ["Al Green", "Let's Stay Together", 13, 2, 3, 3, 2],
 ["Parliament", "Mothership Connection", 14, 3, 3, 4, 4],
 ["Prince", "1999", 14, 3, 4, 4, 4],
 ["The Isley Brothers", "3 + 3", 14, 3, 3, 3, 3],
 ["Funkadelic", "Maggot Brain", 14, 2, 1, 2, 4],
]
let favorites=[],binDraft=[]
function openCrate(){
 held.clear()
 get('binCount').textContent=albums.length+' LPs · '+genres.length+' genres'
 binDraft=[...favorites]
 const grid=get('sleeves')
 if(!grid.children.length){
  get('section').innerHTML='<option value="">All bins</option>'+genres.map((g,i)=>[g,i]).sort(([a],[b])=>a.localeCompare(b)).map(([g,i])=>`<option value="${i}">${g}</option>`).join('')
  // Cycle through the bins, keeping saved album IDs stable.
  const bins=genres.map((_,g)=>albums.map((a,i)=>a[2]===g?i:-1).filter(i=>i>=0))
  const order=[]
  for(let row=0;row<Math.max(...bins.map(bin=>bin.length));row++){
   for(const bin of bins)if(row<bin.length)order.push(bin[row])
  }
  order.forEach(i=>{
   const [artist,title,g]=albums[i]
   const btn=document.createElement('button')
   btn.dataset.album=i
   btn.innerHTML=`<canvas width="42" height="42" aria-hidden="true"></canvas><strong>${title}</strong><span>${artist}</span><em>${genres[g]}</em>`
   const cover=new Image()
   cover.onload=()=>btn.firstChild.getContext('2d').drawImage(cover,0,0,42,42)
   cover.src='covers/'+i+'.jpg'
   btn.onclick=()=>toggleAlbum(i)
   grid.append(btn)
  })
 }
 get('dig').value=get('section').value=''
 filterBins()
 markAlbums()
 get('crate').showModal()
}
function filterBins(){
 const query=normalize(get('dig').value)
 const genre=get('section').value
 let found=0
 Array.from(get('sleeves').children).forEach(btn=>{
  const i=Number(btn.dataset.album)
  const [artist,title,g]=albums[i]
  btn.hidden=(genre!==''&&g!==Number(genre))||!normalize(artist+' '+title).includes(query)
  if(!btn.hidden)found++
 })
 get('sleeves').classList.toggle('empty',!found)
 get('sleeves').scrollTop=0
}
function toggleAlbum(i){
 if(binDraft.includes(i))binDraft=binDraft.filter(x=>x!==i)
 else if(binDraft.length<3)binDraft.push(i)
 markAlbums()
}
function markAlbums(){
 const full=binDraft.length===3
 get('keep').disabled=!full
 get('stack').innerHTML=`<b>${binDraft.length} / 3</b> `+binDraft.map(i=>`<button aria-label="Remove ${albums[i][1]}" onclick="toggleAlbum(${i})">${albums[i][1]} ×</button>`).join(' ')
 Array.from(get('sleeves').children).forEach(btn=>{
  const i=Number(btn.dataset.album)
  const picked=binDraft.includes(i)
  btn.setAttribute('aria-pressed',picked)
  btn.disabled=full&&!picked
  btn.dataset.number=binDraft.indexOf(i)+1
 })
}
function keepAlbums(){
 if(binDraft.length!==3)return
 if(previous===1&&wing===0&&activeObject===0)visited.add(0)
 favorites=[...binDraft]
 answers[0]=albums[favorites[0]][2]
 match=completed()===9?rank():[]
 side=0
 remember()
 get('crate').close()
 if(previous===1)brief('I’ll use those three as clues. You’ll hear something from a different record.')
 else{
  get('cue').textContent='Three records picked. Tap the microphone to '+(match.length?'hear your new match.':'continue the quiz. Confirm your picks at the Gold Room record bin.')
  get('cue').parentElement.nextElementSibling.textContent=match.length?'My record ▶':'Resume quiz ▶'
 }
}
