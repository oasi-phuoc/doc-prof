import type { Question } from '../comprehension/questions'
import banks from '../dossier/banques.json'
import { pictures as objects } from '../comprehension/images.json'
import { a1Visuals } from '../lectures/a1/choices'
import { flePicture, illustratedCard } from '../vocabulaire/dessins'
import { timeChoices } from './temps'

// Le logement et son entretien partagent les objets et les métiers. La réponse
// « un aspirateur » reprend la carte « l’aspirateur », quel que soit son rang.
const keys = ['adresse', 'logements', 'a1-l04', 'a1-l05', 'reparateurs', 'pannes'] as const
const noun = (value:string) => value.toLowerCase().replace(/^(?:(?:dans |sur )?(?:la |le |les |une? |des |ma |mon |mes |l[’'])|au |du )/,'')
const pictures = new Map(Object.entries(objects).map(([word,image])=>[noun(word),image]))
for (const key of keys) {
  for (const card of banks[key]) {
    const {word,image} = illustratedCard(card)
    if (image) pictures.set(noun(word), image)
  }
}

// Les annonces donnent aussi des noms au pluriel et des variantes du lexique.
for (const [name,alias] of Object.entries({
  'machine à laver':'lave-linge', frigo:'réfrigérateur', frigos:'réfrigérateur',
  radiateurs:'radiateur', aspirateurs:'aspirateur',
  télé:'télévision', télévisions:'télévision', téléphones:'téléphone', ordinateurs:'ordinateur',
  ventilateurs:'ventilateur',
})) {
  const image=pictures.get(alias)
  if(image)pictures.set(name,image)
}

for (const [name,file] of Object.entries({
  'machine à café':'electromenager/machine-à-café',
  plombier:'metiers/plombier', électricien:'metiers/électricien',
  chambre:'maison/chambre', 'salle de bains':'maison/salle-de-bain', salon:'maison/salon',
  cuisine:'maison/cuisine',
})) pictures.set(name,flePicture('/lib/images/vocabulaire/'+file+'.webp'))
pictures.set('serrurier','/lib/images/tcf/catalogue/metiers/serrurier.webp')

export function householdChoices(unit:string, q:Question):Question {
  if (!keys.some(key=>key===unit) || q.images || q.choices.length!==3) return q
  // Un bouton de chasse d’eau n’est pas le bouton de vêtement de la banque.
  if(q.choices.some(c=>noun(c.text)==='bouton')) return q
  const images=q.choices.map(c=>({...c,image:pictures.get(noun(c.text)) ?? c.image}))
  if(images.every(c=>c.image) && new Set(images.map(c=>c.image)).size===3) return {...q,images}
  const timed=/heure/i.test(q.prompt) ? timeChoices(q) : q
  if(timed.images) return timed
  // En CO, ne reprendre que les dessins existants de CE. Les cartes de texte
  // calculées pour une lecture n’existent pas pour une question orale inédite.
  const reading=a1Visuals(q.prompt,q.choices.map(c=>c.text))
  if(reading.kind || new Set(reading.images).size!==3 ||
    reading.images.some(src=>!src || src.includes('/temps-calendrier/'))) return q
  return {...q,images:q.choices.map((c,i)=>({...c,image:reading.images[i]}))}
}
