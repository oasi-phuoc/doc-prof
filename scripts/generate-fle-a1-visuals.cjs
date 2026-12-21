// CHROMIUM_PATH=/usr/bin/chromium node scripts/generate-fle-a1-visuals.cjs
// Seuls les supports de lecture sont produits ici. Les illustrations restent intactes.
const fs = require('node:fs')
const path = require('node:path')
const {chromium} = require('playwright')
const {root,load} = require('./gattegno-loader.cjs')
const {a1Visuals} = load(root+'/src/fle/lectures/a1/choices')
const {illustratedReadings} = load(root+'/src/fle/lectures/a1/index')

function supports() {
  const jobs = new Map()
  for(const bank of Object.values(illustratedReadings)) for(const row of bank) {
    for(const [prompt,,...choices] of row.slice(3)) {
      const {kind,labels,images}=a1Visuals(prompt,choices)
      if(!kind) continue
      images.forEach((file,i)=>{
        const text=labels[i]
        // Une réponse en début de phrase peut aussi apparaître en minuscules.
        if(jobs.get(file)?.text.toLowerCase()===text.toLowerCase()) return
        if(jobs.has(file) && jobs.get(file).text!==text) throw Error('Deux textes pour '+file)
        jobs.set(file,{kind,text})
      })
    }
  }
  return jobs
}

// Un canevas indépendant par réponse, sans connaissance de la clé du corrigé.
function render({kind,text}) {
  const canvas=document.createElement('canvas')
  canvas.width=600
  canvas.height=360
  const ctx=canvas.getContext('2d')
  ctx.scale(3,3)
  const navy='#193454', teal='#146c74', red='#b7363c', paper='#fffdf7'
  ctx.lineJoin='round'
  ctx.lineCap='round'
  function draw(fill,stroke,width=2.5) {
    ctx.fillStyle=fill
    ctx.fill()
    if(stroke) {
      ctx.lineWidth=width
      ctx.strokeStyle=stroke
      ctx.stroke()
    }
  }
  function box(x,y,w,h,r,...colors) {
    ctx.beginPath()
    ctx.roundRect(x,y,w,h,r)
    draw(...colors)
  }
  function label(value,y,width,height,maxSize=36,ink=navy) {
    // Renvoyer un mot entier à la ligne et garder les accents dans la zone utile.
    for(let size=maxSize;size>=12;size--) {
      ctx.font='bold '+size+'px Andika'
      const measure=s=>ctx.measureText(s).width
      const lines=[]
      for(const word of value.split(' ')) {
        const last=lines.length-1
        if(!lines.length || measure(lines[last]+' '+word)>width) lines.push(word)
        else lines[last]+=' '+word
      }
      const step=size*1.16
      if(lines.length*step>height || lines.some(s=>measure(s)>width)) continue
      ctx.textAlign='center'
      ctx.fillStyle=ink
      lines.forEach((line,i)=>ctx.fillText(line,100,y+size*.34+(i-(lines.length-1)/2)*step))
      return size
    }
    throw Error('Texte trop long pour le support '+value)
  }
  let fontSize
  if(kind==='direction') {
    ctx.translate(100,60)
    ctx.beginPath()
    ctx.arc(0,0,55,0,2*Math.PI)
    draw('#155c96',navy)
    const angle={'À gauche':-1,'À droite':1,'En face':0}[text]
    ctx.rotate(angle*Math.PI/2)
    ctx.beginPath()
    for(const [x,y] of [[0,-40],[34,-6],[21,7],[10,-5],[10,35],[-10,35],[-10,-5],[-21,7],[-34,-6]]) ctx.lineTo(x,y)
    draw('#fff')
  } else if(kind==='etage') {
    const level={'Au rez-de-chaussée':0,'Au premier étage':1,'Au troisième étage':3}[text]
    box(48,11,104,102,2,paper,navy)
    box(42,5,116,9,2,navy)
    for(let i=0;i<4;i++) {
      const y=90-24*i
      if(i===level) box(46,y-1,108,24,1,teal)
      for(const x of [61,92,123]) {
        const door=i===0 && x===92
        box(x,y+3,16,door?19:14,1,i===level?'#ffdf84':'#cbdce3',navy,1.5)
      }
      if(i===level) {
        ctx.beginPath()
        ctx.moveTo(14,y)
        ctx.lineTo(38,y+11)
        ctx.lineTo(14,y+22)
        draw(teal)
      }
    }
    box(38,112,124,4,1,navy)
  } else if(kind==='heure' || kind==='duree') {
    const clock={'À midi':'12:00','À minuit':'00:00','À neuf heures':'09:00'}
    const timer={'Dix minutes':'10 min','Une heure':'60 min','Cinquante minutes':'50 min'}
    const digital=kind==='heure'
    if(!digital) box(80,7,40,15,4,teal,navy)
    box(6,17,188,86,16,navy)
    box(13,24,174,72,10,'#e2f4e9')
    fontSize=label((digital?clock[text]:timer[text]) ?? text,59,164,68,52)
  } else if(kind==='poids') {
    box(38,7,124,11,5,teal,navy)
    box(78,18,44,12,3,navy)
    box(20,28,160,80,12,teal,navy)
    box(29,37,142,62,8,paper,navy)
    fontSize=label(text,67,132,52,34)
  } else if(kind==='prix') {
    box(7,21,186,78,12,'#ffedba',navy,3)
    box(16,31,168,58,7,paper,teal,1.5)
    fontSize=label(text,60,159,54,40)
  } else if(kind==='ville') {
    box(95,80,10,37,1,'#677686',navy)
    box(4,15,192,76,5,'white',red,5)
    fontSize=label(text,52,177,67)
  } else if(kind==='mois' || kind==='date' || kind==='annees') {
    const years={'Un an':'1 an','Deux ans':'2 ans','Sept ans':'7 ans','Huit ans':'8 ans','Neuf ans':'9 ans','Dix ans':'10 ans'}
    box(5,14,190,100,9,paper,navy)
    box(5,14,190,20,[8,8,0,0],red,navy)
    for(const x of [32,160]) box(x,4,8,19,4,navy)
    fontSize=label(kind==='annees'?(years[text]??text):text,72,177,73,42)
  } else if(kind==='badge') {
    box(4,21,192,88,9,'#edf7fb',teal,3)
    box(72,16,56,14,5,teal)
    box(90,3,20,21,4,'#f5c772',navy,2)
    fontSize=label(text,67,182,73,42)
  } else if(kind==='bulle') {
    ctx.beginPath()
    ctx.moveTo(17,4)
    ctx.arcTo(196,4,196,18,13)
    ctx.arcTo(196,97,182,97,13)
    ctx.lineTo(70,97)
    ctx.lineTo(44,116)
    ctx.lineTo(48,97)
    ctx.arcTo(4,97,4,84,13)
    ctx.arcTo(4,4,17,4,13)
    ctx.closePath()
    draw('#edf9f1','#28745b',3)
    fontSize=label(text,50,180,86,35)
  } else if(['lettre','nombre','adresse','mot'].includes(kind)) {
    const x=kind==='lettre'?45:5
    box(x,13,200-2*x,98,12,'#a7bbce',navy,3)
    box(x,8,200-2*x,95,12,paper,navy,3)
    fontSize=label(text,53,186-2*x,80,kind==='mot'?41:60)
  } else throw Error(kind)
  return {webp:canvas.toDataURL('image/webp',.95).split(',')[1],fontSize}
}

async function generate(jobs) {
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH})
  try {
    const page=await browser.newPage()
    const font=fs.readFileSync(root+'/public/fonts/worksheet/andika-latin-bold.ttf').toString('base64')
    await page.evaluate(async data=>{
      const face=new FontFace('Andika','url(data:font/ttf;base64,'+data+')',{weight:'bold'})
      document.fonts.add(await face.load())
    },font)
    let minSize=Infinity
    for(const [url,data] of jobs) {
      const {webp,fontSize}=await page.evaluate(render,data)
      if(fontSize) minSize=Math.min(minSize,fontSize)
      const bytes=Buffer.from(webp,'base64')
      if(bytes.toString('ascii',8,12)!=='WEBP') throw Error(url)
      const dest=path.join(root,'public',url)
      fs.mkdirSync(path.dirname(dest),{recursive:true})
      fs.writeFileSync(dest,bytes)
    }
    console.log(jobs.size+' supports WebP, taille minimale '+minSize+' px sur 200 px de large')
  } finally {await browser.close()}
}
module.exports={generate}
if(require.main===module) generate(supports()).catch(err=>{console.error(err);process.exitCode=1})
