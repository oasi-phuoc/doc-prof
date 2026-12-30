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
  ventilateurs:'ventilateur', 'radios anciennes':'radio',
  'téléphones anciens':'téléphone', 'télévisions anciennes':'télévision',
  'votre téléphone':'téléphone',
  bateaux:'bateau', caravanes:'caravane', villas:'villa',
  'depuis le balcon':'balcon', 'depuis le salon':'salon', 'depuis le jardin':'jardin',
})) {
  const image=pictures.get(alias)
  if(image)pictures.set(name,image)
}

for (const [name,file] of Object.entries({
  'machine à café':'electromenager/machine-à-café',
  plombier:'metiers/plombier', électricien:'metiers/électricien',
  chambre:'maison/chambre', 'salle de bains':'maison/salle-de-bain', salon:'maison/salon',
  cuisine:'maison/cuisine', lavabo:'hygiene/lavabo', rouleau:'outils/rouleau-a-peindre',
})) pictures.set(name,flePicture('/lib/images/vocabulaire/'+file+'.webp'))
for (const [name,file] of Object.entries({
  ascenseur:'ascenseur', câble:'cable', pile:'pile', souris:'souris-dordinateur',
  grêle:'grele', pluie:'pluie', neige:'neige', 'téléphone fixe':'telephone-fixe',
  stade:'stade', cinéma:'cinema', lac:'lac', jouets:'jouet', chaussures:'chaussures', livres:'livre',
  piano:'piano', violon:'violon', 'de la guitare':'guitare', mariage:'maries', anniversaire:'fete', départ:'depart',
  'votre ordinateur':'ordinateur', 'votre tablette':'tablette', fenêtre:'fenetre',
  'en train':'train', 'en bus':'bus', 'à vélo':'velo', 'en voiture':'voiture',
  commune:'mairie',
})) pictures.set(name,'/lib/images/grammaire/fle/parcours/a2-mot-'+file+'.webp')
// Pour une adresse, l’apprenant choisit le numéro entendu parmi trois chiffres.
const numbers=new Set(['deux','trois','quatre','cinq','six','sept','huit','neuf','dix','douze','treize','seize','vingt','trente','cent'])
pictures.set('couturière','/lib/images/tcf/catalogue/metiers/couturiere.webp')
pictures.set('serrurier','/lib/images/tcf/catalogue/metiers/serrurier.webp')

// Le lexique de lecture illustre « batterie » avec un instrument de musique
// et « bruit » avec un casque. Un portrait seul ne montre pas un lien familial.
const textOnly=new Set(['bouton','batterie','bruit','sœur','mère','tante'])

export function householdChoices(unit:string, q:Question):Question {
  if (!keys.some(key=>key===unit) || q.images || q.choices.length!==3) return q
  if(q.choices.some(c=>textOnly.has(noun(c.text)))) return q
  const images=q.choices.map(c=>{
    const name=noun(c.text)
    const image=unit==='adresse' && numbers.has(name) ? '/lib/images/vocabulaire/nombres-mesures/'+name+'.webp' : pictures.get(name)
    return {...c,image:image ?? c.image}
  })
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
