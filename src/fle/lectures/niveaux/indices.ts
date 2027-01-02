import { createRng, shuffle } from '@/math/rng'
import type { Question } from '../../comprehension/questions'
import type { Reading } from '../../documents'
import reperes from './reperes.json'
import sens from './sens.json'

export type Item = [string,string,string,string]
const words=(text:string)=>text.toLowerCase().match(/[\p{L}\d]+/gu) ?? []
const norm=(text:string)=>' '+words(text).join(' ')+' '
const bare=(text:string)=>norm(text.replace(/^(?:[lL][’']|(?:la|le|les|un|une|des) )/i,''))
const terms=reperes.map(([label,...values])=>({label,entries:values.map(word=>({word,key:bare(word)}))}))
const expressions=sens.map(([name,...values])=>({name,key:norm(name),values}))
const skip=/^(?:porte|livre|montre|marche|téléphone|carte|salle|boîte|table|cours|français|bureau|dîner|déjeuner|souper|ferme|pièce|sport|photo|classe|langue|ligne|été|plan|gare|suisse|ski|café|place|annonce|école|danse|course|cuisine|dessin|lit|radio|peinture|fête|couleur|vélo|chocolat|verre|dos|nez|bras|sac|travail|feuille|chaise|poste|train|plombier|secrétaire|médecin|musique|mère|père|sœur|frère|tante|oncle|cousin|cousine|gâteau|fille|fils|papa|maman|télévision|four|voiture|bus|conférence|réunion)$/
const determiner=/(?:^| )(?:l|les|le|la|un|une|du|des|ce|ces|cet|cette|leurs?|ses|son|sa|ton|ta|tes|mes|ma|mon|nos|notre|votre|vos|aux?|en|de|à|par|sur|sous|dans|devant|chez|avec|sans|pour|au) $/
const days=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche']
const capital=(s:string)=>s.slice(0,1).toUpperCase()+s.slice(1)
const qAnswer=(q:Question)=>q.choices.find(c=>c.correct)?.text ?? q.answer

// Repérage, reformulation et liens temporels. Chaque indice doit figurer dans
// le passage lu. Les autres réponses d’une série sont absentes du passage.
export function clues(text:string, base:Question[], seed:number, doc?:Reading, addition=""):Item[] {
  const found:Item[]=[]
  const extra=norm(addition)
  const used=new Set(base.map(q=>norm(q.prompt)))
  const source=norm(text)
  const known=norm(base.map(q=>qAnswer(q)+' '+q.prompt).join(' '))
  const rng=createRng(seed)
  function add(prompt:string,answer:string,others:string[]) {
    others=[...new Set(others.filter(o=>bare(o)!==bare(answer)))]
    if (used.has(norm(prompt)) || others.length<2 || !answer || base.some(q=>bare(qAnswer(q))===bare(answer))) return
    used.add(norm(prompt))
    found.push([prompt,answer,others[0],others[1]])
  }
  if(doc && (doc.genre==='mail'||doc.genre==='sent'||doc.genre==='sms')) {
    const received=doc.genre!=='sent'
    const person=received ? doc.from : doc.to
    if (person && !known.includes(norm(person)) && !base.some(q=>/qui (?:a )?(?:envoie|écrit|reçoit|signe)|adresse le|expéditeur|destinataire/iu.test(q.prompt))) {
      const prompt=received ? (doc.genre==='sms'?'Quel contact envoie le premier message ?':'Qui envoie ce courriel ?') : 'À qui ce courriel est-il adressé ?'
      const people=[received?doc.to:doc.from,...shuffle(rng,['Camille Rey','Léo Martin','Lina Morel','Samir Blanc','Anna Duval'])]
      add(prompt,person,people.filter((p):p is string=>!!p && !norm(p).includes(norm(person)) && !norm(person).includes(norm(p))))
    }
  }
  if(doc?.genre==='dialogue' && !base.some(q=>/premi[eè]|derni[eè]|commence|termine|parle|interlocuteur/i.test(q.prompt))){
    const speakers=text.split('\n').map(s=>s.split(' — ')[0])
    const who=speakers[0], other=speakers.find(s=>s!==who)
    if (other && who.length<28 && other.length<28) add('Qui prend la parole au début du dialogue ?',who,[other,'Les deux en même temps'])
  }
  for(const {label,entries} of shuffle(rng,terms)) {
    const hits=entries.filter(e=>source.includes(e.key)||extra.includes(e.key))
    if(hits.length!==1)continue
    const {word,key}=hits[0]
    if(!source.includes(key) || known.includes(key) || (skip.test(key.trim()) && !determiner.test(source.slice(0,source.indexOf(key)+1))))continue
    if(key===' été ' && !/ (?:l|en|cet) été /.test(source)) continue
    if(key===' train ' && source.includes(' en train de ')) continue
    if(key===' suisse ' && !/ (la|en|de) suisse /.test(source))continue
    if(key===' soir ' && source.includes(' ce soir ')) continue
    const wrong=shuffle(rng,entries.filter(e=>!source.includes(e.key))).map(e=>capital(e.word))
    add(label+' '+(label.startsWith('Quelle')?'est mentionnée':'est mentionné')+' dans le texte ?',capital(word),wrong)
    if(found.length>1)break
  }
  const day=days.filter(d=>source.includes(' '+d+' '))
  if(day.length===1 && !/ (?:du|au|chaque|tous les) /.test(source)){
    const i=days.indexOf(day[0])
    add('Quel jour vient juste après le '+day[0]+' mentionné dans le texte ?',capital(days[(i+1)%7]),[capital(days[(i+6)%7]),capital(days[(i+2)%7])])
  }
  const clock=[...text.matchAll(/(?<!\d)(1[3-9]|2[0-3]) h(?!\s*\d)\b/g)]
  if(clock.length===1){
    const h=Number(clock[0][1])
    add('Comment dire autrement « '+h+' h » ?',h-12+' h '+(h<18?'de l’après-midi':'du soir'),[(h-12)+' h du matin',(h-11)+' h du soir'])
  }
  const overlaps:string[]=[]
  for(const {name,key,values} of expressions){
    if(!source.includes(key)||overlaps.some(k=>k.includes(key)))continue
    if(name==='dès' && / dès (?:que|qu) /.test(source))continue
    if(name==='ensemble' && source.includes(' un ensemble '))continue
    if(name==='offert' && source.includes(' a offert '))continue
    const [answer,...wrong]=values
    add('Dans ce texte, que veut dire « '+name+' » ?',capital(answer),wrong.map(capital))
    overlaps.push(key)
  }
  return found
}

// Les questions de lecture précise s’appuient sur deux ou trois indices
// réellement présents. Ne pas fabriquer d’événement ni de parole rapportée.
export function evidence(text:string,base:Question[], seed:number):Item[] {
  const source=norm(text)
  const rng=createRng(seed)
  const known=norm(base.map(q=>qAnswer(q)).join(' '))
  const found:Item[]=[]
  const all=terms.flatMap(group=>group.entries)
  const collect=(q:string,a:string,wrong:string[])=>{
    if(!base.some(b=>bare(qAnswer(b))===bare(a)) && wrong.length>=2)found.push([q,a,wrong[0],wrong[1]])
  }
  const distinct=(items:string[])=>[...new Set(items)]
  const fullDays=days.filter(d=>source.includes(' '+d+' ')).sort((a,b)=>source.indexOf(' '+a+' ')-source.indexOf(' '+b+' '))
  if(fullDays.length===2){
    const [a,b]=fullDays
    const d=(days.indexOf(b)+7-days.indexOf(a))%7
    if(d===1)collect('Quel jour du texte vient immédiatement après le '+a+' ?',capital(b),[capital(days[(days.indexOf(b)+1)%7]),capital(days[(days.indexOf(b)+2)%7])])
  }
  const ages=distinct([...text.matchAll(/\b(\d{1,2}) ans\b/g)].map(m=>m[1]))
  if(ages.length===1 && Number(ages[0])>0 && !/moins de|plus de|dès|depuis|pendant|à partir|il y a|entre |[0-9] à [0-9]/i.test(text)){
    const a=Number(ages[0])
    collect('Au prochain anniversaire, quel âge aura la personne de '+a+' ans ?',a+1+' ans',[a+2+' ans',a+3+' ans'])
  }
  for(const {label,entries} of shuffle(rng,terms)){
    const present=entries.filter(e=>source.includes(e.key) && !known.includes(e.key) && !skip.test(e.key.trim()) && ![' été ',' train ',' soir '].includes(e.key))
    if(!present.length)continue
    const absent=shuffle(rng,entries.filter(e=>!source.includes(e.key)))
    if(absent.length>=2) collect('Parmi ces propositions, '+label.toLowerCase()+' retrouve-t-on dans le texte ?',capital(present[0].word),absent.slice(0,2).map(e=>capital(e.word)))
  }
  const parts=distinct(text.split(/\n|(?<!\bM)[.!?…]+(?:[ »”"]+|$)/u)
    .map(line=>line.replace(/^.*? — |^\s*[«»–•\s]+|[»«\s]+$/gu,'').trim())
    .filter(line=>line.length>=9 && line.length<=58 && line.split(/\s+/).length>=3 && !/[«»•]/u.test(line) && text.indexOf(line)===text.lastIndexOf(line)))
  if(parts.length>=3){
    const a=parts[0],b=parts[Math.floor(parts.length/2)],c=parts.at(-1)!
    collect('Parmi ces passages, lequel lit-on en premier ?', '« '+a+' »',['« '+b+' »','« '+c+' »'])
  }
  const details=distinct([...text.matchAll(/(?<!\p{L})(?:[lL][’']|(?:[Ll]e|[Ll]a|[Ll]es|[Uu]n|[Uu]ne|[Dd]es|[Ss]on|[Ss]a|[Ss]es|[Mm]on|[Mm]a|[Mm]es|[Dd]u|[Aa]u|[Cc]ette|[Nn]otre|[Vv]otre) )([\p{Ll}]{4,})(?![\p{L}-])/gu)].map(m=>m[1]))
    .filter(w=>!known.includes(' '+w+' ')&&!['petit','petite','grand','grande','même','autre','premier','deuxième','nouveau','nouvelle','bonne','troisième','dernière'].includes(w))
  if(details.length){
    const other=shuffle(rng,all.filter(e=>!source.includes(e.key) && e.key.trim().split(' ').length===1))
    collect('Lequel de ces mots apparaît dans le document ?',details[0],distinct(other.map(e=>e.key.trim())))
  }
  return found
}
