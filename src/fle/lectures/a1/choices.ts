import { courses } from '@/grammaire/theory/fle/course'
import { wordBank, unitTitles } from '../../dossier/parcours'
import type { Choice } from '../../comprehension/questions'
import { visual } from '../visual'

let pictures:Map<string,string> | undefined
function picture(word:string) {
  if (!pictures) {
    pictures = new Map([
      ['le ballon de football','/lib/images/vocabulaire/sports/ballon-de-football.webp'],
      ['le casque','/lib/images/maths/collections/problemes-illustres/objets/casque-velo.webp'],
      ['le bateau','/lib/images/vocabulaire/transports/bateau.webp'],
      ['le piano','/lib/images/vocabulaire/musique/piano.webp'],
      ['le violon','/lib/images/vocabulaire/musique/violon.webp'],
    ])
    for (const lesson of courses) {
      if (lesson.level !== 'A1') continue
      for (const [unit] of unitTitles('fle-'+lesson.id) ?? []) {
        for (const card of wordBank(lesson,unit)) {
          if (card.image && !pictures.has(card.word)) pictures.set(card.word,card.image)
        }
      }
    }
  }
  return pictures.get(word)
}

function plain(word:string) {
  return word.toLowerCase().replace(/\.$/,'').replace(/^(dès|à|dans|au|à la|au bout de) /,'')
}

// Les réponses écrites (orthographe, accords, prénoms) se lisent sur le support
// de la situation. Un nom se lit sur un badge, une réplique dans une bulle.
function card(value:string, kind:'badge'|'speech'|'city'|'date') {
  const text=value.replace(/\.$/,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const parts=text.split(' ')
  const lines:string[]=[]
  for(const part of parts){
    if(!lines.length || lines.at(-1)!.length+part.length>13)lines.push(part)
    else lines[lines.length-1]+=' '+part
  }
  const size=Math.min(24,Math.floor(56/lines.length),Math.floor(202/Math.max(...lines.map(l=>l.length))))
  const drawings={
    badge:'<rect x="4" y="14" width="152" height="78" rx="8" fill="#f2faff" stroke="#24698a" stroke-width="2"/><path fill="#24698a" d="M50 10h60v12H50z"/><path fill="#f0b94b" d="M75 2h10v15H75z"/>',
    speech:'<path d="M16 5H144Q157 5 157 18V66Q157 79 144 79H56L35 94L39 79H16Q3 79 3 66V18Q3 5 16 5Z" fill="#e9f5ee" stroke="#2b765c" stroke-width="2"/>',
    city:'<path stroke="#626779" stroke-width="7" d="M80 72V96"/><rect x="3" y="15" width="154" height="62" rx="4" fill="white" stroke="#b63434" stroke-width="4"/>',
    date:'<rect x="8" y="10" width="144" height="80" rx="7" fill="#fff" stroke="#60667a" stroke-width="2"/><path fill="#b43a42" d="M8 10h144v15H8z"/><path stroke="#4f5460" stroke-width="5" d="M30 3v15M130 3v15"/>',
  }
  const y=kind==='speech'?43:kind==='city'?47:56
  const labels=lines.map((line,i)=>'<text x="80" y="'+(y+size*(i-(lines.length-1)/2+.32))+'">'+line+'</text>').join('')
  return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 98" font-family="sans-serif" font-weight="bold" text-anchor="middle" font-size="'+size+'" fill="#18283e">'+drawings[kind]+labels+'</svg>')
}

export function a1Choices(prompt:string,choices:Choice[]) {
  const objects=choices.map(({text})=>picture(text) ?? picture(plain(text)) ?? picture('le '+plain(text)) ?? picture('la '+plain(text)))
  if(objects.every(Boolean) && new Set(objects).size===3)
    return choices.map((c,i)=>({...c,image:objects[i]}))
  const symbols=choices.map(c=>visual(plain(c.text)))
  if(symbols.every(Boolean) && new Set(symbols).size===3)
    return choices.map((c,i)=>({...c,image:symbols[i]}))
  const kind=/ville|déménage|studio/.test(prompt)?'city':/mois|samedi|horaire|date|jour |Quand/.test(prompt)?'date':
    choices.every(c=>c.text.split(' ').length<3) && /prénom|nom |appelle|lettre|correspond|personne|Qui |carte|écrire/.test(prompt)?'badge':'speech'
  return choices.map(c=>({...c,image:card(c.text,kind)}))
}
