import { capital, copy, selectLabel } from './bank'
import { grammarOptions } from './classes'
import { functionBank } from './fonctions'
import { simpleAnalysis } from './sentences'
import { subordinateRows } from './developed'

type Circumstance = { sentence: string; target: string; value: string }
const villages = [
  'à Fribourg', 'à Payerne', 'à Berne', 'à Vevey', 'à Nyon', 'à Rolle', 'à La Chaux-de-Fonds', 'à Bex', 'à Yverdon', 'à Bulle',
  'à Sierre', 'à Sion', 'à Martigny', 'à Morges', 'à Delémont', 'à Renens', 'à Genève', 'à Romont', 'à Lausanne', 'à Aigle',
  'au refuge', 'au collège', 'au bord du lac', 'à la mairie', 'au terrain de sport',
] as const
const instruments = [
  ['Le jardinier taille la haie', 'avec un sécateur'], ['La cuisinière retourne la crêpe', 'avec une spatule'],
  ['Maya trace la ligne', 'avec une règle'], ['Lina accroche le tableau', 'avec deux clous'],
  ['Nora nettoie la table', 'avec une éponge'], ['Le réparateur serre la vis', 'avec un tournevis'],
  ['Le groupe mesure la salle', 'avec un ruban gradué'], ['Noé coupe la ficelle', 'avec des ciseaux'],
  ['Aïcha observe la lune', 'avec une lunette'], ['Liam tamise la farine', 'avec une passoire'],
  ['Samir soulève le carton', 'avec un chariot'], ['La secrétaire envoie la lettre', 'par la poste'],
  ['Léa vérifie la température', 'avec un thermomètre'], ['Le club annonce le match', 'par courriel'],
  ['Enzo ouvre le cadenas', 'avec une clé'], ['La voisine verse le jus', 'avec un entonnoir'],
  ['Nadir écrit au feutre noir', 'sur une feuille'], ['Sofia ratisse les feuilles', 'avec un râteau'],
  ['Le guide regarde les chamois', 'avec des jumelles'], ['Le fermier retourne la terre', 'avec une bêche'],
  ['Le peintre étale la couleur', 'avec un rouleau'], ['Elle ferme la pochette', 'avec un élastique'],
  ['Les élèves éclairent le coin sombre', 'avec une lampe'], ['L’ouvrière soulève la pierre', 'avec un levier'],
  ['Léonie prépare les noix', 'avec un casse-noix'],
] as const

const means: Circumstance[] = [
  ...villages.map((place, index) => {
    const [subject, motion] = [
      ['On', 'va'], ['Les élèves', 'vont'], ['Mina', 'se rend'], ['Léo', 'se déplace'], ['Nous', 'allons'],
    ][index % 5]!
    const target = ['en train', 'en bus', 'à vélo', 'en voiture', 'à pied'][Math.floor(index / 5)]!
    return { sentence: `${subject} ${motion} ${place} ${target}.`, target, value: 'moyen' }
  }),
  ...instruments.map(([main, instrument], index) => index === 16
    ? { sentence: 'Nadir relie les trois points avec un feutre noir.', target: 'avec un feutre noir', value: 'moyen' }
    : { sentence: `${main} ${instrument}.`, target: instrument, value: 'moyen' }),
]

const modes = [
  'avec soin', 'sans bruit', 'avec précaution', 'avec douceur', 'lentement', 'très vite', 'avec patience', 'en silence',
  'à voix basse', 'soigneusement', 'en souriant', 'calmement', 'sans se presser', 'avec attention', 'doucement',
  'd’un geste rapide', 'avec calme', 'avec tact', 'avec énergie', 'discrètement', 'avec fierté', 'avec prudence',
  'sans hésiter', 'clairement', 'avec joie',
]
const manner = simpleAnalysis.map((row, index) => {
  const target = modes[index % modes.length]!
  return { sentence: `${row.core.slice(0, -1)} ${target}.`, target, value: 'manière' }
})

const purposes = [
  ['Je prends un manteau', 'pour rester au chaud'], ['Les élèves arrivent tôt', 'pour préparer le spectacle'],
  ['Le cycliste ralentit', 'pour éviter une flaque'], ['Mina ferme la porte', 'pour ne pas réveiller son frère'],
  ['Noé garde le ticket', 'pour prouver son achat'], ['Le club ouvre le gymnase', 'pour accueillir les familles'],
  ['Lina téléphone à sa tante', 'pour l’inviter au goûter'], ['Sami colle une étiquette', 'pour retrouver facilement son sac'],
  ['Aïcha dessine une flèche', 'pour montrer le chemin'], ['Nora ouvre le rideau', 'pour laisser entrer la lumière'],
  ['Zoé note les horaires', 'pour partir à l’heure'], ['Léa prend une photo', 'pour garder un souvenir'],
  ['Malo compte les chaises', 'pour vérifier le nombre de places'], ['Vous coupez les oranges', 'pour préparer le jus'],
  ['Il vérifie les freins', 'pour rouler en sécurité'], ['Elle relit le message', 'pour corriger une erreur'],
  ['Nous posons une bâche', 'pour protéger le sol'], ['Liam cache la carte', 'pour garder la surprise'],
  ['Elles allument une lampe', 'pour lire le plan'], ['Ils trient les déchets', 'pour recycler le papier'],
  ['Tu prépares ton sac', 'pour ne rien oublier'], ['Nadir utilise l’ascenseur', 'pour monter le carton'],
  ['Nous allons au marché', 'pour acheter du pain'], ['La gardienne laisse la porte ouverte', 'pour que l’air circule'],
  ['Le garçon s’avance', 'pour mieux entendre'],
] as const
const goal: Circumstance[] = [
  ...purposes.map(([body, target]) => ({ sentence: `${body} ${target}.`, target, value: 'but' })),
  ...subordinateRows.slice(20, 30).map(row => ({ sentence: row.sentence, target: row.clause, value: 'but' })),
  ...purposes.slice(0, 15).map(([body, target]) => ({
    sentence: `${capital(target)}, ${body[0]!.toLowerCase() + body.slice(1)}.`, target, value: 'but',
  })),
]

const reasons = [
  ['la route est verglacée', 'le bus roule lentement'], ['le portail est ouvert', 'le chien sort dans la rue'],
  ['le téléphone est éteint', 'Lina ne répond pas'], ['la salle est trop petite', 'l’enseignante déplace son cours'],
  ['il fait chaud', 'les plantes manquent d’eau'], ['le mur est humide', 'la peinture s’écaille'],
  ['la clé est tordue', 'Noé ne peut pas ouvrir le cadenas'], ['une branche bloque le sentier', 'les marcheuses font un détour'],
  ['le portail est lourd', 'les enfants demandent de l’aide'], ['le sol est glissant', 'le garçon tombe'],
  ['les fraises sont mûres', 'nous les cueillons'], ['le panier est plein', 'je prends un deuxième sac'],
  ['la rivière monte', 'les gardiens ferment la passerelle'], ['la lumière baisse', 'Maya allume la lampe'],
  ['la rue est bruyante', 'nous fermons les fenêtres'], ['la craie se casse', 'la maîtresse en prend une autre'],
  ['la sonnette ne marche pas', 'le facteur frappe à la porte'], ['l’orage approche', 'les nageuses sortent de l’eau'],
  ['le repas refroidit', 'le cuisinier le remet au four'], ['la roue est voilée', 'le vélo frotte contre le frein'],
  ['le verre est fendu', 'l’eau coule sur la table'], ['le train arrive tôt', 'les voyageurs montent avant l’heure'],
  ['le public ne voit pas le tableau', 'le guide déplace le cadre'], ['la musique est trop forte', 'Sami baisse le volume'],
  ['la neige fond', 'le niveau du ruisseau monte'], ['la pâte repose depuis une heure', 'elle est prête à cuire'],
  ['la boîte est ouverte', 'les cartes tombent'], ['la soupe est trop salée', 'la cuisinière ajoute de l’eau'],
  ['l’expérience réussit', 'les élèves prennent des notes'], ['le préau est fermé', 'la classe attend dans le hall'],
  ['le ballon roule sur la route', 'on arrête le jeu'], ['la sonnerie retentit', 'les élèves sortent'],
  ['la corde est mouillée', 'elle devient lourde'], ['le brouillard cache la route', 'l’automobiliste allume ses phares'],
  ['le magasin ferme tôt', 'nous avançons notre départ'], ['la chemise est tachée', 'Nadir la change'],
  ['le bois est sec', 'le feu démarre vite'], ['le gant est trop petit', 'il se déchire'],
  ['la roue est crevée', 'le cycliste marche'], ['le livre est abîmé', 'la bibliothécaire le répare'],
  ['la gourde est vide', 'Nina va au robinet'], ['l’escalier est en travaux', 'les visiteurs prennent l’ascenseur'],
  ['il n’y a plus de farine', 'Léo achète un paquet'], ['le poirier manque de lumière', 'il pousse lentement'],
  ['les cordes sont mal attachées', 'la toile tombe'], ['la porte claque', 'la petite fille sursaute'],
  ['la neige est trop haute', 'le car ne passe pas'], ['le chocolat est chaud', 'Aya boit doucement'],
  ['la boîte est en métal', 'elle résonne quand on la touche'], ['la souris se cache', 'le chat ne la voit plus'],
] as const

const cause: Circumstance[] = reasons.map(([reason, outcome], index) => {
  const link = index % 2 === 0 ? 'comme ' : /^[aeéi]/iu.test(reason) ? 'parce qu’' : 'parce que '
  const target = link + reason
  return { sentence: index % 2 === 0 ? `${capital(target)}, ${outcome}.` : `${capital(outcome)} ${target}.`, target, value: 'cause' }
})
const consequence: Circumstance[] = reasons.map(([reason, outcome]) => {
  const target = `${/^[aeéi]/iu.test(outcome) ? 'si bien qu’' : 'si bien que '}${outcome}`
  return { sentence: `${capital(reason)}, ${target}.`, target, value: 'conséquence' }
})

const accompaniments = ['son voisin', 'sa sœur', 'sa grand-mère', 'son cousin', 'son amie', 'une collègue', 'son frère', 'ses amis',
  'une camarade', 'son grand-père', 'deux élèves', 'les nouvelles joueuses', 'son papa', 'sa tante', 'le groupe du mercredi']
const groupActivities = [
  'va au marché', 'attend près du portail', 'se promène au bord de l’eau', 'passe la journée au musée', 'part à la piscine',
  'retourne au préau', 'visite le village', 'prend le car jusqu’au refuge', 'vient à la bibliothèque', 'mange sous les arbres',
]
const companions: Circumstance[] = villages.concat(villages).map((_, index) => {
  const subject = ['Maya', 'Lina', 'Ilyas', 'Noé', 'Salma'][index % 5]!
  const target = `avec ${accompaniments[(index + Math.floor(index / 10)) % accompaniments.length]}`
  const activity = groupActivities[Math.floor(index / 5)]!
  return { sentence: `${subject} ${activity} ${target}.`, target, value: 'accompagnement' }
})
const comparisons: Circumstance[] = [
  ['court aussi vite', 'Léo'], ['nage plus longtemps', 'Mina'], ['saute moins haut', 'Noé'], ['lit aussi vite', 'Nadir'],
  ['chante plus fort', 'Lina'], ['parle moins vite', 'Sami'], ['joue aussi bien', 'Zoé'], ['avance plus lentement', 'Aya'],
  ['travaille aussi calmement', 'Timo'], ['prend plus de notes', 'Jade'],
].flatMap(([body, person]) => ['Yara', 'Lucie', 'Elio', 'Leïla', 'Yanis'].map(subject => ({
  sentence: `${subject} ${body} que ${person}.`, target: `que ${person}`, value: 'comparaison',
})))

const obstacles = [
  'le froid', 'la pluie', 'la neige', 'le bruit', 'la chaleur', 'le brouillard', 'le vent', 'le retard',
  'la fatigue', 'la pente', 'les travaux', 'la foule', 'la nuit', 'le gel', 'la poussière',
]
const restrictions = [
  'si la route est libre', 'si le temps reste sec', 'si nous avons assez de place', 'si la directrice donne son accord',
  'si le car est à l’heure', 'si le mur est solide', 'si le terrain est ouvert', 'si les familles sont d’accord', 'si le portail fonctionne',
  'si la météo le permet', 'si le matériel est prêt', 'si le bus arrive', 'si le public est assez nombreux',
  'si tout le monde peut venir', 'si la salle est réservée', 'en cas de pluie', 'en cas de panne', 'en cas d’orage', 'en cas de retard',
  'à condition de prendre les billets', 'à condition de rester en groupe', 'à condition d’avoir assez de temps',
  'si les chemins sont secs', 'si le garde donne le signal', 'si les lampes sont chargées',
]
const opposition: Circumstance[] = reasons.map((_, index) => {
  const target = `malgré ${obstacles[index % obstacles.length]}`
  const action = ['les amis continuent la randonnée', 'le groupe termine le jeu', 'Maya rejoint le musée',
    'les visiteurs restent dans la cour', 'Leïla poursuit son dessin'][Math.floor(index / 10)]!
  return { sentence: `${capital(target)}, ${action}.`, target, value: 'opposition' }
})
const condition: Circumstance[] = [...restrictions, ...restrictions].map((target, index) => {
  const action = index < restrictions.length ? 'on poursuit la sortie' : 'la classe modifie son programme'
  return { sentence: index < restrictions.length ? `${capital(target)}, ${action}.` : `${capital(action)} ${target}.`, target, value: 'condition' }
})

export const baseCircumstances: Circumstance[] = simpleAnalysis.map((row, index) => index % 3 === 2
  ? manner[index]! : { sentence: row.sentence, target: row.adjunct, value: row.circumstance })
const help: Record<string, string> = {
  moyen: 'Il indique ce qui permet de faire l’action.', manière: 'Il indique comment l’action est faite.',
  but: 'Il indique l’objectif de l’action.', cause: 'Il donne la raison de l’action.',
  conséquence: 'Il donne le résultat de l’action.', opposition: 'Il indique un obstacle qui n’empêche pas l’action.',
  accompagnement: 'Il indique avec qui l’action se fait.', comparaison: 'Il indique à quoi ou à qui on compare.',
  condition: 'Il indique dans quel cas l’action peut se faire.', temps: 'Il indique quand l’action se passe.',
  lieu: 'Il indique où l’action se passe.',
}
function focused(slug: string, label: string, rows: Circumstance[]) {
  return functionBank('9H', 'circonstances', slug, label, 'Lisez la phrase.\nRecopiez le complément demandé.', 'transform',
    rows.map(row => copy(row.sentence, `Recopiez le complément ${row.value.startsWith('a') || row.value.startsWith('o') ? 'd’' : 'de '}${row.value}.`,
      row.target, help[row.value]!)))
}
function mixed(slug: string, label: string, groups: Circumstance[][]) {
  const values = [...new Set(groups.flatMap(group => group.map(row => row.value)))]
  return functionBank('9H', 'circonstances', slug, label, 'Regardez le groupe de mots indiqué.\nChoisissez ce qu’il exprime.', 'choice',
    groups[0]!.map((_, index) => {
      const row = groups[index % groups.length]![index]!
      return selectLabel(row.sentence, `Valeur de « ${row.target} »`, row.value, grammarOptions(values, row.value, index, 4), help[row.value]!)
    }))
}
export const circumstances9 = [
  focused('moyen', 'Repérer le complément de moyen', means),
  mixed('moyen-maniere', 'Distinguer le moyen et la manière', [means, manner]),
  focused('but', 'Repérer le complément de but', goal),
  mixed('revision1', 'Réviser le lieu, le temps, la manière, le moyen et le but', [baseCircumstances, means, goal]),
  focused('cause', 'Repérer le complément de cause', cause),
  focused('consequence', 'Repérer le complément de conséquence', consequence),
  mixed('cause-consequence', 'Distinguer la cause et la conséquence', [cause, consequence]),
  mixed('revision2', 'Réviser les compléments de lieu, temps, manière, moyen, but, cause et conséquence',
    [baseCircumstances, means, goal, cause, consequence]),
  focused('opposition', 'Repérer le complément d’opposition', opposition),
  focused('accompagnement', 'Repérer le complément d’accompagnement', companions),
  focused('comparaison', 'Repérer le complément de comparaison', comparisons),
  focused('condition', 'Repérer le complément de condition', condition),
  mixed('revision3', 'Réviser l’opposition, l’accompagnement, la comparaison et la condition',
    [opposition, companions, comparisons, condition]),
]
