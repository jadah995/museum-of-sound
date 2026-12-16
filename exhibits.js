// Coordinates match the 512 x 256 rooms. Keep all art behind the characters.
const playedKeys=new Map()
function strikeKey(hz,length){
 if(previous!==1||wing!==2)return
 const pitch=Math.round(69+12*Math.log2(hz/440))
 playedKeys.set(pitch,performance.now()+length*650)
}
function exhibits(g,t){
 function box(x,y,w,h,color){
  g.fillStyle=color
  g.fillRect(Math.round(x),Math.round(y),w,h)
 }
 function star(x,y,color){
  box(x-2,y,5,1,color);box(x,y-2,1,5,color);box(x,y,1,1,'#fffdeb')
 }
 function note(x,y,color){
  box(x,y,3,2,color);box(x+2,y-5,1,6,color);box(x+3,y-5,2,2,color)
 }
 const rhythm=t*bpm/60
 if(wing===0){
  // Highlights travel along the curved rows of mirror tiles.
  for(let row=-4;row<=4;row++){
   const y=row*6
   for(let n=0;n<9;n++){
    const a=(n*Math.PI/4.5+rhythm*.42+row*.04)%(2*Math.PI)
    if(a>Math.PI)continue
    const x=Math.cos(a)*Math.sqrt(29*29-y*y)
    const w=Math.max(1,Math.round(Math.sin(a)*5))
    box(445+x-w/2,84+y,w,4,(n+row)%3?'#fff4ab66':'#efd5ffcb')
   }
  }
  for(let i=0;i<18;i++){
   const x=(i*47+rhythm*24)%570-25
   const y=213+(i*17)%40
   box(x,y,6+i%6,2,i%3?'#ffe08480':'#ffb9df88')
  }
  for(let i=0;i<4;i++){
   const a=rhythm*.65+i*1.57
   star(445+30*Math.cos(a),86+30*Math.sin(a),'#ffefa6')
  }
  // A quiet phrase rises from the microphone.
  for(let i=0;i<3;i++){
   const p=(rhythm/5+i/3)%1
   g.globalAlpha=Math.sin(p*Math.PI)
   note(265+p*32+5*Math.sin(8*p),97-p*51,'#ffdf84')
  }
  g.globalAlpha=1
  const bin=Math.floor(t/2)%4
  box([38,68,97,125][bin],144,23,2,'#ffe296a8')
 }else if(wing===1){
  // Clip pedestrians and rain to the panes so the mullions stay in front.
  g.save();g.beginPath()
  for(const [x,w] of [[39,25],[69,60],[133,23]]){
   for(const [y,h] of [[48,27],[79,46],[129,26],[160,23]])g.rect(x,y,w,h)
  }
  g.clip()
  const pedestrian=(x,feet,dir,coat,umbrella)=>{
   const phase=t*8+x*.014
   const top=feet-22+Math.round(Math.abs(Math.sin(phase)))
   const dark='#090f26'
   for(const sign of [-1,1]){
    const stride=Math.round(Math.sin(phase)*sign*3)
    for(let k=0;k<10;k++)box(x+sign+stride*k/9,feet-10+k,2,1,dark)
    box(x+sign+stride+(dir<0?-2:0),feet,4,1,'#bdb9ae')
   }
   box(x-3,top+5,7,9,dark);box(x-2,top+5,5,8,coat)
   box(x-2,top,5,5,dark);box(x+dir*2,top+2,1,2,'#ce8663')
   box(x-3,top+5,7,1,'#ffc56e')
   box(x+dir*3,top+7,2,3,coat)
   box(x-3,feet+3,7,1,coat+'88')
   if(umbrella){
    box(x+dir*4,top-4,1,14,'#bfd3e4')
    box(x-10,top-4,21,2,coat);box(x-8,top-6,17,2,coat)
    box(x-5,top-8,11,2,coat);box(x-2,top-9,5,1,'#ffe6b2')
    box(x-7,top-6,3,1,'#fff0b2')
   }
  }
  pedestrian(169-(t*13+32)%174,163,-1,'#4d9eaf',false)
  pedestrian(16+(t*16+28)%182,169,1,'#dc4e39',true)
  pedestrian(16+(t*16+10)%182,170,1,'#e3a341',false)
  for(let i=0;i<72;i++){
   const y=(i*29+t*(85+i%5*10))%140
   box(39+(i*37-y*.22+120)%120,46+y,1,4,'#c3e5ff77')
  }
  g.restore()
  for(const x of [240,280]){
   for(let k=0;k<3;k++){
    const a=t*2.6+k*Math.PI*2/3
    box(x+4*Math.sin(a),151+4*Math.cos(a),2,2,'#e9dfb3')
   }
  }
  for(const x of [235,284]){
   const angle=Math.sin(rhythm*4+x)*.62
   for(let k=0;k<=12;k++)box(x+Math.sin(angle)*k,125-Math.cos(angle)*k,1,1,'#691722')
  }
  for(let j=0;j<4;j++){
   const h=2+Math.round(10*Math.abs(Math.sin(rhythm*3+j)))
   box(235+j*12,90-h,8,h,'#daff9c99')
  }
  if(mode==='dialogue'&&q===5)note(444+Math.sin(t*4)*5,113-30*(t%1),'#fff1ba')
 }else{
  // Four octaves, with independent white key travel and black keys.
  const keys=[]
  for(let midi=41;midi<=88;midi++){
   const black=[1,3,6,8,10].includes(midi%12)
   keys.push({midi,black})
  }
  const {playing}=performancePose(t*1000)
  const active=m=>playing.includes(m)
  let x=48
  box(47,157,114,9,'#21101b')
  for(const key of keys){
   if(key.black)continue
   const down=active(key.midi)
   box(x,down?159:157,3,7,down?'#ffb431':'#ffebc2')
   if(down)box(x-1,155,5,3,'#ffcd4688')
   x+=4
  }
  x=48
  for(const key of keys){
   if(key.black)box(x-1,157,2,4,active(key.midi)?'#fd9d24':'#21101b')
   else x+=4
  }
  if(playing.length)for(let i=0;i<3;i++){
   const p=(rhythm/6+i/3)%1
   g.globalAlpha=Math.sin(p*Math.PI)
   note(74+i*23+6*Math.sin(6*p),151-p*41,'#ffe884')
  }
  g.globalAlpha=1
  // The wall record and the listening chair react to the same beat.
  for(let i=0;i<2;i++){
   const a=t*.88+i*Math.PI
   box(418+12*Math.cos(a),109+12*Math.sin(a),3,2,'#a94713')
   for(let j=0;j<8;j++)box(418+49*Math.cos(a+j*.017),109+49*Math.sin(a+j*.017),1,1,'#ffebac')
  }
  for(let i=0;i<23;i++){
   const a=Math.PI+i*Math.PI/22
   if(Math.cos(i*.52-rhythm*2)>.2)star(418+60*Math.cos(a),109+60*Math.sin(a),'#ffe17e')
  }
  for(const sign of [-1,1]){
   const d=12+Math.round(4*(rhythm%1))
   box(280+sign*d,150,1,7,'#ffe093')
   box(280+sign*(d+3),152,1,3,'#ffb969')
  }
 }
}
