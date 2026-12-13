import { capital } from './bank'
import { complementForm, developedAnalysis, simpleAnalysis } from './sentences'

export const relativeRows = [
  ['la fille', 'qui', 'porte le casque rouge', 'fait du vélo', 'Elle porte le casque rouge.'],
  ['le livre', 'que', 'tu lis en classe', 'raconte une aventure', 'Tu lis le livre en classe.'],
  ['la lampe', 'qu’', 'on allume le soir', 'éclaire le couloir', 'On allume la lampe le soir.'],
  ['le garçon', 'qui', 't’accompagne', 'connaît le chemin', 'Il t’accompagne.'],
  ['les pommes', 'que', 'vous coupez', 'viennent du verger', 'Vous coupez les pommes.'],
  ['les biscuits', 'qu’', 'elle prépare', 'sont au chocolat', 'Elle prépare les biscuits.'],
  ['le bus', 'qui', 'passe devant la mairie', 'va jusqu’au lac', 'Il passe devant la mairie.'],
  ['le dessin', 'que', 'nous terminons', 'reste sur la table', 'Nous terminons le dessin.'],
  ['le piano', 'qu’', 'il accorde', 'se trouve dans la salle', 'Il accorde le piano.'],
  ['les voisins', 'qui', 'habitent au deuxième étage', 'prennent les escaliers', 'Ils habitent au deuxième étage.'],
  ['la carte', 'que', 'tu tiens', 'montre les arrêts du tram', 'Tu tiens la carte.'],
  ['les cahiers', 'qu’', 'elle distribue', 'sont bleus', 'Elle distribue les cahiers.'],
  ['le chat', 'qui', 'attend sous le banc', 'connaît cette cour', 'Il attend sous le banc.'],
  ['la recette', 'que', 'nous essayons', 'demande trois pommes', 'Nous essayons la recette.'],
  ['les lunettes', 'qu’', 'on cherche', 'sont près de la porte', 'On cherche les lunettes.'],
  ['les enfants', 'qui', 'jouent au volley', 'portent des dossards rouges', 'Ils jouent au volley.'],
  ['la BD', 'que', 'Malo emprunte', 'est sur les avions', 'Malo emprunte la BD.'],
  ['le colis', 'qu’', 'elles rapportent', 'contient un cadeau', 'Elles rapportent le colis.'],
  ['la dame', 'qui', 'lit le journal', 'attend le train', 'Elle lit le journal.'],
  ['les plantes', 'que', 'Lina arrose', 'poussent au soleil', 'Lina arrose les plantes.'],
  ['la chaise', 'qu’', 'il pose ici', 'est pour le guide', 'Il pose la chaise ici.'],
  ['le train', 'qui', 'arrive de Berne', 'continue vers Genève', 'Il arrive de Berne.'],
  ['le film', 'que', 'vous choisissez', 'dure dix minutes', 'Vous choisissez le film.'],
  ['les chaussures', 'qu’', 'elle essaye', 'sont trop grandes', 'Elle essaye les chaussures.'],
  ['la porte', 'qui', 'grince', 'donne sur le jardin', 'Elle grince.'],
  ['le pull', 'que', 'Nina porte', 'appartient à sa sœur', 'Nina porte le pull.'],
  ['le refuge', 'qu’', 'on aperçoit', 'est encore loin', 'On aperçoit le refuge.'],
  ['les joueuses', 'qui', 'portent du vert', 'entrent sur le terrain', 'Elles portent du vert.'],
  ['le message', 'que', 'tu écris', 'est pour Samir', 'Tu écris le message.'],
  ['les pommes de terre', 'qu’', 'il lave', 'viennent de la ferme', 'Il lave les pommes de terre.'],
  ['la voisine', 'qui', 'fait du pain', 'habite près de la gare', 'Elle fait du pain.'],
  ['les chaises', 'que', 'vous déplacez', 'bloquent le passage', 'Vous déplacez les chaises.'],
  ['la boîte', 'qu’', 'on répare', 'sert à ranger les outils', 'On répare la boîte.'],
  ['les oiseaux', 'qui', 'volent près du lac', 'cherchent à manger', 'Ils volent près du lac.'],
  ['le plan', 'que', 'nous suivons', 'signale les fontaines', 'Nous suivons le plan.'],
  ['le verre', 'qu’', 'elle rince', 'est à son ami', 'Elle rince le verre.'],
  ['le manteau', 'qui', 'pend au crochet', 'est encore humide', 'Il pend au crochet.'],
  ['la salade', 'que', 'Rita sert', 'est prête', 'Rita sert la salade.'],
  ['les places', 'qu’', 'ils réservent', 'sont au premier rang', 'Ils réservent les places.'],
  ['la balançoire', 'qui', 'touche le sol', 'est cassée', 'Elle touche le sol.'],
  ['le chemin', 'que', 'vous prenez', 'longe le canal', 'Vous prenez le chemin.'],
  ['le tableau', 'qu’', 'on déplace', 'va dans le hall', 'On déplace le tableau.'],
  ['les roses', 'qui', 'poussent derrière le mur', 'sentent bon', 'Elles poussent derrière le mur.'],
  ['les maillots', 'que', 'tu ranges', 'sont propres', 'Tu ranges les maillots.'],
  ['la soupe', 'qu’', 'elle relève avec du poivre', 'est pour ce soir', 'Elle relève la soupe avec du poivre.'],
  ['le chien', 'qui', 'court devant nous', 's’appelle Timo', 'Il court devant nous.'],
  ['la cabane', 'que', 'nos voisins construisent', 'a un toit plat', 'Nos voisins construisent la cabane.'],
  ['le ballon', 'que', 'Lina ramasse', 'vient du terrain voisin', 'Lina ramasse le ballon.'],
  ['la petite rivière', 'qui', 'borde le village', 'alimente le moulin', 'Elle borde le village.'],
  ['les serviettes', 'que', 'les élèves plient', 'vont dans ce panier', 'Les élèves plient les serviettes.'],
] as const

export const relatives = relativeRows.map(([noun, pronoun, tail, main, second]) => {
  const relative = pronoun === 'qu’' ? pronoun + tail : `${pronoun} ${tail}`
  return {
    noun, pronoun, relative, tail, main, second,
    first: `${capital(noun)} ${main}.`,
    sentence: `${capital(noun)} ${relative} ${main}.`,
    gap: `${capital(noun)} ___${pronoun === 'qu’' ? '' : ' '}${tail} ${main}.`,
  }
})

type Value = 'temps' | 'cause' | 'but' | 'condition' | 'opposition'
type ClauseRow = readonly [intro: string, rest: string, main: string, value: Value, substitute: string]

const clauses: readonly ClauseRow[] = [
  ['quand', 'la cloche sonne', 'les élèves entrent', 'temps', 'à la sonnerie'],
  ['dès que', 'le feu passe au vert', 'le tram repart', 'temps', 'au feu vert'],
  ['avant que', 'la pluie commence', 'je rentre le linge', 'temps', 'avant la pluie'],
  ['depuis que', 'le pont est ouvert', 'nous passons par ici', 'temps', 'depuis l’ouverture du pont'],
  ['pendant que', 'les enfants nagent', 'les parents attendent', 'temps', 'pendant la nage des enfants'],
  ['lorsque', 'le musée ouvre', 'Mila distribue des plans', 'temps', 'à l’ouverture du musée'],
  ['aussitôt que', 'le cours finit', 'tu ranges ton cahier', 'temps', 'à la fin du cours'],
  ['après que', 'le facteur passe', 'Nina relève le courrier', 'temps', 'après le passage du facteur'],
  ['quand', 'le soleil se lève', 'le lac devient rose', 'temps', 'au lever du soleil'],
  ['dès que', 'le bus arrive', 'nous montons à bord', 'temps', 'à l’arrivée du bus'],
  ['parce que', 'le train est en panne', 'nous prenons le car', 'cause', 'à cause de la panne du train'],
  ['comme', 'la route est fermée', 'Léo change de chemin', 'cause', 'à cause de la fermeture de la route'],
  ['puisque', 'la salle est libre', 'les filles y répètent', 'cause', 'grâce à la salle libre'],
  ['parce que', 'la neige est tombée', 'vous sortez les skis', 'cause', 'à cause de la neige'],
  ['comme', 'Amin a de la fièvre', 'il reste chez lui', 'cause', 'à cause de sa fièvre'],
  ['parce que', 'la batterie est vide', 'je recharge le téléphone', 'cause', 'à cause de la batterie vide'],
  ['comme', 'l’eau est trop froide', 'les enfants restent sur la rive', 'cause', 'à cause de l’eau froide'],
  ['puisque', 'la soupe est chaude', 'Nora attend', 'cause', 'à cause de la soupe trop chaude'],
  ['parce que', 'la brouette est cassée', 'il porte la terre dans un seau', 'cause', 'à cause de la brouette cassée'],
  ['parce que', 'le vent souffle fort', 'Maya ferme le volet', 'cause', 'à cause du vent'],
  ['pour que', 'chacun voie le tableau', 'nous avançons les chaises', 'but', 'pour une meilleure vue du tableau'],
  ['afin que', 'le chien ne sorte pas', 'elle ferme le portail', 'but', 'pour empêcher la sortie du chien'],
  ['pour que', 'la plante pousse mieux', 'il ouvre le rideau', 'but', 'pour la croissance de la plante'],
  ['afin que', 'les invités trouvent l’entrée', 'nous posons des flèches', 'but', 'pour guider les invités'],
  ['pour que', 'les enfants comprennent la règle', 'la monitrice donne un exemple', 'but', 'pour expliquer la règle aux enfants'],
  ['afin que', 'le pain reste frais', 'je ferme le sac', 'but', 'pour garder le pain frais'],
  ['pour que', 'la voisine puisse dormir', 'ils baissent la musique', 'but', 'pour laisser dormir la voisine'],
  ['pour que', 'la classe entende la règle', 'Alia parle plus fort', 'but', 'pour être entendue de la classe'],
  ['pour que', 'la lumière entre', 'tu tires le rideau', 'but', 'pour laisser entrer la lumière'],
  ['afin que', 'les cyclistes nous voient', 'nous portons des gilets', 'but', 'pour être visibles des cyclistes'],
  ['si', 'le soleil revient', 'ils jouent dehors', 'condition', 'en cas de retour du soleil'],
  ['si', 'le car est en retard', 'les élèves attendent sous le préau', 'condition', 'en cas de retard du car'],
  ['si', 'le terrain est sec', 'nous faisons le match', 'condition', 'sur un terrain sec'],
  ['si', 'ton lacet se défait', 'tu t’arrêtes', 'condition', 'en cas de lacet défait'],
  ['si', 'le livre est disponible', 'elle le réserve', 'condition', 'en cas de disponibilité du livre'],
  ['si', 'le voyant reste rouge', 'Léo appelle la responsable', 'condition', 'en cas de voyant rouge'],
  ['si', 'le refuge est ouvert', 'nous prenons une soupe', 'condition', 'en cas d’ouverture du refuge'],
  ['si', 'la rivière monte', 'le gardien ferme le chemin', 'condition', 'en cas de crue'],
  ['à condition que', 'les parents signent', 'les élèves partent en sortie', 'condition', 'avec l’accord écrit des parents'],
  ['si', 'la lumière baisse', 'j’allume ma lampe', 'condition', 'en cas de faible lumière'],
  ['bien que', 'le vent soit fort', 'ils jouent au bord du lac', 'opposition', 'malgré le vent'],
  ['même si', 'le chemin est raide', 'nous montons jusqu’au col', 'opposition', 'malgré la pente'],
  ['bien que', 'le train soit en retard', 'les voyageurs gardent leur calme', 'opposition', 'malgré le retard du train'],
  ['même si', 'la valise est lourde', 'Malo la porte seul', 'opposition', 'malgré le poids de la valise'],
  ['bien que', 'la nuit soit froide', 'nous dormons sous la tente', 'opposition', 'malgré le froid de la nuit'],
  ['même si', 'le bus est plein', 'les amis montent à bord', 'opposition', 'malgré la foule dans le bus'],
  ['bien que', 'la cour soit petite', 'on y joue au ballon', 'opposition', 'malgré la petite taille de la cour'],
  ['même si', 'le papier est froissé', 'je l’utilise', 'opposition', 'malgré le papier froissé'],
  ['bien que', 'le jardin soit sec', 'les plantes fleurissent', 'opposition', 'malgré la sécheresse du jardin'],
  ['même si', 'le sol est glissant', 'elle avance', 'opposition', 'malgré le sol glissant'],
]

const mainVerbs = ['entrent', 'repart', 'rentre', 'passons', 'attendent', 'distribue', 'ranges', 'relève', 'devient', 'montons',
  'prenons', 'change', 'répètent', 'sortez', 'reste', 'recharge', 'restent', 'attend', 'porte', 'ferme',
  'avançons', 'ferme', 'ouvre', 'posons', 'donne', 'ferme', 'baissent', 'parle', 'tires', 'portons',
  'jouent', 'attendent', 'faisons', 't’arrêtes', 'réserve', 'appelle', 'prenons', 'ferme', 'partent', 'allume',
  'jouent', 'montons', 'gardent', 'porte', 'dormons', 'montent', 'joue', 'utilise', 'fleurissent', 'avance']

export const subordinateRows = clauses.map(([intro, rest, main, value, substitute], index) => {
  const clause = `${intro} ${rest}`
  const initial = !['parce que', 'afin que', 'à condition que'].includes(intro)
  return {
    intro, rest, clause, main: capital(main) + '.', mainVerb: mainVerbs[index]!, value, substitute,
    sentence: initial ? `${capital(clause)}, ${main}.` : `${capital(main)} ${clause}.`,
    moved: initial ? `${capital(main)} ${clause}.` : `${capital(clause)}, ${main}.`,
    replaced: `${capital(substitute)}, ${main}.`,
  }
})

const adverbialComplements = [
  ['en silence', 'manière'], ['hier', 'temps'], ['à côté du préau', 'lieu'],
  ['avec soin', 'manière'], ['la semaine prochaine', 'temps'], ['au fond de la salle', 'lieu'],
  ['à voix basse', 'manière'], ['ce matin', 'temps'], ['ailleurs', 'lieu'],
  ['avec patience', 'manière'], ['au lever du jour', 'temps'], ['dehors', 'lieu'],
  ['sans bruit', 'manière'], ['bientôt', 'temps'], ['sous le grand toit', 'lieu'],
  ['avec attention', 'manière'], ['à midi', 'temps'], ['près du portail', 'lieu'],
  ['lentement', 'manière'], ['tous les mardis', 'temps'], ['à l’intérieur', 'lieu'],
  ['à toute vitesse', 'manière'], ['plus tard', 'temps'], ['derrière le mur', 'lieu'],
  ['avec précaution', 'manière'],
] as const

export const advancedCircumstances = developedAnalysis.map((row, index) => {
  const [adjunct, value] = index < 25 ? adverbialComplements[index]! : [subordinateRows[index - 25]!.clause, subordinateRows[index - 25]!.value]
  if (index >= 25 || !['temps', 'lieu', 'manière'].includes(value)) {
    const source = subordinateRows[index - 25]!
    return { ...row, adjunct: source.clause, sentence: source.sentence, core: source.main,
      moved: source.moved, className: 'Phrase subordonnée', value: source.value }
  }
  const sentence = `${capital(adjunct)}, ${row.subject} ${row.group}.`
  const moved = `${row.core.slice(0, -1)} ${adjunct}.`
  const className = /^[aàde]|^sous|^près|^sans|^avec/u.test(adjunct) && / /u.test(adjunct) &&
    !/^(?:ce |la |tous )/u.test(adjunct) ? 'Groupe avec préposition'
    : /^(?:ce |la |tous )/u.test(adjunct) ? 'Groupe nominal' : 'Adverbe'
  return { ...row, adjunct, sentence, moved, className, value }
})

type Row = (typeof simpleAnalysis)[number]
export function directPronoun(object: string) {
  if (/^(?:les |mes |tes |ses |nos |vos |leurs |ces )/u.test(object)) return 'les'
  if (/^(?:la |sa |ma |ta |cette |une )/u.test(object) || object === 'son amie') return 'la'
  if (/^(?:des |de la )/u.test(object)) return 'en'
  return 'le'
}

function pronominalize(row: Row, target: string, pronoun: string, suffix = '') {
  const remaining = row.complements.filter(text => text !== target).join(' ')
  const elided = /^(?:le|la)$/u.test(pronoun) && /^[aàâäeéèêëiîïoôöuùûüyœ]/iu.test(row.verb)
  const joined = elided ? 'l’' + row.verb
    : /^(se |s’|te |t’)/u.test(row.verb) && /^(y|en)$/u.test(pronoun)
      ? (row.verb.startsWith('s') ? 's’' : 't’') + pronoun + ' ' + row.verb.replace(/^(se |s’|te |t’)/u, '')
      : `${pronoun} ${row.verb}`
  return {
    ...row, target, shortPronoun: elided ? 'l’' : pronoun,
    replaced: `${capital(row.subject)} ${[joined, suffix, remaining, row.adjunct].filter(Boolean).join(' ')}.`,
  }
}

const directRows = [...simpleAnalysis.slice(0, 40), ...developedAnalysis.slice(0, 10)]
export const directPronominal = directRows.map(row => {
  const cv = row.complements[0]!
  const quantity = /^(un|une) /u.exec(cv)?.[1]
  return pronominalize(row, cv, quantity ? 'en' : directPronoun(cv), quantity ?? '')
})

const receiverRows = developedAnalysis.slice(0, 25)
const indirectRows = [...developedAnalysis.slice(40), ...simpleAnalysis.slice(40)]
const extraIndirect = [
  ['les secouristes', 'ils', 'demandent', 'des nouvelles', 'ce matin', 'temps', 'aux proches'],
  ['la couturière', 'elle', 'vend', 'un manteau', 'dans son atelier', 'lieu', 'à un client'],
  ['le guide', 'il', 'explique', 'le règlement', 'avant la visite', 'temps', 'aux touristes'],
  ['les jeunes chefs', 'ils', 'montrent', 'les recettes', 'dans le réfectoire', 'lieu', 'aux parents'],
  ['deux enfants', 'ils', 'rapportent', 'le ballon', 'après la pause', 'temps', 'à leur amie'],
] as const

export const indirectPronominal = [
  ...receiverRows.map(row => pronominalize(row, row.complements[1]!, row.complements[1]!.startsWith('aux ') ? 'leur' : 'lui')),
  ...indirectRows.map(row => {
    const cv = row.complements[0]!
    if (cv === 'à leur amie') return { ...row, target: cv, shortPronoun: 'elle', replaced: 'Elles pensent à elle ce matin.' }
    const pronoun = /^(?:de |du |des )/u.test(cv) ? 'en' : /téléphone|appartient/u.test(row.verb) ? 'lui' : 'y'
    return pronominalize(row, cv, pronoun)
  }),
  ...extraIndirect.map(([subject, pronoun, verb, object, adjunct, circumstance, receiver]) => {
    const group = `${verb} ${object} ${receiver}`
    const core = `${capital(subject)} ${group}.`
    return pronominalize({
      subject, pronoun, verb, group, complements: [object, receiver], adjunct, circumstance,
      form: 'Groupe nominal', core, sentence: `${core.slice(0, -1)} ${adjunct}.`,
      moved: `${capital(adjunct)}, ${subject} ${group}.`, pronounSentence: `${capital(pronoun)} ${group} ${adjunct}.`,
    }, receiver, receiver.startsWith('aux ') ? 'leur' : 'lui')
  }),
]

export const mixedPronominal = directPronominal.map((row, index) => index % 2 === 0 ? row : indirectPronominal[index]!)

export const grammaticalFunctions = ['Sujet', 'Complément de verbe', 'Complément de phrase', 'Attribut du sujet']
export const cvClasses = ['Groupe nominal', 'Groupe avec préposition', 'Pronom personnel']
export const cpClasses = ['Groupe nominal', 'Groupe avec préposition', 'Adverbe', 'Phrase subordonnée']
export function groupClass(group: string) {
  return complementForm(group) === 'Groupe avec préposition' ? cvClasses[1]! : cvClasses[0]!
}
