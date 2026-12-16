// Genre, energy, brightness, beat and texture are curatorial tags, scored 0–4.
const genres=['R&B','Hip-hop','Pop','Rock','Folk','Dance','House',"Jazz", "Country", "Afrobeats", "Reggae", "Gospel", "Metal", "Soul", "Funk"]
const records=[
 ['Good Days','SZA',0,1,2,1,3,'Follow the guitar underneath the stacked vocals.'],
 ['On My Mama','Victoria Monét',0,4,4,4,3,'The horns answer the vocal like a second singer.'],
 ['Ex-Factor','Lauryn Hill',0,2,0,2,3,'Hear how the guitar steps forward as the chorus builds.'],
 ['Best Part','Daniel Caesar',0,0,3,0,0,'The guitar leaves enough room to hear every breath.'],
 ['Ride Wit Me','Nelly',1,3,4,4,2,'Listen for the acoustic guitar keeping pace with the hook.'],
 ['Love Yourz','J. Cole',1,1,2,2,1,'A piano phrase leaves space for the verses.'],
 ['HUMBLE.','Kendrick Lamar',1,4,1,4,1,'The piano hits almost like another drum.'],
 ['Money Trees','Kendrick Lamar',1,2,1,3,4,'A hazy loop floats over a very steady beat.'],
 ['A Thousand Miles','Vanessa Carlton',2,3,3,2,2,'Try following the piano even when the strings enter.'],
 ['Ocean Eyes','Billie Eilish',2,0,1,1,3,'The harmonies blur into the synth behind them.'],
 ['Supercut','Lorde',2,4,2,4,4,'Listen for the way the pulse drops away under the voice.'],
 ['Put Your Records On','Corinne Bailey Rae',2,2,4,2,1,'A light guitar rhythm sets up the big lift in the chorus.'],
 ['Song 2','Blur',3,4,1,3,4,'Wait for the jump from dry drums to distorted guitars.'],
 ['Misery Business','Paramore',3,4,3,4,3,'Short guitar strokes give the chorus its running start.'],
 ['Fade Into You','Mazzy Star',3,0,0,0,3,'Listen for the slide guitar behind the vocal.'],
 ['Dreams','Fleetwood Mac',3,2,2,3,2,'The drums barely change as the harmonies widen.'],
 ['River','Joni Mitchell',4,0,0,0,1,'The piano hints at a winter melody before the first line.'],
 ['Pink Moon','Nick Drake',4,1,2,0,0,'Listen to the space between the guitar chords.'],
 ['Fast Car','Tracy Chapman',4,2,1,2,1,'Follow the same guitar figure through each turn in the story.'],
 ['Dog Days Are Over','Florence + the Machine',4,4,4,3,4,'The small harp figure gives way to a rush of drums.'],
 ['September','Earth, Wind & Fire',5,4,4,4,4,'Try humming the bass part under the horns.'],
 ['Midnight City','M83',5,3,2,3,4,'The synth riff makes room for a saxophone near the end.'],
 ['Latch','Disclosure',5,2,3,4,3,'The vocal stretches across the clipped electronic chords.'],
 ['Teardrop','Massive Attack',5,1,0,3,2,'The beat sounds like a heartbeat under the delicate melody.'],
 ['Finally','Kings of Tomorrow',6,2,3,4,3,'Listen for the piano chords underneath the long vocal phrases.'],
 ['The Whistle Song','Frankie Knuckles',6,2,4,4,2,'A flute floats over a steady kick.'],
 ['Show Me Love','Robin S.',6,4,3,4,3,'That organ riff locks into the kick from the first bar.'],
 ['You & Me','Disclosure',6,3,2,4,4,'Listen for the gaps between the bass and the vocal.'],
 ['Lite Spots','KAYTRANADA',6,3,4,4,4,'The vocal sample keeps slipping around the beat.'],
 ['Girl','The Internet',0,1,2,3,4,'Follow the bass as the harmonies drift across it.'],
 ['On & On','Erykah Badu',0,1,2,3,2,'The vocal sits just behind the drums.'],
 ['Be Quiet and Drive (Far Away)','Deftones',3,4,1,3,4,'A wash of guitar almost swallows the vocal.'],
 ['When You Sleep','My Bloody Valentine',3,3,1,2,4,'Hear the melody peeking through the guitar haze.'],
 ['Lovers Rock','TV Girl',2,2,2,3,3,'Listen for the old recording tucked behind the drums.'],
 ['93 ’til Infinity','Souls of Mischief',1,2,3,3,3,'The loop keeps turning as the voices trade places.'],
 ['Open Your Eyes','Bobby Caldwell',0,2,3,2,3,'Listen for the piano answering each phrase.'],
 ["So What", "Miles Davis", 7, 1, 1, 2, 2, "Listen for the bass asking a question and the horns answering it."],
 ["Blue Train", "John Coltrane", 7, 2, 3, 3, 3, "Hear how the horns move together before the sax steps out."],
 ["Watermelon Man", "Herbie Hancock", 7, 3, 3, 4, 4, "The opening breathy rhythm keeps going under the bass."],
 ["Cheek to Cheek", "Ella Fitzgerald & Louis Armstrong", 7, 1, 3, 1, 1, "Follow the contrast between Ella’s smooth phrases and Louis’s gravelly voice."],
 ["Jolene", "Dolly Parton", 8, 2, 2, 2, 2, "The guitar pattern keeps circling under the plea in the vocal."],
 ["Slow Burn", "Kacey Musgraves", 8, 1, 2, 2, 2, "Listen for each new layer entering around the acoustic guitar."],
 ["Traveller", "Chris Stapleton", 8, 2, 1, 2, 2, "Let the grain in the vocal lead you through the chorus."],
 ["Man! I Feel Like a Woman!", "Shania Twain", 8, 3, 4, 3, 3, "That opening guitar riff comes back like a second hook."],
 ["Common Person", "Burna Boy", 9, 2, 3, 3, 3, "Hear the backing voices fill the spaces in the melody."],
 ["Reckless", "Wizkid", 9, 2, 2, 4, 3, "Listen for the tiny drum accents behind the vocal."],
 ["Me & U", "Tems", 9, 2, 2, 3, 3, "The vocal catches the offbeat and lets the last note hang."],
 ["Calm Down", "Rema", 9, 3, 3, 4, 4, "Follow the little guitar figure underneath the chorus."],
 ["Exodus", "Bob Marley & The Wailers", 10, 2, 3, 3, 3, "Count how long the bass holds the groove before the voices take over."],
 ["The Harder They Come", "Jimmy Cliff", 10, 3, 3, 3, 2, "The guitar chops leave space for the chorus to ring out."],
 ["West Indies", "Original Koffee", 10, 3, 4, 4, 3, "Listen for the bounce between the vocal and the percussion."],
 ["Skankin' Sweet", "Chronixx", 10, 2, 2, 3, 3, "Follow the keyboard chords falling between the main beats."],
 ["Lean On Me", "Kirk Franklin & The Family", 11, 3, 4, 4, 4, "Listen for each new voice joining the choir."],
 ["Can't Give Up Now", "Mary Mary", 11, 2, 2, 2, 3, "The voices open up into harmony at the end of each phrase."],
 ["Believe For It", "CeCe Winans", 11, 2, 3, 3, 4, "Notice how the backing voices grow around the lead."],
 ["Great God", "Tasha Cobbs Leonard", 11, 3, 4, 4, 4, "Listen for the choir answering the lead in rhythm."],
 ["Master of Puppets", "Metallica", 12, 4, 1, 4, 4, "The guitars change direction together in sharp little bursts."],
 ["Paranoid", "Black Sabbath", 12, 4, 1, 3, 3, "A short guitar figure sets the pace for the whole song."],
 ["Toxicity", "System Of A Down", 12, 4, 2, 4, 4, "Follow the drums as the quiet passage breaks open."],
 ["Crawling", "LINKIN PARK", 12, 4, 1, 4, 4, "The electronic intro gives way to a wall of guitars."],
 ["Sir Duke", "Stevie Wonder", 13, 4, 4, 4, 4, "Try following the horns through their fast unison run."],
 ["What's Going On", "Marvin Gaye", 13, 2, 2, 3, 4, "Listen for the voices talking behind the opening saxophone."],
 ["Chain of Fools", "Aretha Franklin", 13, 3, 3, 3, 3, "Hear how the backing singers echo the lead."],
 ["Let's Stay Together", "Al Green", 13, 2, 3, 3, 2, "The horns rise gently behind the falsetto."],
 ["Give up the Funk (Tear the Roof Off the Sucker)", "Parliament", 14, 3, 3, 4, 4, "Follow the low chant underneath the higher voices."],
 ["1999", "Prince", 14, 3, 4, 4, 4, "Listen for the singers handing the verse to one another."],
 ["That Lady, Pts. 1 & 2", "The Isley Brothers", 14, 3, 3, 3, 3, "The guitar stretches out over a tight bass groove."],
 ["Super Stupid", "Funkadelic", 14, 4, 1, 3, 4, "Hear how the distorted guitar locks into the drums."]
]
// The bins set the starting sound. Each later choice adds votes to one or more traits.
const questions=[
 ['Record bins','Choose your three favorite albums.',genres.map(x=>[x])],
 ['Center stage','What makes you rewind a song?',[['A line that feels personal',{2:1,4:1}],['A bass drop I felt in my chest',{1:4,3:4}],['The harmonies behind the hook',{4:4,2:3}],['A live solo that goes off script',{1:3,4:3}]]],
 ['The ballroom','Your friends pull you onto the floor. What gets you moving?',[['A slow dance',{1:0,3:1}],['A two-step with a good bounce',{1:2,3:3}],['A chorus everyone can scream',{1:4,2:4}],['Give me the fastest beat in the room',{1:4,3:4}]]],
 ['Window seat','It’s raining on the way home. What should the song do?',[['Let me sit with the sadness',{2:0,1:0}],['Make the city feel like a movie',{2:2,4:4}],['Remind me of a good summer',{2:4}],['Have me ready to go back out',{1:4,2:3}]]],
 ['Tape deck','Which version goes on your mixtape?',[['The stripped-down demo',{4:0,3:0}],['The polished studio version',{4:2}],['An extended club remix',{4:4,3:4}],['A live take with the crowd singing',{4:3,1:3}]]],
 ['Sound check','Which sound would you cut first?',[['The pounding drums',{3:0,1:1}],['The slow opening',{1:4}],['All those extra vocal layers',{4:0}],['The bright, cheerful hook',{2:0}]]],
 ['Listening booth','Which part could you listen to on repeat?',[['Warm piano chords',{4:1,3:1}],['A rolling bass line',{3:4}],['The melody on top',{4:3,3:2}]]],
 ['Bedroom radio','You have headphones on and no plans. Where does your mind go?',[['To someone I miss',{2:0}],['To the life I want',{2:3}],['To a night I’d live again',{2:4,1:3}],['Nowhere. I need it quiet.',{1:0,4:0}]]],
 ['The last pressing','What would make you keep a song forever?',[['The honesty in the lyrics',{4:1,2:1}],['A rhythm I can’t sit still through',{3:4,1:4}],['A sound I’ve never heard before',{4:4}],['It makes a bad day better',{2:4}]]]
]
let answers=[],q=0,match=[]
let lastPair=[],allowRepeats=false,lastLook=null
const families=[[0,12,13,14],[0,1,9],[2,3,4],[3,11],[4,8],[5,6,14],[9,10],[7,13,14],[7,0]]
function related(a,b){return families.some(group=>group.includes(a)&&group.includes(b))}
function profile(){
 const votes=[[],[],[],[],[]]
 answers.forEach((a,i)=>{if(i)for(const [k,v] of Object.entries(questions[i][2][a][1]))votes[k].push(v)})
 const average=v=>v.reduce((a,b)=>a+b,0)/v.length
 const picks=favorites.map(i=>albums[i])
 return votes.slice(1).map((v,i)=>.55*average(v)+.45*average(picks.map(p=>p[i+3])))
}
function rank(){
 const target=profile()
 const picks=favorites.map(i=>albums[i])
 function distance(i){
  const r=records[i]
  const gap=target.reduce((sum,v,j)=>sum+(v-r[j+3])**2,0)
  const affinity=picks.reduce((sum,p)=>sum+(p[2]===r[2]?2.5:related(p[2],r[2])? .85:0),0)
  return gap-affinity+(picks.some(p=>p[0]===r[1])? .65:0)
 }
 // Each track points to its source LP in the bin, or -1 for an outside release.
 const sources=[24,-1,26,31,34,33,32,-1,-1,-1,43,-1,-1,39,41,40,45,47,46,-1,-1,48,17,49,-1,20,-1,17,1,-1,29,-1,-1,2,-1,9,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81]
 const options=records.map((_,i)=>i).filter(i=>!favorites.includes(sources[i])&&(allowRepeats||!lastPair.includes(i)))
 const scores=options.map(i=>({i,gap:distance(i)}))
 const closest=scores.reduce((a,b)=>a.gap<=b.gap?a:b).i
 const base=records[closest]
 const opposite=scores.filter(({i})=>records[i][2]!==base[2]&&records[i][1]!==base[1])
 for(const entry of opposite){
  const r=records[entry.i]
  const contrast=target.reduce((sum,_,j)=>sum+(r[j+3]-base[j+3])**2,0)
  entry.score=.55*entry.gap+.45*contrast
 }
 return [closest,opposite.reduce((a,b)=>a.score>=b.score?a:b).i]
}
function matchNotes(r){
 const traits=[['low energy','moderate energy','high energy'],['a dark mood','a bittersweet mood','a bright mood'],['a light beat','a steady beat','a strong beat'],['a spare arrangement','a balanced arrangement','a layered arrangement']]
 const target=profile()
 const best=target.map((v,i)=>({i,gap:Math.abs(v-r[i+3])})).sort((a,b)=>a.gap-b.gap).slice(0,2)
 const sound=best.map(({i})=>traits[i][Math.round(r[i+3]/2)]).join(' and ')
 function gap(p){return target.reduce((sum,_,i)=>sum+(p[i+3]-r[i+3])**2,0)}
 const nearest=favorites.map(i=>albums[i]).sort((a,b)=>gap(a)-gap(b))[0]
 return 'Of your three albums, “'+nearest[1]+'” comes closest to this track. The two strongest matches to your quiz and album mix are '+sound+'.'
}
function result(){
 const k=match[side], [title,artist,genre,e,m,b,t,note]=records[k]
 const base=records[match[0]]
 const tags=['Energy','Brightness','Beat','Layers']
 const contrasts=tags.map((x,i)=>i).sort((a,b)=>Math.abs(base[b+3]-records[k][b+3])-Math.abs(base[a+3]-records[k][a+3]))
 const i=contrasts[0]
 const change=[['quieter','more energetic'],['darker','brighter'],['less beat-driven','more beat-driven'],['sparser','more layered']][i][Number(records[k][i+3]>base[i+3])]
 return `<article class="split result ${side?'reverse':''}"><div><small>${side?'Side B / Your opposite':'Side A / Your match'}　 ·　 ${genres[genre]}</small>
 <h2>${title}</h2><strong>${artist}</strong>
 <p>${side?`From ${genres[base[2]]} to ${genres[genre]}. This one takes a ${change} turn from “${base[0]}.”`:`You picked ${questions[6][2][answers[6]][0].toLowerCase()} in June’s room.`} ${note}</p>
 <details class="reason"><summary>Why this song?</summary><p>${side?'We looked for a different artist and genre, then compared energy, brightness, beat and layers against your taste and Side A.':matchNotes(records[k])}</p>
 <p>Your records · ${favorites.map(i=>albums[i][1]).join(' / ')}</p></details>
 <div id="catalog" aria-live="polite">Checking Apple Music…</div>
 <button class="action" onclick="side=1-side;show(4)">${side?'Return to your match':'Flip for your opposite'} ↻</button>
 <p><button onclick="saveSide(this)">${saved.includes(k)?'Remove from collection':'+ Save this song'}</button>　<button onclick="ticket()">Save ticket ↓</button></p>
 <button onclick="openBook()">Hall of Records ↗</button> · <button onclick="show(5)">Archive</button> · <button onclick="show(1)">Edit answers</button> · <button onclick="finishVisit(true)">Start fresh</button>
 <form class="end-visit signature" onsubmit="finishRecord(event)"><label>Your nickname<input name="nickname" required maxlength="12" pattern="[a-zA-Z0-9_]{1,12}" placeholder="Nickname" title="Use letters, numbers or underscores" autocomplete="off"></label><small>1–12 letters, numbers or underscores. Saved on this device only.</small><button class="action">Finish</button><small role="alert"></small></form></div>
 <div><button style="display:block;margin:auto" aria-label="Flip record" onclick="side=1-side;show(4)">${disc(side?'B':'A')}</button>
 <div class="meters">${tags.map((x,i)=>`<small>${x} ${'▮'.repeat(records[k][i+3]+1)}${'▯'.repeat(4-records[k][i+3])}</small>`).join('')}</div><div class="crate-strip">${favorites.map(id=>`<img src="covers/${id}.jpg" alt="${albums[id][1]}">`).join('')}</div></div></article>`
}
