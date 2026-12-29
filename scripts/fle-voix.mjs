// Inventaire hors ligne. Le répertoire d'import contient les MP3 locaux, nommés
// d'après le SHA-256 du texte (20 premiers caractères), sans écraser de piste.
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { constants, copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { inventory } from './elevenlabs-vocabulaire.mjs'
import loader from './gattegno-loader.cjs'

const { root,load }=loader
const { values:args }=parseArgs({options:{
  kind:{type:'string'},list:{type:'boolean'},import:{type:'string'},
}})
const file=join(root,'src/fle/voix-provisoires.json')
const manifest=JSON.parse(readFileSync(file,'utf8'))
const sha256=bytes=>createHash('sha256').update(bytes).digest('hex')
const genres={
  Dialogue:'Dialogue',Annonce:'Annonce',Publicité:'Publicité',Chronique:'Émission de radio',
  Consigne:'Consignes',Conseil:'Consignes',Message:'Message vocal',
}
const kinds=['mot','titre','co','mission']
if(args.kind && !kinds.includes(args.kind))throw Error('Type inconnu · '+args.kind)

function candidates(kind){
  if(kind==='mot') return inventory().map(({word,text,uses,missing})=>({
    id:word,text,label:word,units:uses.map(u=>u.split('/')[1]),missing,
  }))
  if(kind==='titre'){
    const {additionalTitles}=load(root+'/src/fle/vocabulaire/groupe')
    const {annonce,annoncesVocabulaire}=load(root+'/src/fle/vocabulaire/annonces')
    return Array.from(additionalTitles,([unit,text])=>{
      const header=annoncesVocabulaire.get(unit)
      const src=annonce(text,header?.text===text ? header.src : undefined)
      return {id:text,text,label:text,units:[unit],missing:!src || !existsSync(root+'/public'+src)}
    })
  }
  if(kind==='co'){
    const {scripts,scriptId}=load(root+'/src/fle/co/banque')
    return Object.entries(scripts).flatMap(([unit,bank])=>bank.map((s,i)=>({
      id:scriptId(unit,i),text:s.texte,label:s.titre,units:[unit],genre:genres[s.type]??'Présentation et récit',
      missing:!s.src || !existsSync(root+'/public'+s.src),dialogue:s.type==='Dialogue',
      qcm:s.questions.every(row=>row.length>=4),
    })))
  }
  const {scenarios}=load(root+'/src/fle/fide/parcours')
  const {withoutArt,titles,ready}=load(root+'/src/fle/fide/catalogue')
  const units=new Map(Object.entries(ready).flatMap(([unit,ids])=>ids.map(id=>[id,unit])))
  const tracks=new Map(manifest.clips.filter(c=>c.kind==='mission').map(c=>[c.id,c.src]))
  return Object.entries(scenarios).map(([id,s])=>({
    id,text:s.listening.script,label:titles[id],units:[units.get(id)??s.theme],genre:'Dialogue',
    missing:!tracks.has(id) || !existsSync(root+'/public'+tracks.get(id)),
    dialogue:true,illustrated:!withoutArt.has(id),
  }))
}

let count=0
function add(kind,item,name){
  const source=join(args.import,name)
  if(!existsSync(source))return
  if(kind==='mission' && !item.illustrated)throw Error('Mission sans illustrations · '+item.id)
  const {format:{tags,duration}}=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries',
    'format=duration:format_tags','-of','json',source],{encoding:'utf8'}))
  const local=(tags.provider==='Kokoro' && tags.voice==='ff_siwis' && tags.model==='kokoro-v1.0')
    || (tags.provider==='Piper' && tags.voice==='siwis' && tags.model==='fr_FR-siwis-medium')
  const pair=tags.provider==='Kokoro et Piper' && tags.model==='kokoro-v1.0 et fr_FR-siwis-medium'
    && tags.voice==='ff_siwis et siwis'
  const mixed=tags.provider==='Piper' && tags.model==='fr_FR-siwis-medium et fr_FR-tom-medium'
    && tags.voice==='siwis et tom'
  const male=kind==='co' && tags.provider==='Piper' && tags.model==='fr_FR-tom-medium' && tags.voice==='tom'
  const speakers=kind==='mission' ? new Set(item.text.split('\n').filter(line=>line.includes(' — ')).map(line=>line.split(' — ')[0])).size : 2
  const cast=(speakers===3 || speakers===4) && tags.provider==='Kokoro et Piper'
    && tags.model==='kokoro-v1.0 et fr_FR-siwis-medium et fr_FR-tom-medium'+(speakers===4?' et fr_FR-upmc-medium':'')
    && tags.voice==='ff_siwis et siwis et tom'+(speakers===4?' et upmc-0':'')
    && (speakers!==4 || tags.comment?.includes('CC BY-SA 4.0'))
  const dialogue=speakers===2 ? pair || mixed : cast
  if(!(item.dialogue ? dialogue : local || male) || !(+duration>0.5) || tags.title!==item.label || tags.status!=='À remplacer'
    || tags.speed!=='0.7' || tags.replacement!=='ElevenLabs V4'){
    throw Error('Durée ou métadonnées invalides · '+source)
  }
  const {id,label,units,genre}=item
  const src='/lib/audio/fle/provisoires/'+name
  const target=join(root,'public',src)
  const digest=sha256(readFileSync(source))
  if(existsSync(target)){
    if(digest!==sha256(readFileSync(target)))throw Error('Piste occupée · '+src)
  }else{
    mkdirSync(join(root,'public/lib/audio/fle/provisoires'),{recursive:true})
    copyFileSync(source,target,constants.COPYFILE_EXCL)
  }
  // Les QR imprimés et les index des feuilles sauvegardées sont permanents.
  const code=kind==='co' ? 1+Math.max(999,...manifest.clips.map(c=>c.code??0)) : undefined
  manifest.clips.push({kind,id,label,units,src,genre,code,status:tags.status,provider:tags.provider,
    model:tags.model,voice:tags.voice,speed:Number(tags.speed),sha256:digest})
  count++
}

const output=[]
for(const kind of args.kind?[args.kind]:kinds){
  const all=candidates(kind)
  const missing=all.filter(item=>item.missing)
  const temporary=manifest.clips.filter(clip=>clip.kind===kind)
  for(const item of missing){
    const name=sha256(item.text).slice(0,20)+'.mp3'
    if(args.list) output.push({kind,...item,name})
    if(args.import && !temporary.some(c=>c.id===item.id))add(kind,item,name)
  }
  if(!args.list)console.log(kind,{total:all.length,missing:missing.length,temporary:temporary.length,
    ...(['mission','co'].includes(kind) && {dialogues:missing.filter(item=>item.dialogue).length,
      solo:missing.filter(item=>!item.dialogue).length})})
}
if(args.list)console.log(JSON.stringify(output,null,2))
if(count){
  writeFileSync(file+'.tmp','{\n  "replacement": '+JSON.stringify(manifest.replacement)+',\n  "clips": [\n'+
    manifest.clips.map(c=>'    '+JSON.stringify(c)).join(',\n')+'\n  ]\n}\n')
  renameSync(file+'.tmp',file)
  console.log(count+' pistes ajoutées · à remplacer par ElevenLabs')
}
