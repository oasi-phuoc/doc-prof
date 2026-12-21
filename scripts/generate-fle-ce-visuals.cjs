// CHROMIUM_PATH=/usr/bin/chromium node scripts/generate-fle-ce-visuals.cjs
// Recenser les supports stables des dossiers et des situations hors banques de 25 lectures.
const fs = require('node:fs')
const {root,load} = require('./gattegno-loader.cjs')
const {generate} = require('./generate-fle-a1-visuals.cjs')
const get = file => load(root+'/src/fle/'+file)
const {courses} = load(root+'/src/grammaire/theory/fle/course')
const {unitTitles} = get('dossier/parcours')
const {dossierPool} = get('comprehension/dossier')
const {readingBank} = get('lectures/bank')
const {sceneCount} = get('scenarios/scenes')
const {readingPictures,readingKey,readingOptions} = get('lectures/reperes')

const time = /^(?:(?:à|celui de) )?(\d{1,2}) h(?: (\d{2}))?$/
const date = /^(?:(?:le |en )?(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)|le \d+|ce (?:matin|soir)|demain|cet après-midi|hier|avant-hier)/
const duration = {'une heure':'60 min','deux heures':'120 min','deux minutes':'2 min','cinq minutes':'5 min','dix minutes':'10 min'}
const city = /^(à |de )?(tunis|sion|neuchâtel|berne|genève|paris|zurich|martigny|lausanne|fribourg)$/
const upper = word=>word[0].toUpperCase()+word.slice(1)
const slug = text=>text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/œ/g,'oe')
  .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')

// Ne jamais utiliser la bonne réponse pour choisir l’aspect d’une carte.
// Les trois propositions doivent tenir en petit sur la fiche imprimée.
function group(prompt,values) {
  const all = re => values.every(v=>re.test(v))
  if (all(time)) return ['heure',v=>{
    const [,hour,minute]=v.match(time)
    return hour.padStart(2,'0')+':'+(minute??'00')
  }]
  if (values.every(v=>duration[v])) return ['duree',v=>duration[v]]
  if (all(/^\d+ minutes$/)) return ['duree',v=>v.replace('minutes','min')]
  if (all(/^\d+( \d+)? francs$/)) return ['prix',v=>v.replace('francs','CHF')]
  if (all(/^\d+ ans$/)) return ['annees',v=>v]
  if (all(/^\d+$/)) return ['nombre',v=>v]
  if (all(city)) return ['ville',v=>upper(v.replace(/^(à |de )/,''))]
  if (all(/^(le serrurier, à |après le départ de la plombière, vers |il travaille jusqu’à |dans le même dossier avant vendredi à )\d+ h$/))
    return ['heure',v=>v.match(/\d+/)[0].padStart(2,'0')+':00']
  if (all(/^de \d+ h à (18 h|midi)$/)) return ['heure',v=>v.replace(/^de /,'').replace(' h à ',' – ').replace('midi','12 h')]
  if (all(/^\d+ grammes$/)) return ['poids',v=>v.replace('grammes','g')]
  if (all(/^(dix|douze|quatorze)$/)) return ['nombre',v=>({dix:'10',douze:'12',quatorze:'14'})[v]]
  if (all(/^le bâtiment [abc]$/)) return ['ville',v=>'Bâtiment '+v.at(-1).toUpperCase()]
  if (values.some(v=>v.length>32)) return
  if (all(/^(le petit déjeuner|le repas de midi|le repas du soir)$/)) return ['mot',upper]
  if (prompt==='Pourquoi le cinéma ne convient-il pas à cet ami ?'||prompt==='Quel défaut est déjà noté ?') return ['bulle',upper]
  if (all(/^route du lac \d+,/)) return ['ville',v=>upper(v).replace('lac','Lac').replace('fribourg','Fribourg')]
  if (prompt==='Avec qui faut-il rentrer ?') return ['badge',upper]
  if (all(date)) return ['date',upper]
  if (all(/^[\p{L}-]+$/u) && /^(Qui |Quel prénom|Comment .*appelle|Quel est le prénom|Quel nom)/.test(prompt))
    return ['badge',upper]
  if (/^Où |^À quel endroit/.test(prompt)) return ['ville',upper]
  if (prompt==='Quel objet est mentionné ?' || all(/^[a-z]?\d+$/) || all(/^(au (bureau|numéro|guichet)|la page|devant la salle) \d+$/))
    return ['mot',upper]
  if (/langue|saluer/.test(prompt)) return ['bulle',upper]
  if (all(/^\p{L}+$/u) && /mot|adjectif/.test(prompt)) return ['mot',v=>v]
}

async function main() {
  const jobs=new Map(), groups={}
  const folder='/lib/images/grammaire/fle/lectures/'
  for(const lesson of courses.filter(c=>['A1','A2'].includes(c.level))) {
    for(const [i,[unit]] of (unitTitles('fle-'+lesson.id)??[]).entries()) {
      const count=readingBank(unit)?0:sceneCount
      for(let n=-1;n<count;n++) for(const advanced of [false,true]) {
        const options={part:'CE',advanced,scenario:n<0?undefined:n}
        const pool=dossierPool(lesson,{unit,index:i,part:'CE',options})
        for(const row of pool.questions) {
          const q=readingOptions(row)
          if(q.choices.length!==3 || q.images===q.choices || readingPictures(q)) continue
          const values=q.choices.map(c=>readingKey(c.text))
          const format=group(q.prompt,values)
          if(!format) continue
          const [kind,label]=format
          const labels=values.map(label)
          if(new Set(labels).size!==3)continue
          const index=groups[kind]??=new Map()
          values.forEach((v,k)=>{
            const text=labels[k], file=kind+'-'+slug(text)+'.webp'
            const existing=folder+'a1/'+file
            const url=fs.existsSync(root+'/public'+existing)?existing:folder+'ce/'+file
            if(index.has(v) && index.get(v)!==url) throw Error('Plusieurs usages pour '+v+' '+url+' '+index.get(v))
            if(jobs.has(url) && jobs.get(url).text!==text) throw Error('Deux textes pour '+file)
            if(url!==existing) jobs.set(url,{kind,text})
            index.set(v,url)
          })
        }
      }
    }
  }
  await generate(jobs)
  fs.writeFileSync(root+'/src/fle/lectures/reperes.json',JSON.stringify(Object.fromEntries(Object.entries(groups).sort().map(([kind,entries])=>[kind,Object.fromEntries([...entries].sort())])),null,2)+'\n')
}
main().catch(err=>{console.error(err);process.exitCode=1})
