// One pixel sprite for the fitting mirror, lobby and three galleries.
const wardrobe={
 style:['High puff','Locs','Coils','Braids','Fade','Bob','Bald','Short cut','Wavy hair','Straight hair','Pixie','Twin buns','Ponytail','Afro','Cornrows'],
 skin:['#63372c','#85432d','#ac5c39','#c77b4c','#df9869','#efba89','#ffdab6','#ffe4d0'],
 hair:['#211827','#52302b','#95352d','#d17337','#e4bb60','#ded8d2','#603571','#254b70'],
 eyes:['#502817','#a85924','#45804b','#478cdc','#abb2bb','#9356b3'],
 shirt:['#d93039','#ec7751','#efb929','#188e83','#3475c9','#8860b6','#fa98bb','#fff1d1','#292036'],
 cut:['Varsity','Striped tee','Hoodie','Plain tee','Raincoat','Pinstripe suit','Pulse suit'],
 device:['Over-ear headphones','Earbuds','Record player','Phone out loud','Speaker']
}
const labels={style:'Hair style',skin:'Skin tone',hair:'Hair color',eyes:'Eye color',shirt:'Shirt color',cut:'Shirt style',device:'How do you listen?'}
const colors={skin:['Espresso','Umber','Chestnut','Caramel','Honey','Sand','Peach','Porcelain'],hair:['Black','Brown','Auburn','Copper','Blonde','Silver','Plum','Navy'],eyes:['Brown','Amber','Green','Blue','Gray','Violet'],shirt:['Cherry','Coral','Gold','Teal','Blue','Purple','Pink','Cream','Black']}
const defaultLook={style:0,skin:2,hair:0,eyes:0,shirt:0,cut:0,device:0}
let listener={...defaultLook}
let draft,returnRoom=0,customLook
const cast=[
 ['Custom',null],
 ['Coraline',{character:1,style:5,skin:6,hair:7,eyes:0,shirt:2,cut:4}],
 ['Spider-Man',{character:2,style:6,skin:2,hair:0,eyes:0,shirt:0,cut:6}],
 ['Phineas',{character:3,style:7,skin:6,hair:2,eyes:3,shirt:1,cut:1}],
 ['Ferb',{character:4,style:7,skin:6,hair:0,eyes:3,shirt:2,cut:3}],
 ['Nova',{character:5,style:13,skin:1,hair:0,eyes:1,shirt:6,cut:3},'Disco singer · gold hoops and a mirrored jumpsuit'],
 ['Rio',{character:6,style:8,skin:3,hair:1,eyes:2,shirt:4,cut:3},'Country guitarist · a wide brim and red bandanna'],
 ['Miso',{character:7,style:6,skin:0,hair:0,eyes:2,shirt:8,cut:5},'Jazz cat · mint eyes and a bow tie'],
 ['Loop',{character:8,style:6,skin:3,hair:0,eyes:3,shirt:3,cut:3},'Cassette robot · twin reels and a level meter'],
 ['Riff',{character:9,style:4,skin:5,hair:2,eyes:4,shirt:8,cut:3},'Punk drummer · a pink mohawk and studded boots'],
 ['Perry',{character:10,style:6,skin:3,hair:0,eyes:0,shirt:3,cut:3},'Undercover in the lounge with a brown fedora'],
 ['Candace',{character:11,style:9,skin:6,hair:3,eyes:3,shirt:0,cut:3},'Red top, white skirt and matching sneakers'],
 ['Isabella',{character:12,style:5,skin:5,hair:0,eyes:0,shirt:6,cut:3},'Pink bow and a matching dress'],
 ['Star Coraline',{character:13,style:5,skin:6,hair:7,eyes:0,shirt:8,cut:3},'Coraline in her star sweater and red skirt'],
 ['Professor Pantoja',{character:14,style:7,skin:5,hair:0,eyes:0,shirt:4,cut:3},'CSE 2004 · Guest listener. Your picks decide what he hears.']
]
try{
 const savedLook=JSON.parse(localStorage.getItem('listener1'))
 for(const k in listener)if(Number.isInteger(savedLook?.[k])&&wardrobe[k][savedLook[k]])listener[k]=savedLook[k]
 if(Number.isInteger(savedLook?.character)&&cast[savedLook.character]?.[1])listener.character=savedLook.character
 if(listener.character===14)listener.skin=cast[14][1].skin
}catch{}
function chooseCast(i){
 draft={...(cast[i][1]||customLook),device:draft.device}
 updatePreview()
}
function activeCast(){return draft.character||0}
function paintListener(canvas,look,step=0){
 const g=canvas.getContext('2d')
 g.clearRect(0,0,40,48)
 const ink='#150f20',cream='#fff1c2',sun='#ffbf49',teal='#52dbd6'
 const {style,cut,device}=look
 const hair=wardrobe.hair[look.hair],skin=wardrobe.skin[look.skin],shirt=wardrobe.shirt[look.shirt]
 const r=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const tile=(c,x,y,w,h)=>{r(ink,x,y,w,h);r(c,x+1,y+1,w-2,h-2)}
 r('#120b2188',7,44,25,2)
 if(look.character>1&&look.character<=4){
  const id=look.character,blue='#1d4d98',red='#e3283b',gold='#ffce28',purple='#592995',white='#fffaf0'
  const hand=17+(device<2?step:0)
  function eye(x,y){
   tile(white,x,y,7,7);r(white,x+2,y,3,7);r(white,x,y+2,7,3)
   r('#142750',x+4,y+2,2,3);r(white,x+4,y+2,1,1)
  }
  for(let j=0;j<2;j++){
   const x=13+j*7+(j?step:-step)
   tile(id===4?purple:id===3?skin:blue,x+1,32,6,11)
   tile([ink,gold,red,blue,ink][id],x, id<=2?39:41,9,id<=2?6:4)
   if(id===3)r(white,x+5,42,3,2)
   if(id===1)r(cream,x+1,40,4,1)
  }
  if(id===2){
   tile(red,12,21,16,14);r(blue,13,27,5,6);r(blue,26,27,1,6)
   tile(red,hand-5,24,6,11)
   r(ink,21,25,2,6)
   for(let d of [-1,1])for(let j=0;j<3;j++){
    r(ink,21+d*2,26+j*2,2,1);r(ink,21+d*3,25+j*3,1,2)
   }
   for(let y=0;y<20;y++){
    const x=[5,3,2,1,1,0,0,0,0,0,0,0,0,1,1,2,3,4,6,8][y]
    r(ink,10+x,4+y,22-2*x,1)
    if(y&&y<19)r(red,11+x,4+y,20-2*x,1)
   }
   for(let y=6;y<22;y++){
    const w=Math.floor(Math.abs(14-y)*.8)
    for(let x of [22,21-w,23+w])r('#812032',x,y,1,1)
   }
   for(let y of [9,13,17,20])r('#812032',y===20?15:12,y,y===20?13:18,1)
   for(let j=0;j<6;j++){
    const y=10+Math.floor(j*.7)
    for(const x of [15+j,29-j]){
     r(ink,x,y,1,8-Math.floor(j*.7))
     if(j>0&&j<5)r(white,x,y+2,1,5-Math.floor(j*.7))
    }
   }
  }
  if(id===3){
   tile(blue,12,32,16,6);r(ink,19,35,1,3)
   tile('#ff8c15',13,23,14,11)
   for(let y=25;y<34;y+=4)r(cream,14,y,12,2)
   tile(skin,hand-4,28,5,7);tile('#ff8c15',hand-5,24,6,6);r(cream,hand-4,26,4,2)
   for(let y=0;y<16;y++){
    const x=8+Math.floor(y*.65),w=31-Math.floor(y*1.85)
    r(ink,x,9+y,w,1)
    if(y>0&&w>3)r(skin,x+1,9+y,w-2,1)
   }
   for(let j=0;j<7;j++){
    r(red,7+j,10-j,4,2);r(red,5,6+j,2+j,2);r(red,3+j,12-j,2,2)
   }
   eye(25,7);eye(19,6)
   r(ink,21,17,5,1);r(ink,20,16,1,1);r('#ae613b',14,12,1,1)
  }
  if(id===4){
   tile('#fff391',12,23,16,10);tile(purple,13,28,14,10)
   r(white,18,24,7,2);r('#371954',14,29,12,2);r(sun,20,29,3,2)
   tile(skin,hand-4,28,5,7);tile('#fff391',hand-5,24,6,6)
   tile(skin,13,5,13,20);tile(skin,23,14,10,6);r(skin,22,15,4,4)
   r(ink,23,21,3,1);eye(21,8);eye(16,10)
   const green='#0aaa58'
   for(let j=0;j<6;j++){
    r(green,10+j,2+j,11,2);r(green,15+j,6-j,3,3);r(green,22+j,3+j,4,2)
   }
   r(green,14,4,15,2);r('#76ed70',17,4,5,1)
  }
 }else{
 for(let j=0;j<2;j++){
  const x=13+j*7+(j?step:-step)
  tile('#384372',x,32,7,12);r('#6872a0',x+1,35,1,6)
  tile(cream,x,41,9,4);r(shirt,x+1,42,4,1)
 }
 // Draw longer silhouettes behind the shoulders.
 const shine='#ffffff38'
 function puff(x,y,size){
  tile(hair,x+2,y,size-4,size)
  tile(hair,x,y+2,size,size-4)
  r(hair,x+2,y+1,size-4,size-2)
  r(shine,x+3,y+2,Math.max(1,size-6),1)
 }
 if(style===8){
  for(let i=0;i<5;i++)puff(6-i%2*3,8+i*4,11)
  puff(21,8,10);puff(23,15,8)
 }
 if(style===9){
  tile(hair,8,10,21,22);tile(hair,10,7,17,6)
  r(hair,9,11,17,20);r(shine,10,12,1,16)
  r(hair,9,31,2,2);r(hair,12,31,2,3)
 }
 if(style===11){puff(5,1,11);puff(23,1,11);r(sun,10,9,5,2);r(sun,24,9,5,2)}
 if(style===12){
  puff(4,7,10);tile(hair,3,12,8,12)
  tile(hair,1,21,8,6);r(hair,4,14,5,10);r(shine,5,13,1,7);r(sun,10,9,2,6)
 }
 if(style===13){
  puff(5,1,26)
  for(const [x,y] of [[2,9],[4,5],[9,2],[15,0],[22,2],[26,6],[27,12],[5,17]])puff(x,y,9)
  r(hair,8,8,22,12)
 }
 if(style===0){tile(hair,7,2,15,11);tile(hair,5,4,19,7);r(hair,8,3,13,9);r('#ffffff30',9,4,6,1);r(sun,11,10,9,2)}
 if(style===5)tile(hair,9,11,19,14)
 if(style===2){tile(hair,7,7,24,17);tile(hair,10,5,18,21);r(hair,8,8,22,14)}
 tile(shirt,12,23,16,12)
 if(cut===0){r(cream,13,32,14,1);r(cream,21,24,1,8);r(sun,24,26,2,3)}
 if(cut===1)for(let y=26;y<=32;y+=3)r(cream,13,y,14,1)
 if(cut===2){tile(shirt,9,21,18,6);r(cream,19,26,1,4);r(cream,23,26,1,4);r('#0003',18,31,8,2)}
 r('#0003',13,25,3,8)
 if(cut===4){
  tile(shirt,10,22,20,6);tile(shirt,12,26,17,11)
  r(shirt,13,25,15,6);r(ink,21,25,1,11)
  for(let y=26;y<36;y+=3)r(cream,22,y,2,1)
  r('#0004',24,31,4,3);r(cream,24,31,4,1)
  for(let j=0;j<2;j++)tile(shirt,13+j*7+(j?step:-step),39,9,6)
 }
 if(cut===5){
  for(let x=14;x<27;x+=3)r(cream,x,24,1,10)
  for(let y=0;y<5;y++)r(ink,17+y,24+y,10-2*y,1)
  r('#f84554',19,24,6,2);r(sun,21,25,2,2)
  r(ink,21,28,2,6);r(sun,21,30,1,1)
 }
 if(cut===6){
  tile(ink,13,25,14,8)
  for(const [i,h] of [1,3,1,5,7,3,1,3,1].entries())r(teal,18+i,29-(h>>1),1,h)
  r(shirt,12,32,16,2)
 }
 // Face, eyes, hair and ear.
 tile(skin,12,10,17,13);r(skin,15,21,11,2);r(ink,16,23,10,1)
 r('#0002',13,12,3,9)
 for(const x of [18,25]){
  r(ink,x-1,14,4,1);r(cream,x-1,16,4,3);r(wardrobe.eyes[look.eyes],x,16,3,3);r(ink,x+1,16,1,2);r('#fff',x,16,1,1)
 }
 r(ink,22,20,3,1);r('#ffaf8166',17,19,3,1)
 if(style!==6){
  tile(hair,11,style===4?9:8,18,5)
  r(hair,12,11,5,6);r(hair,15,11,5,2);r('#ffffff26',15,10,7,1)
  if(style===7){
   tile(hair,13,6,13,5);r(hair,14,8,12,3)
   for(let j=0;j<4;j++)r(shine,14+j*3,7+j%2,2,1)
   r(hair,11,12,2,4);r(hair,25,12,2,2)
  }
  if(style===8){puff(10,6,8);puff(16,5,8);r(hair,14,10,5,4)}
  if(style===9){r(hair,11,10,5,8);r(shine,12,11,1,6);r(hair,24,12,4,2);r(skin,21,11,1,2)}
  if(style===10){
   tile(hair,10,7,15,5);r(hair,12,8,15,4)
   for(let j=0;j<4;j++)r(hair,15+j*3,11,3,5-j)
   r(hair,9,10,3,9);r(shine,13,9,6,1)
  }
  if(style===11)r(skin,20,9,1,3)
  if(style===13)for(let x=12;x<28;x+=4)r(hair,x,10,3,4)
  if(style===14){
   for(let j=0;j<3;j++){
    r(skin,12,9+j*2,8+j*2,1)
    r(ink,6+j*2,10+j*2,6-j*2,2);r(hair,6+j*2,11+j*2,1,10+j*2)
    r(sun,6+j*2,21+j*4,1,1)
    for(let x=13;x<27;x+=3)r(shine,x,10+j*2,1,1)
   }
  }
  if(style===5)r(hair,12,12,15,2)
  if(style===2)for(let i=9;i<29;i+=4)tile(hair,i,8+(i%3),5,5)
  if(style===1||style===3)tile(hair,6,9,12,6)
  if(style===1||style===3)for(let j=0;j<4;j++){
   const x=5+j*3,y=(style===3?33:26)-(j%2)*3
   r(ink,x,11,3,y-9);r(hair,x,12,style===3?1:2,y-11)
   for(let a=13;a<y;a+=4)r('#fff2',x,a,1,2)
   if(style===3)r(sun,x,y-1,2,2)
  }
 }
 r(skin,14,16,2,4);r(sun,14,20,2,1)
 if(cut===6){
  tile(ink,15,14,16,6)
  r(teal,16,15,14,1);r(teal,17,18,12,1)
  for(const x of [18,25]){r(wardrobe.eyes[look.eyes],x,16,3,2);r(cream,x,16,1,1)}
  r(shirt,16,20,11,3);r(ink,20,21,5,1)
 }
 const hand=17+(device<2?step:0), lift=step>0?1:0
 tile(cut===0?cream:shirt,hand-5,25,6,8)
 r(skin,hand-4,32,4,3)
 if(look.character===1){
  tile('#102354',9,7,21,6);r('#1d4591',12,6,14,3)
  r('#284b92',10,10,5,12);r('#152654',11,19,2,5)
  r('#719ee0',13,7,8,1);r(sun,10,12,5,1);r(sun,12,11,1,3)
  r('#cb755a',19,20,1,1);r('#cb755a',17,20,1,1)
 }
 }
 // Stage costumes share the walking frames and device layer.
 const id=look.character
 if(id>=5){
  const pink='#ff62ab',gold='#ffd455',mint='#62ffdb',denim='#275885'
  function boots(color,trim){
   for(const sign of [-1,1]){
    const x=(sign<0?13:20)+sign*step
    tile(color,x,38,7,6);tile(color,x,41,9,4)
    r(trim,x+1,39,5,1);r(trim,x+1,43,7,1)
   }
  }
  if(id===5){
   // Nova wears a mirrored jumpsuit and gold hoops.
   for(const x of [13-step,20+step]){
    tile('#a42770',x,34,7,8);r(pink,x+1,35,2,5)
   }
   boots('#8d245c',gold)
   for(let y=25;y<34;y+=2)for(let x=18;x<27;x+=3)r((x+y)%2?cream:gold,x,y,1,1)
   r(gold,17,31,10,2);r(cream,21,31,3,2)
   for(const x of [15,28]){r(gold,x,20,1,5);r(gold,x+1,24,2,1);r(gold,x+3,21,1,3)}
   for(const [x,y] of [[9,6],[21,3],[29,10]]){r(gold,x-1,y,3,1);r(cream,x,y-1,1,3)}
  }
  if(id===6){
   // Rio's folded hat brim and bandanna.
   boots('#8f4525',gold)
   tile('#ad562a',11,2,17,10);r('#dd8941',13,3,5,5);r('#683019',12,7,15,2)
   tile('#ae602c',5,9,30,4);r(gold,7,10,26,1)
   for(const x of [5,31])tile('#ce7332',x,7,4,5)
   for(let i=0;i<5;i++)r('#cf2332',16+i,24+i,11-2*i,1)
   r(cream,20,25,2,1);r('#642c24',17,32,10,2);r(gold,21,32,3,2)
  }
  if(id===7){
   // Miso, the lounge cat.
   boots(ink,cream)
   for(let j=0;j<8;j++){
    r(ink,10,4+j,j+2,1);r(ink,29-j,4+j,j+2,1)
    if(j>2){r(pink,12,5+j,j-2,1);r(pink,31-j,5+j,j-2,1)}
   }
   tile('#30253f',10,10,21,13)
   for(const x of [17,25]){r(mint,x,15,4,3);r(ink,x+2,15,1,3)}
   r(cream,19,19,8,3);r(pink,22,19,2,2)
   for(const y of [19,21]){r(cream,9,y,8,1);r(cream,29,y,6,1)}
   r('#ce3043',18,24,9,3);r(gold,21,25,3,2)
   tile('#30253f',6,34,9,5);tile('#30253f',4,28+step,5,9-step);r(cream,5,29+step,3,3)
  }
  if(id===8){
   // Loop's cassette head has two tape reels and a level meter.
   boots(denim,mint)
   r(ink,21,3,2,6);tile('#fb6d44',20,1,4,4)
   tile('#299a98',8,7,25,17);r(mint,9,8,23,2)
   tile('#261f34',10,11,21,9)
   for(const x of [16,25]){
    r(cream,x,13,4,5);r(cream,x-1,14,6,3);r(ink,x+1,14,2,3)
   }
   r(gold,19,21,7,1);tile(ink,18,25,9,7)
   for(let j=0;j<4;j++)r(j===2?gold:mint,19+j*2,30-[1,3,4,2][j],1,[1,3,4,2][j])
  }
  if(id===9){
   boots(ink,pink)
   for(let j=0;j<6;j++){
    const x=9+j*3,y=[6,3,1,2,4,6][j]
    tile('#ce284e',x,y,5,13-y);r(pink,x+1,y+1,1,10-y)
   }
   r(ink,15,15,15,2)
   for(const x of [17,25]){tile('#a8244a',x,15,5,5);r(pink,x+1,16,2,1)}
   r(cream,18,25,8,1);r(cream,20,26,4,2)
   for(let i=0;i<5;i++)r('#adb6d9',18+i,27+i,1,2)
   r(pink,17,32,10,1)
  }
  if(id===10){
   g.clearRect(0,0,40,48)
   const sea='#13b6ac',orange='#ff9626'
   r('#100c2088',6,44,27,2)
   tile(orange,2,29,12,12)
   for(let j=0;j<4;j++)for(let k=0;k<4;k++)if((j+k)%2===0)r('#b65c18',3+j*2,30+k*2,2,2)
   for(const x of [13-step,20+step]){tile(sea,x,36,6,8);tile(orange,x,41,10,4)}
   tile(sea,11,10,18,29);r('#098580',12,24,3,13)
   for(const x of [15,23]){tile(cream,x,14,7,6);r(ink,x+3,15,2,3)}
   tile(orange,19,19,17,5);r('#ffc245',24,20,10,1)
   tile('#9d4f1d',11,3,17,10);r('#492023',12,8,15,3)
   tile('#7a3e1e',5,10,29,4);r('#cb803b',7,11,25,1)
   tile(sea,11+step,26,6,10)
  }
  if(id===11||id===12){
   const isBow=id===12
   const fabric=isBow?pink:cream
   for(let j=0;j<6;j++)r(fabric,13-j,30+j,15+j*2,1)
   r(ink,8,36,25,1)
   for(const x of [13-step,20+step]){tile(skin,x,37,6,6);tile(isBow?pink:'#b72934',x,41,9,4)}
   if(isBow){
    tile(pink,8,1,8,8);tile(pink,22,1,8,8);tile('#ed2676',15,4,8,5)
    r('#fff7ec',18,25,9,3);r(pink,21,25,3,9)
   }else{
    r('#ff7c1f',11,6,17,6);r('#ff7c1f',9,10,5,20)
    for(let j=0;j<6;j++)r('#ff7c1f',23+j,8+j,5,2)
    r(cream,17,24,9,1);r(cream,22,25,2,2)
   }
  }
  if(id===14){
   const blue='#b4cef6',shade='#718fc3',white='#eef6ff',brown='#392525'
   // Swept forelock, close-cut sides and a smiling mustache.
   tile(hair,16,4,11,6);tile(hair,11,6,12,6)
   r(hair,13,7,14,4);r(hair,12,10,6,4)
   r('#56444a',17,6,7,1);r('#56444a',14,8,4,1)
   r(hair,18,10,3,3);r(hair,17,12,3,1)
   r(skin,17,19,11,4);r(brown,19,20,7,1)
   r(brown,19,21,1,1);r(brown,26,21,1,1)
   r(white,21,21,4,1);r('#984f3e',21,22,4,1)
   r(blue,13,24,14,10);r(shade,21,26,1,8)
   for(let j=0;j<3;j++){
    r(white,16+j,24+j,3,1);r(white,24-j,24+j,3,1)
    r(white,22,28+j*2,1,1)
   }
   r(skin,20,24,4,1);r(skin,21,25,2,1)
   tile(blue,12+(device<2?step:0),25,6,8)
   r(white,13+(device<2?step:0),31,4,1)
   r('#483028',18,34,9,1);r(sun,21,34,2,1)
   for(const x of [13-step,20+step]){tile(brown,x,41,9,4);r('#986541',x+1,42,5,1)}
  }
  if(id===13){
   for(const [x,y] of [[20,27],[25,31],[16,29],[26,25]]){r(cream,x-1,y,3,1);r(sun,x,y-1,1,3)}
   for(let j=0;j<5;j++)r('#bc3945',14-j,33+j,13+2*j,1)
   r(sun,10,12,5,1);r(sun,12,11,1,3)
   boots('#a52339',cream)
  }
 }
 const lift=step>0?1:0
 if(device===0){
  r(ink,14,7,12,2);r(sun,15,7,10,1);r(ink,13,8,3,10);r(sun,13,9,1,7)
  tile('#644785',10,15,7,7);r(cream,11,16,4,4);r('#d24c49',12,17,2,2)
  r(cream,15,22,1,3);r(cream,16,25,2,1)
 }else if(device===1){
  tile('#fff',12,15,5,5);r('#fff',14,18,2,5);r('#8eeeff',13,16,2,1)
 }else if(device===3){
  tile('#70c7cf',21,23-lift,8,13);r('#152842',22,25-lift,6,8)
  r(sun,23,26-lift,4,4);r(ink,24,27-lift,2,2);r(cream,23,31-lift,3,1)
  r(look.character===10?'#13b6ac':look.character===2?shirt:skin,16,31-lift,7,3);r(look.character===10?'#13b6ac':look.character===2?shirt:skin,15,31,3,3)
 }else{
  const y=33-lift
  tile(ink,14,y-3,8,5);r(sun,15,y-3,6,1)
  if(device===2){
   tile('#a62f28',8,y,21,10);r('#ff8654',9,y+1,19,1)
   for(const x of [10,25])r(sun,x,y+2,2,2)
   r(ink,15,y+2,7,7);r(ink,14,y+3,9,5);r(sun,17,y+4,3,3)
   r(cream,23,y+3,1,4);r(cream,21,y+7,3,1)
  }else{
   tile('#336172',9,y,19,10)
   for(const x of [11,20]){tile(teal,x,y+2,6,6);r(ink,x+2,y+4,2,2)}
   r(sun,17,y+1,2,1)
  }
  r(look.character===10?'#13b6ac':look.character===2?shirt:skin,14,y-2,5,2)
 }
}
function drawVisitor(frame=0){
 const c=document.querySelector('#visitor')
 if(!c)return
 if(previous===0){
  c.style.left=position+'%'
  c.style.transform='translateX(-50%) scaleX('+(destination<position?-1:1)+')'
 }
 paintListener(c,listener,frame)
}
function editListener(){
 if(previous===2)return
 returnRoom=previous
 cancelAnimationFrame(walking)
 show(2)
}
function reuseLook(){
 if(!lastLook)return
 draft={...defaultLook}
 for(const k in defaultLook)if(Number.isInteger(lastLook[k])&&wardrobe[k][lastLook[k]])draft[k]=lastLook[k]
 if(Number.isInteger(lastLook.character)&&cast[lastLook.character]?.[1])draft.character=lastLook.character
 updatePreview()
}
function fitting(){
 draft={...listener}
 customLook={...draft}
 if(activeCast()>0){
  customLook={style:0,skin:2,hair:0,eyes:0,shirt:0,cut:0}
  try{
   const stored=JSON.parse(localStorage.getItem('customLook'))
   if(Object.keys(customLook).every(k=>Number.isInteger(stored?.[k])&&wardrobe[k][stored[k]]))customLook=stored
  }catch{}
 }
 return `<article class="fitting"><div class="booth"><div class="mirror"><small>Side B　 /　 Visitor pass</small>
 <canvas id="portrait" width="40" height="48" aria-label="Your pixel listener"></canvas>
 </div>
 <div class="cast" role="group" aria-label="Choose a starting look">
 ${cast.map(([name],i)=>`<button onclick="chooseCast(${i})"><canvas id="cast${i}" width="40" height="48" aria-hidden="true"></canvas>${name}</button>`).join('')}
 </div></div>
 <section><h1>Build your character</h1><p id="castName" aria-live="polite"></p>
 ${!listenerConfirmed&&lastPair.length===2?`<div class="repeat-options"><button onclick="reuseLook()">Use last character</button><label><input id="repeatSongs" type="checkbox" ${allowRepeats?'checked':''}> Allow last visit’s songs</label></div>`:''}
 <div id="customFields">
 <button type="button" class="shuffle" onclick="shuffleLook()"><span aria-hidden="true">↻</span> Shuffle Look</button>
 ${['style','hair','skin','eyes','cut','shirt','device'].map(k=>`${k==='device'?'</div>':''}<div class="field" id="row-${k}"><label>${labels[k]}</label>
 ${k==='device'?'<p class="notice">Your device choice changes the audio quality in the museum. Play the sample and switch devices to compare.</p>':''}<div id="options-${k}">${colors[k]?wardrobe[k].map((hex,i)=>`<button aria-label="${labels[k]} · ${colors[k][i]}" title="${colors[k][i]}" style="--color:${hex}" onclick="selectLook('${k}',${i})"></button>`).join(''):`<button aria-label="Previous ${k}" onclick="cycle('${k}',-1)">◀</button><output id="value-${k}"></output><button aria-label="Next ${k}" onclick="cycle('${k}',1)">▶</button>`}</div></div>`).join('')}
 <div class="audition"><span id="soundNote" aria-live="polite"></span><button id="audition" data-name="sample" onclick="play(3,this)">▷ Play sample</button></div>
 <div class="confirm"><button onclick="turn()">Turn around</button><button class="action" onclick="enterMuseum()">${returnRoom?'Save & return':'Enter museum'} ▶</button></div>
 </section></article>`
}
function updatePreview(){
 const selected=Math.max(0,activeCast())
 get('customFields').hidden=!!selected
 get('castName').textContent=selected?cast[selected][0]+' — '+(cast[selected][2]||'Dressed and ready. Pick a listening device.'):'Choose a character or create your own look.'
 if(!selected)customLook={...draft}
 cast.forEach(([,look],i)=>{
  const icon=get('cast'+i)
  paintListener(icon,{...(look||customLook),device:draft.device})
  icon.parentElement.setAttribute('aria-pressed',i===selected)
 })
 paintListener(get('portrait'),draft)
 get('soundNote').textContent=soundNotes[draft.device]
 for(const k of Object.keys(wardrobe)){
  if(colors[k])Array.from(get('options-'+k).children).forEach((b,i)=>b.setAttribute('aria-pressed',i===draft[k]))
  else get('value-'+k).textContent=wardrobe[k][draft[k]]
 }
 get('row-hair').hidden=draft.style===6
 get('portrait').setAttribute('aria-label',selected?cast[selected][0]+' · '+wardrobe.device[draft.device]:Object.keys(draft).map(k=>(colors[k]||wardrobe[k])[draft[k]]).join(', '))
}
function turn(){get('portrait').classList.toggle('left')}
function selectLook(k,i){draft[k]=i;updatePreview()
 if(k==='device'&&control===get('audition'))switchMix(i)}
function cycle(k,n){const len=wardrobe[k].length;selectLook(k,(draft[k]+n+len)%len)}
function shuffleLook(){
 for(const k in draft)if(k!=='device')draft[k]=Math.floor(Math.random()*wardrobe[k].length)
 updatePreview()
}
function enterMuseum(){
 if(previous!==2||!draft)return
 if(!listenerConfirmed&&lastPair.length===2){
  allowRepeats=!!get('repeatSongs')?.checked
  if(completed()===9)match=rank()
  remember()
 }
 listenerConfirmed=true
 listener={...draft}
 try{localStorage.setItem('customLook',JSON.stringify(customLook));localStorage.setItem('listener1',JSON.stringify(listener))}catch{}
 show(returnRoom)
}
