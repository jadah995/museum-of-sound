const main=document.querySelector('main')
let bpm=96,side=0
function back(n){return '<button class="back" onclick="show('+n+')">← Back</button>'}
function disc(text){return '<div class="disc"><span>'+text+'</span></div>'}
// Confirmation lasts for this visit. Saved outfits never skip the title screen.
let listenerConfirmed=false
function intro(){
 return `<article class="intro">
 <div class="theater" aria-hidden="true"><canvas class="hall-details" width="1672" height="941"></canvas><div class="wall-record"></div><i class="woofer left-cone"></i><i class="woofer right-cone"></i> <svg class="mini-deck" viewBox="0 0 350 80" aria-hidden="true">
  <defs>
   <linearGradient id="wallGold"><stop stop-color="#ffa605"/><stop offset="1" stop-color="#ffbb00"/></linearGradient>
   <radialGradient id="pressing"><stop stop-color="#302032"/><stop offset=".6" stop-color="#100b1a"/><stop offset="1" stop-color="#080611"/></radialGradient>
  </defs>
  <path fill="url(#wallGold)" d="M198 34H226V31H248V30H258V43H245V47H198Z"/>
  <path fill="#fa8600" d="M244 31h3v15h-3z"/>
  <ellipse cx="176.5" cy="45" rx="66" ry="8.6" fill="#060511"/>
  <g transform="translate(176.5 45) scale(1 .125)">
   <g class="platter">
    <circle r="65" fill="url(#pressing)"/>
    <path fill="#624b68" opacity=".7" d="M-62 -16L-18 -5L-19 3L-64 10ZM62 16L18 5L19 -3L64 -10Z"/>
    <g fill="none" stroke="#221a2b" stroke-width="2">
     <circle r="58"/><circle r="50"/><circle r="42"/><circle r="34"/><circle r="26"/>
    </g>
    <circle r="18" fill="#cf1721"/><path d="M6 -6H15V3H6Z" fill="#ffcd69"/>
   </g>
  </g>
  <path fill="#553442" d="M174 47h5l6 5h-17z"/><path fill="#ffbd60" d="M175 47h3l2 5h-7z"/>
  <path fill="#372018" d="M174 44v-5h5v5z"/><path fill="#fff4a3" d="M176 40h2v3h-2z"/>
  <g class="needle">
   <path stroke="#351108" stroke-width="8" d="M265 33L206 39"/>
   <path stroke="#d6800a" stroke-width="5" d="M265 33L206 39"/>
   <path stroke="#fff083" stroke-width="2" d="M262 32L206 38"/>
   <path fill="#381306" d="M203 36h8v6h-4v3h-8v-5h4z"/>
   <path fill="#ffba13" d="M204 37h5v4h-4v2h-5v-2h4z"/>
   <path fill="#fffca4" d="M205 37h3v3h-3z"/>
  </g>
 </svg>
</div>
 <div class="billing">Welcome to the Museum of Sound</div>
 <h1>Side B</h1>
 <p class="motto">Discover the other side of your sound.</p>
 <div class="invitation">
 <p class="intro-note">Nine questions, two songs. Side A matches your taste. Side B is the song you might’ve skipped.</p>
 <button class="action" onclick="show(2)">Create Your Listener</button>
 </div></article>`
}
function show(n){
 if(n===1)wing=Math.min(wing,unlockedRoom())
 if((n===4||n===6)&&(unlockedRoom()!==3||match.length!==2))return
 clearTimeout(revealTimer)
 if(!listenerConfirmed && n!==3 && n!==2)return
 if(!listenerConfirmed && n===2 && previous!==3)return
 closeLounge();leaveRoom();stopLoop();stopPreview();stopBell()
 document.querySelector("audio")?.pause()
 document.body.className=[1,3,4,5].includes(n)?'paper':''
 document.querySelector('header').hidden=n===2||n===3||n===6
 let html=''
 if(n===3)html=intro()
 if(n===2)html=fitting()
 if(n===0)html=lobby()
 if(n===1)html=roomMarkup()
 if(n===6)html=pressing()
 if(n===4)html=result()
 if(n===5)html=`<article><small>Museum of Sound　 /　 Personal archive</small><h2>Record archive</h2>
 ${saved.map(k=>{const [t,a]=records[k];return `<div class="track"><small>${genres[records[k][2]]}</small><a target="_blank" rel="noopener" href="${search(t,a)}">${t} · ${a} ↗</a><button onclick="removeSide(${k})">Remove</button></div>`}).join('')||'<p>Save a side after your visit to find it here.</p>'}
 <p><button onclick="openBook()">Listener’s Guestbook ↗</button> · <button onclick="show(0)">Return to entrance →</button></p>${match.length?back(4):''}</article>`
 previous=n
 main.innerHTML=html
 if(n===3)animateHall()
 if(n===2)updatePreview()
 if(n===0){drawVisitor();openLounge()}
 if(n===1)mountRoom()
 main.focus({preventScroll:true});window.scrollTo(0,0)
 if(n===4)lookup(...records[match[side]])
}
let previous=3

// The hall artwork is 1672 by 941. Keep the animations inside their frames.
function animateHall(){
 const layer=document.querySelector('.hall-details')
 if(!layer||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const ctx=layer.getContext('2d')
 const rect=(x,y,w,h,color)=>{
  ctx.fillStyle=color
  ctx.fillRect(Math.round(x),Math.round(y),w,h)
 }
 const ease=n=>Math.min(1,Math.max(0,n))**2*(3-2*Math.min(1,Math.max(0,n)))
 const start=performance.now()
 let last=-100
 function frame(now){
  if(!layer.isConnected)return
  requestAnimationFrame(frame)
  if(now-last<60)return
  last=now
  const t=(now-start)/1000
  ctx.clearRect(0,0,1672,941)
  // Broken streaks of sunset and streetlights in the Mississippi.
  for(const [x,color] of [[111,'#ff9c5b'],[138,'#ffc550'],[180,'#ffcd73'],[226,'#f99166'],[264,'#ffed72'],[327,'#ffcf55'],[381,'#ffd778']]){
   for(let i=0;i<8;i++){
    const phase=t*3+i*2.7+x
    const w=(x===264?17:4)+Math.round(5+5*Math.sin(phase))
    ctx.globalAlpha=.48+.41*Math.sin(phase+1)
    rect(x-w/2+Math.sin(phase*.7)*6,579+5*i+2*Math.cos(phase),w,2,color)
   }
  }
  ctx.globalAlpha=1
  // A little clothbound volume rises from the front display.
  const beat=t%10
  const lift=ease((beat-.45)/1.1)-ease((beat-3.5)/1.05)
  if(lift>0){
   const x=1463-12*lift,y=609-lift*(85+5*Math.sin(t*4))
   const width=Math.round(6+25*lift)
   for(const d of [-1,1]){
    for(let j=0;j<width;j++){
     const top=y-24-Math.round(6*Math.sin(j/width*2.4))
     const u=x+j*d
     rect(u,top-2,2,31,'#371327')
     rect(u,top,2,27,'#ae202c')
     if(j<width-2){
      rect(u,top+1,2,22,d===1?'#ffdf88':'#fff3b8')
      for(let l=0;l<4;l++)if(j>4&&j<width-6)rect(u,top+5+l*4,2,1,'#b37640')
     }
    }
   }
   const flip=Math.cos(t*7)
   for(let j=0;j<width-2;j++){
    rect(x+flip*j,y-23-j*(1-Math.abs(flip)),2,23,'#fff6cf')
   }
   for(let i=0;i<5;i++){
    const h=(t*28+i*19)%68
    const u=x+Math.sin(i*8+t)*46,v=y-22-h
    if(h<45){rect(u-3,v,7,1,'#ffef8b');rect(u,v-3,1,7,'#fffacc')}
   }
  }
  // The two panels slide behind the tied-back velvet every five seconds.
  const closed=ease((beat-4)/1)-ease((beat-9)/1)
  if(closed<=0)return
  ctx.save()
  ctx.translate(1170,350)
  ctx.beginPath()
  ctx.moveTo(105,204);ctx.lineTo(190,36);ctx.quadraticCurveTo(250,5,309,36)
  ctx.lineTo(393,205);ctx.lineTo(365,222);ctx.lineTo(351,390)
  ctx.lineTo(144,390);ctx.lineTo(124,223);ctx.closePath();ctx.clip()
  const folds=['#34030f','#510413','#7c0719','#9c091b','#c71221','#e32a28','#b20a1d','#890516','#650619','#460413']
  for(const dir of [-1,1]){
   const edge=248+dir*Math.round(152*(1-closed))
   for(let j=0;j<156;j+=3){
    const col=dir===1?edge+j:edge-j-3
    const hem=381+Math.round(4*Math.sin(j*.21))
    rect(col,0,3,hem,folds[(j/3)%10])
    rect(col,hem-9,3,3,'#e18d23')
    rect(col,hem-4,3,2,'#ffbd48')
   }
   rect(edge-1,0,2,380,'#420415')
  }
  ctx.restore()
 }
 frame(start)
}
