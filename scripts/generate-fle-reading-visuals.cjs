// Refaire les images des QCM après ajout de nouveaux montants, durées ou horaires.
// CHROMIUM_PATH=/usr/bin/chromium node scripts/generate-fle-reading-visuals.cjs
const fs = require('node:fs')
const { chromium } = require('playwright')
const { root, load } = require('./gattegno-loader.cjs')
const { lectures } = load(root+'/src/fle/lectures/bank')
const folder = root+'/public/lib/images/grammaire/fle/lectures'
const colors = {
  blanc:'#fff',gris:'#858892',noir:'#18191c',rouge:'#db3038',bleu:'#1760c5',jaune:'#fed122',
  vert:'#198245',orange:'#ff8611',rose:'#f985b8',violet:'#833eb6',brun:'#8e502d',
}
function illustration(text) {
  const root = text === 'gris' ? text : text.replace(/s$/,'').replace(/^blanche$/,'blanc')
  const color = Object.hasOwn(colors,root) ? root : root.replace(/e$/,'').replace(/violett$/,'violet')
  if (Object.hasOwn(colors,color)) return {kind:'couleur',name:color,ink:colors[color]}
  const time = /^(\d+) h(?: (\d+))?$/.exec(text)
  if (time) {
    const hour = Number(time[1])%12 || 12, minute = Number(time[2] ?? 0)
    return {kind:'horloge',name:hour+'h'+String(minute).padStart(2,'0'),hour,minute}
  }
  const name = text.toLowerCase().replaceAll(' ','-').replace(',','-').replace('%','pourcent')
  if (/^\d+([,.]\d+)? CHF$/.test(text)) return {kind:'prix',name,text}
  if (/^(?:[1-9]|[12]\d|3[01]) (?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)$/.test(text))
    return {kind:'calendrier',name:name.normalize('NFD').replace(/\p{M}/gu,''),text}
  if (/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|\d+ (jour|semaine|mois|an|nuit)s?)$/.test(text))
    return {kind:'calendrier',name,text}
  if (/^\d+ minutes?$/.test(text)) return {kind:'duree',name,text:text.replace(/minutes?$/,'min')}
  if (/^\d+ go$/.test(text)) return {kind:'donnees',name,text:text.replace(/go$/,'Go')}
  if (/^\d+ kg$/.test(text)) return {kind:'poids',name,text}
  if (/^\d+ (cm|litres?|km|m|watts?|places?|%)$/.test(text)) return {kind:'mesure',name,text}
  if (/^[1-9]$/.test(text)) return {kind:'quantite',name,count:Number(text)}
}

// Chaque support est dessiné à sa taille finale sur son propre canevas transparent.
function render({kind,ink,text,count,hour,minute}) {
  const canvas=document.createElement('canvas')
  canvas.width=600
  canvas.height=360
  const ctx=canvas.getContext('2d')
  ctx.scale(3,3)
  const blue='#193454', steel='#354c60', teal='#157080', red='#c9393c'
  ctx.lineCap='round'
  ctx.lineJoin='round'
  function paint(fill,stroke,width) {
    if (fill) {ctx.fillStyle=fill; ctx.fill()}
    if (stroke) {ctx.lineWidth=width; ctx.strokeStyle=stroke; ctx.stroke()}
  }
  function rect(x,y,w,h,r,...styles) {
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);paint(...styles)
  }
  function circle(x,y,r,...styles) {
    ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);paint(...styles)
  }
  function shape(points,...styles) {
    ctx.beginPath()
    for (const [x,y] of points) ctx.lineTo(x,y)
    if (styles[0]) ctx.closePath()
    paint(...styles)
  }
  function label(str,x,y,size,maxWidth,color=blue) {
    ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='bold '+size+'px Andika'
    const fit=Math.min(size,size*maxWidth/ctx.measureText(str).width)
    ctx.font='bold '+fit+'px Andika'
    ctx.fillText(str,x,y)
  }
  function gradient(top,bottom) {
    const g=ctx.createLinearGradient(0,8,0,112)
    g.addColorStop(0,top);g.addColorStop(1,bottom)
    return g
  }
  if (kind==='couleur') {
    circle(100,61,51,'#cbd4da')
    circle(100,58,50,ink,steel,2.5)
    ctx.beginPath();ctx.arc(100,58,43,3.65,4.6);paint(null,'#ffffff85',5)
  } else if (kind==='horloge') {
    circle(100,60,58,gradient('#466689',blue))
    circle(100,60,52,'#fff',steel,1.5)
    for(let i=1;i<=12;i++) {
      const angle=i*Math.PI/6
      label(String(i),100+41*Math.sin(angle),59-41*Math.cos(angle),15,19)
    }
    ctx.translate(100,60)
    function hand(angle,length,width,color) {
      ctx.save();ctx.rotate(angle*Math.PI/180)
      shape([[0,4],[0,-length]],null,color,width)
      ctx.restore()
    }
    hand(hour*30+minute/2,24,6,blue)
    hand(minute*6,35,3.5,red)
    circle(0,0,4.5,blue)
  } else if(kind==='quantite') {
    const cols=count<=3?count:count===4?2:3
    const rows=Math.ceil(count/cols)
    for(let i=0;i<count;i++) {
      const row=Math.floor(i/cols),n=Math.min(cols,count-row*cols)
      const x=100+(i%cols-(n-1)/2)*40,y=60+(row-(rows-1)/2)*38
      circle(x,y,16,gradient('#5087c6','#214f89'),blue,1.5)
      circle(x-5,y-6,3,'#ffffff99')
    }
  } else if(kind==='prix') {
    const tag=[[10,60],[38,21],[193,21],[193,99],[38,99]]
    shape(tag.map(([x,y])=>[x,y+4]),'#c88b2c')
    shape(tag,gradient('#fff7d1','#ffdd84'),'#8f5811',2.5)
    circle(29,60,6,'white','#865414',2)
    label(text,113,58,32,139,'#402a18')
  } else if(kind==='calendrier') {
    rect(11,17,178,97,10,'#bad0dd',steel,2)
    rect(11,12,178,97,10,'white',steel,2)
    rect(11,12,178,29,[10,10,0,0],red,steel,2)
    for(const x of [40,160]) {
      circle(x,26,6,'white')
      rect(x-3,3,6,23,3,steel)
    }
    label(text,100,73,31,160)
  } else if(kind==='donnees') {
    rect(21,6,158,108,15,blue)
    rect(26,11,148,98,11,gradient('#f8fcff','#d9eef5'))
    rect(81,10,38,6,3,blue)
    // Les flèches indiquent les données mobiles, indépendamment du forfait.
    shape([[85,27],[85,54]],null,teal,5)
    shape([[75,37],[85,27],[95,37]],null,teal,5)
    shape([[115,27],[115,54]],null,blue,5)
    shape([[105,44],[115,54],[125,44]],null,blue,5)
    label(text,100,80,33,135)
  } else if(kind==='poids') {
    rect(72,7,56,38,17,null,steel,10)
    shape([[36,33],[164,33],[183,109],[17,109]],gradient('#577490','#1c344b'),blue,2)
    label(text,100,70,33,130,'white')
  } else if(kind==='duree') {
    rect(85,3,30,11,4,steel)
    rect(93,10,14,12,2,steel)
    rect(21,18,158,96,20,teal,blue,2)
    rect(28,25,144,82,15,'white')
    for(let i=0;i<=8;i++) rect(40+i*14,32,6,8,2,i<Number.parseInt(text)/5?red:'#cad7e3')
    label(text,100,70,33,134)
  } else if(kind==='mesure' && text.endsWith('%')) {
    rect(8,12,184,96,10,'#f6fbff',blue,2)
    for(let i=0;i<4;i++) rect(19+41*i,23,37,32,3,i<Number.parseInt(text)/25?teal:'#dae2ea')
    label(text,100,78,30,148)
  } else if(kind==='mesure') {
    rect(6,18,188,85,8,gradient('#eaf9fd','#bde4f4'),teal,2)
    for(let i=0;i<=16;i++) rect(19+i*10,18,2,i%4===0?18:10,1,teal)
    label(text,100,67,32,165)
  } else throw Error(kind)
  return canvas.toDataURL('image/webp',.95).split(',')[1]
}

async function main() {
  const manifest={}, jobs=new Map()
  const values = new Set(Object.values(lectures).flatMap(bank=>bank.flatMap(row=>row.slice(3).flatMap(q=>q.slice(2)))))
  for(const value of [...values].sort()) {
    const key=value.toLowerCase().replace(/\.$/,'').replace(/^(dès|à|dans|au|à la|au bout de) /,'')
    const data=illustration(key.replace(/ chf$/,' CHF'))
    if (!data) continue
    const file=data.kind+'-'+data.name+'.webp'
    manifest[key]=file
    jobs.set(file,data)
  }
  fs.mkdirSync(folder,{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH})
  try {
    const page=await browser.newPage()
    const font=fs.readFileSync(root+'/public/fonts/worksheet/andika-latin-bold.ttf').toString('base64')
    await page.evaluate(async data=>{
      const face=new FontFace('Andika','url(data:font/ttf;base64,'+data+')',{weight:'bold'})
      document.fonts.add(await face.load())
    },font)
    for(const [file,data] of jobs) {
      const bytes=Buffer.from(await page.evaluate(render,data),'base64')
      if(bytes.toString('ascii',8,12)!=='WEBP') throw Error(file)
      fs.writeFileSync(folder+'/'+file,bytes)
    }
  } finally {await browser.close()}
  fs.writeFileSync(root+'/src/fle/lectures/visuels.json',JSON.stringify(manifest,null,2)+'\n')
  console.log(jobs.size+' images WebP pour '+Object.keys(manifest).length+' réponses')
}
main().catch(err=>{console.error(err);process.exitCode=1})
