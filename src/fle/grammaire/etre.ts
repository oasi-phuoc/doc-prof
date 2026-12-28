import { avoir, avoirEndings, avoirPrompts, avoirScenes } from './avoir'
import { createRng, shuffle } from '@/math/rng'

export const etreFormats = {
  choix: 'Conjuguer être · Choisir et réécrire',
  trou: 'Compléter avec être au présent',
  images: 'QCM images en contexte',
  phrase: 'Écrire une phrase avec un mot',
}
export function verbLabel(format:EtreFormat, unit?:string) {
  return unit==='metiers' ? etreFormats[format].replace('être','avoir') : etreFormats[format]
}
export type EtreFormat = keyof typeof etreFormats
export const etreCapacity = {choix:6, trou:12, images:4, phrase:7}

const present = {Je:'suis',Tu:'es',Il:'est',Elle:'est',On:'est',Nous:'sommes',Vous:'êtes',Ils:'sont',Elles:'sont'}
type Subject = keyof typeof present


// Chaque ligne propose un contexte pour chaque pronom. Les deux exercices
// ont des phrases distinctes, même si on imprime les deux banques entières.
const endings = {
  choix: {
    Je:['suisse','à la maison','en avance','en classe','en vacances','à Genève'],
    Tu:['au travail','en retard','à la gare','en Suisse','dans le bus','à Lausanne'],
    Il:['afghan','à Sion','dans la rue','réceptionniste','avec sa sœur','en France'],
    Elle:['allemande','à Zurich','infirmière','dans le train','à la poste','avec sa mère'],
    On:['au marché','à l’école','en voiture','dans la cuisine','à la piscine','en groupe'],
    Nous:['en Italie','à Berne','au café','dans la cour','en pause','à la bibliothèque'],
    Vous:['en ville','à la pharmacie','dans le magasin','à Fribourg','au bureau','à vélo'],
    Ils:['syriens','à Paris','voisins','au restaurant','en réunion','dans le jardin'],
    Elles:['ukrainiennes','à Neuchâtel','amies','au cinéma','en route','dans la même classe'],
  },
  trou: {
    Je:['russe','au guichet','avec mes amis','en Turquie','de retour','à la banque'],
    Tu:['à Bâle','à la montagne','devant la porte','en Autriche','avec ton frère','au téléphone'],
    Il:['somalien','vendeur','au collège','en voyage','dans sa chambre','au Maroc'],
    Elle:['érythréenne','chez le médecin','en forme','à Lucerne','dans le métro','photographe'],
    On:['à la boulangerie','au parc','dans le salon','à pied','en Allemagne','à table'],
    Nous:['au Liechtenstein','dans le tram','à la plage','chez des amis','en cours','à l’hôtel'],
    Vous:['en famille','à la caisse','en Russie','près du lac','au musée','en vacances'],
    Ils:['algériens','dans le couloir','collègues','au stade','à la cantine','en taxi'],
    Elles:['turques','à la fête','sœurs','dans le bureau','en Ukraine','au supermarché'],
  },
} satisfies Record<'choix'|'trou', Record<Subject,string[]>>

// Chaque groupe contient trois scènes nettement distinctes, vérifiées dans
// la banque FLE. Chacune sert aussi de bonne réponse à sa propre question.
type Scene = [file:string, sentence:string]
export const sceneGroups: Scene[][] = [
  [['vieClasse','Nous sommes dans la classe.'],['a1-l16','Nous sommes près du train.'],['a1-l13','Nous sommes chez le médecin.']],
  [['a1-l11','Il est derrière le comptoir de la cantine.'],['artistes','Il est avec sa guitare.'],['a1-l17','Il est au guichet de l’aéroport.']],
  [['a2-l01','Elle est devant les machines à laver.'],['garde','Elle est à la pharmacie.'],['a1-l05','Elle est au téléphone.']],
  [['marche','Nous sommes devant les pommes.'],['logements','Nous sommes devant un plan.'],['a1-l19','Nous sommes avec un casque de vélo.']],
  [['a1-l10','Il est avec une veste bleue.'],['a2-l10','Il est près d’un vélo.'],['reportageA2','Il est derrière une caméra.']],
  [['a2-l02','Elle est près du bus.'],['patisseries','Elle est devant deux gâteaux.'],['soins','Elle est avec une trousse de secours.']],
  [['a1-l06','Ils sont près des boîtes aux lettres.'],['a2-l18','Ils sont devant une carte.'],['saladeA2','Ils sont dans la cuisine.']],
  [['monVisage','Les yeux sont sur le dessin.'],['parente','La famille est sur la feuille.'],['saisons','La carte est dans les mains de la femme.']],
  [['a1-l18','La cliente est à la réception de l’hôtel.'],['paiementA2','La cliente est à la caisse.'],['a1-l14','La cliente est chez le pharmacien.']],
  [['bagages','Nous sommes devant le tapis à bagages.'],['voiture','Nous sommes près d’une voiture.'],['piqueNiqueA2','Nous sommes en pique-nique.']],
  [['couleurs','Les deux tee-shirts sont sur des cintres.'],['a2-l06','Le lac est sur la carte.'],['a1-l08','La serviette est jaune.']],
  [['rituels','Le réveil est dans ses mains.'],['a1-l02','La photo est dans ses mains.'],['monCorps','Sa main est sur son épaule.']],
  [['voisinage','Le linge est dans le panier.'],['demenagementA2','Le carton est dans ses bras.'],['tenue','Les deux sacs à dos sont ouverts.']],
  [['autoA2','Il est près du tunnel.'],['adresse','Il est au téléphone avec un colis.'],['campus','Il est devant l’école.']],
  [['symptomes','Elle est malade.'],['meteo','La météo est sur le téléphone.'],['heureInvitation','Elle est avec un homme surpris. Elle montre l’heure.']],
  [['viennoiseries','Les croissants sont sur le comptoir.'],['venteLivresA2','Les livres sont sur la table.'],['depotA2','Le gilet est jaune.']],
  [['boissons','Le serveur est devant la cliente.'],['medicaments','La pharmacienne est en blouse blanche.'],['metiers','Le mécanicien est près du vélo.']],
  [['musees','Nous sommes devant une œuvre d’art.'],['sentierA2','Nous sommes près du lac.'],['pannes','Elle est devant l’évier.']],
]

// Les modèles ne servent jamais de clé de correction automatique.
export const prompts: [string,string][] = [
  ['suisse','Ma voisine est suisse.'],['française','Elle est française.'],['allemand','Mon ami est allemand.'],
  ['italienne','Lina est italienne.'],['autrichien','Paul est autrichien.'],['liechtensteinoise','Elle est liechtensteinoise.'],
  ['ukrainien','Il est ukrainien.'],['afghane','Mon amie est afghane.'],['syrien','Sami est syrien.'],
  ['somalienne','Elle est somalienne.'],['turc','Mon voisin est turc.'],['russe','Je suis russe.'],
  ['érythréenne','Elle est érythréenne.'],['algérien','Il est algérien.'],['marocaine','Je suis marocaine.'],
  ['classe','Nous sommes en classe.'],['gare','Elle est à la gare.'],['maison','Tu es à la maison.'],
  ['ville','On est en ville.'],['école','Ils sont à l’école.'],['travail','Je suis au travail.'],
  ['bureau','Vous êtes au bureau.'],['café','Elle est au café.'],['parc','Nous sommes au parc.'],
  ['bus','Il est dans le bus.'],['marché','Elles sont au marché.'],['train','Vous êtes dans le train.'],
  ['magasin','Je suis au magasin.'],['cinéma','On est au cinéma.'],['musée','Tu es au musée.'],
  ['Genève','Nous sommes à Genève.'],['Suisse','Vous êtes en Suisse.'],['Italie','Ils sont en Italie.'],
  ['amis','Nous sommes amis.'],['sœur','Léa est ma sœur.'],['frère','Karim est mon frère.'],
  ['voisine','Elle est ma voisine.'],['collègues','Ils sont collègues.'],['famille','On est en famille.'],
  ['malade','Tu es malade.'],['fatiguée','Elle est fatiguée.'],['content','Il est content.'],
  ['prête','Je suis prête.'],['calme','La rue est calme.'],['ensemble','Nous sommes ensemble.'],
  ['retard','Je suis en retard.'],['vacances','Elles sont en vacances.'],['ici','Tu es ici.'],
  ['professeur','Il est professeur.'],['vendeuse','Elle est vendeuse.'],['dentiste','Je suis dentiste.'],
  ['médecin','Vous êtes médecin.'],['infirmier','Il est infirmier.'],['couturière','Ma mère est couturière.'],
]

function sentences(format:'choix'|'trou',jobs=false) {
  const bank=jobs ? avoirEndings : endings
  return (Object.keys(present) as Subject[]).map(subject=>bank[format][subject].map(end=>({
    subject:jobs && subject==='Je' ? 'J’' : subject, verb:(jobs ? avoir : present)[subject], end:end+'.',
  })))
}

export function etreRange(format:EtreFormat,quantity?:number) {
  const capacity=etreCapacity[format]
  const max=format==='phrase' ? prompts.length : format==='images' ? sceneGroups.flat().length : sentences(format).flat().length
  const value=Math.max(1,Math.min(max,Math.round(quantity || capacity)))
  return {capacity,max,value,count:Math.ceil(value/capacity)}
}

// Épuiser les groupes avant de reprendre un même sujet ou un même trio.
// Le tirage a lieu avant la pagination et reste identique dans le corrigé.
function interleave<T>(groups:T[][], seed:number) {
  const rng=createRng(seed)
  const shuffled=shuffle(rng,groups).map(g=>shuffle(rng,g))
  return Array.from({length:Math.max(...groups.map(g=>g.length))},(_,i)=>
    shuffled.flatMap(g=>g[i]===undefined?[]:[g[i]])).flat()
}
export function etreRows(format:EtreFormat,seed:number,jobs=false) {
  const forms = [...new Set(Object.values(jobs ? avoir : present))]
  const rng=createRng(seed+7919)
  if (format==='phrase') return shuffle(rng,jobs ? avoirPrompts : prompts).map(([word,model])=>({kind:format,word,model}))
  if (format==='images') return interleave((jobs ? avoirScenes : sceneGroups).map(group=>group.map(([file,sentence])=>({
    kind:format, file, sentence, images:shuffle(rng,group.map(([src])=>src)),
  }))),seed)
  return interleave(sentences(format,jobs),seed).map(row=>({
    ...row,kind:format,choices:shuffle(rng,[row.verb,...shuffle(rng,forms.filter(f=>f!==row.verb)).slice(0,2)]),
  }))
}
