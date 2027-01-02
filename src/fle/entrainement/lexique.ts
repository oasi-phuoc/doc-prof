import { greetingPhrases } from '../salutations'
import { feminine, libelleMot } from '../vocabulaire/articles'
import type { Word } from '../dossier/parcours'
import { accordEntries } from '../enchante/accords'
import { syllabifyFr } from '@/francais/soutien/syllabify-fr'
import { familyPairs } from './famille'
import entries from './mots.json'
import entriesA2 from './mots-a2.json'
import complements from './complements.json'

// Découpages contrôlés pour la lecture et la reconstruction écrite.
const syllables = new Map((
  'des-sus des-sous der-rière bou-clés fri-sés châ-tains spor-tif gé-né-reux ser-viable at-ten-tif ' +
  'al-ler ap-pa-reil ar-rêt as-su-rance at-tente au-dio bi-blio-thèque bil-lets chauf-feur chaus-sée es-sa-yage ' +
  'mail-lot pa-res-seux pas-sage ra-dio-gra-phie re-pas-ser tra-vail-leur vais-selle vio-let pa-ys U-S-B ' +
  'bal-lon mé-de-cin ta-xi mi-xeur sa-xo-phone par-rain mar-raine ' +
  'na-tio-na-li-té pro-fes-sion passe-port pa-rents ju-meaux poi-gnet mon-naie té-lé-com-mande tic-ket bil-let fer-ry com-mode cuil-lère cas-se-role as-siette ya-ourt pro-me-nade ' +
  'bil-lard puz-zle bat-te-rie ac-cor-dé-on piz-za ad-di-tion ta-blier hoc-key trot-ti-nette bouil-lotte cous-sin pan-neau ' +
  'col-line brouil-lard ten-nis ran-don-née des-sin al-ler-gie li-mo-nade ci-tron-nade vio-let mar-ron ma-riés sand-wich crois-sant son-nette vil-lage as-cen-seur im-meuble ap-par-te-ment pa-vil-lon ter-rasse bouil-loire ' +
  'ser-ru-rier ser-rure in-ter-rup-teur tu-yau pous-sette chif-fon les-sive pois-son clas-seur dic-tion-naire cour-riel ' +
  'col-lègues col-lier chaus-sures al-liances bon-net des-sert brioche bat-teur or-don-nance pom-made bles-sure pis-cine ' +
  'car-re-four trot-toir ar-ri-vée cor-res-pon-dance tun-nel vo-ya-geur gym-nase dé-part ' +
  'dos-sier at-tes-ta-tion porte-feuille an-ni-ver-saire ca-len-drier an-née pâ-tis-sier cais-sier coif-feur ré-cep-tion-niste ' +
  'Liech-ten-stein Rus-sie bon-jour bon-soir re-voir mon-sieur ma-dame mer-ci ma-tin ' +
  'I-ta-lie Es-pagne Por-tu-gal Al-le-magne Bel-gique Ma-roc Tu-ni-sie Al-gé-rie Ca-na-da Ja-pon Bré-sil Sé-né-gal ' +
  'Tur-quie U-kraine Li-ban Me-xique Af-gha-nis-tan Al-ba-nie Au-triche Bang-la-desh Ca-me-roun Co-lom-bie Cro-a-tie ' +
  'Da-ne-mark É-ry-thrée I-rak I-ran Ir-lande Ko-so-vo Ma-li Ni-ge-ria Nor-vège Pa-kis-tan Phi-lip-pines Po-logne ' +
  'Rou-ma-nie So-ma-lie Sou-dan Sy-rie Viet-nam É-thio-pie'
).split(' ').map(s => [s.replaceAll('-',''),s.split('-')]))

// Conserver l’orthographe dans chaque tuile, y compris les élisions et les traits d’union.
export function oralParts(text:string) {
  return text.split(' ').flatMap(word=>word.split(/(?<=-)/).flatMap(piece=>{
    const [,elision,stem,hyphen] = piece.match(/^((?:[^’']+[’'])?)(.*?)(-?)$/)!
    const parts = syllables.get(stem) ?? syllables.get(stem.toLowerCase()) ?? syllabifyFr(stem)
    if (!parts.length || parts.join('').toLowerCase()!==stem.toLowerCase()) return [piece]
    let offset = 0
    return parts.map((part,i)=>{
      const start = offset
      offset += part.length
      return (i===0 ? elision : '') + stem.slice(start,offset) + (i===parts.length-1 ? hyphen : '')
    })
  }))
}

const meanings = new Map(Object.entries({ ...entries, ...entriesA2, ...complements }))
const countries = [
  ...accordEntries('nationalites'),
  {word:'le Liechtenstein',masculine:'liechtensteinois',feminine:'liechtensteinoise'},
  {word:'la Russie',masculine:'russe',feminine:'russe'},
]
const pairs = [
  ...accordEntries('metiers'),
  ...['chauffeur/chauffeuse','couturier/couturière','serrurier/serrurière','technicien/technicienne','pharmacien/pharmacienne',
    'chanteur/chanteuse','danseur/danseuse','acteur/actrice','photographe','médecin','urgentiste',
    'joyeux/joyeuse','paresseux/paresseuse','méchant/méchante','petit/petite','grand/grande','blond/blonde','brun/brune','jeune','malade','turquoise','kaki','content/contente','triste','gris/grise','rose','violet/violette','beige','marron','poli/polie','impoli/impolie','patient/patiente','impatient/impatiente','calme','gentil/gentille',
    'sociable','timide','travailleur/travailleuse','nerveux/nerveuse','rouge','bleu/bleue','jaune',
    'vert/verte','noir/noire','blanc/blanche','célibataire','fiancé/fiancée','marié/mariée','veuf/veuve','seul/seule','séparé/séparée','divorcé/divorcée',
    'voisin/voisine','cousin/cousine','ami/amie','voyageur/voyageuse','journaliste','secrétaire','élève','collègue',
  ].map(pair => {
    const [masculine, feminine = masculine] = pair.split('/')
    return { masculine, feminine }
  }),
]
const either = new Set(['artiste','enfant','élève','urgentiste','collègues','après-midi'])
const mass = new Set('eau bruit silence colle satin coton nylon plastique dentelle viande mayonnaise moutarde ketchup thon huile ail vinaigre sel poivre sang shampoing argile céramique gouache vaisselle miel fromage bois givre grêle colle papier raisin peinture neige musique lessive dentifrice lait riz soupe confiture pain chocolat grenadine café sucre jambon beurre farine crème coton cuir laine soie velours caoutchouc pluie vent brouillard'.split(' ').concat(['jus d’orange','eau gazeuse','café au lait','thé glacé','fromage de chèvre','crème solaire','thé','chocolat chaud','citronnade','limonade']))
const noNumber = new Set(['amour','colère','crépuscule','minuit','recyclage','presse','épargne','respiration','concentration','salsa','calme','matériel','monnaie','pâtes','lunettes','ciseaux','lecture','couture','jardinage','tricot','bricolage','photographie','cyclisme','gymnastique','boxe','hockey','basketball','rugby','karaté','parents','grands-parents','toilettes','lunettes de soleil','devoirs','béquilles','midi','poste','mairie','toux','grippe','fièvre','nausée','douane','sécurité','natation','tennis','escalade','yoga','football','judo','patinage','ciel couvert'])
const numbers = new Map([
  ['parents','parent'],['grands-parents','grand-parent'],['petits-enfants','petit-enfant'],
  ['bottes','botte'],['chaussettes','chaussette'],['sandales','sandale'],['lèvres','lèvre'],
  ['gouttes','goutte'],['mouchoirs','mouchoir'],['heures supplémentaires','heure supplémentaire'],
  ['chaussures de sécurité','chaussure de sécurité'],['frites','frite'],['cheveux','cheveu'],['yeux','œil'],['jumeaux','jumeau'],['gants','gant'],['chaussures','chaussure'],
  ['baskets','basket'],['cousins','cousin'],['mariés','marié'],['voisins','voisin'],['collègues','collègue'],
  ['souvenirs','souvenir'],['alliances','alliance'],['produits ménagers','produit ménager'],
  ['boucles d’oreilles','boucle d’oreille'],['billets de spectacle','billet de spectacle'],
])
const irregular = new Map([
  ['bijou','bijoux'],['métal','métaux'],['tribunal','tribunaux'],
  ['petit-fils','petits-fils'], ['petite-fille','petites-filles'], ['petit ami','petits amis'],
  ['beau-frère','beaux-frères'], ['belle-sœur','belles-sœurs'], ['beau-père','beaux-pères'],
  ['belle-mère','belles-mères'], ['belle-fille','belles-filles'], ['belle-famille','belles-familles'],
  ['terminal de paiement','terminaux de paiement'],['bail','baux'],['signal','signaux'],
  ['gâteau','gâteaux'],['lieu','lieux'],['neveu','neveux'],['vœu','vœux'],['jeu','jeux'],
  ['tuyau','tuyaux'],['cheval','chevaux'],['arc-en-ciel','arcs-en-ciel'],['mal de tête','maux de tête'],['mal de ventre','maux de ventre'],
  ['week-end','week-ends'],['pique-nique','pique-niques'],['sous-sol','sous-sols'],['rez-de-chaussée','rez-de-chaussée'],
  ['lave-linge','lave-linge'],['lave-vaisselle','lave-vaisselle'],['sèche-linge','sèche-linge'],['micro-ondes','micro-ondes'],
  ['grille-pain','grille-pain'],['chauffe-eau','chauffe-eau'],['porte-monnaie','porte-monnaie'],['tee-shirt','tee-shirts'],
  ['petit déjeuner','petits déjeuners'],['gel douche','gels douche'],['salle informatique','salles informatiques'],
  ['emploi du temps','emplois du temps'],['centre-ville','centres-villes'],['rond-point','ronds-points'],
  ['aller-retour','allers-retours'],['station-service','stations-service'],['demi-pension','demi-pensions'],
  ['jeu de cartes','jeux de cartes'],['jeu de société','jeux de société'],['chou','choux'],['journal','journaux'],['caisse enregistreuse','caisses enregistreuses'],['carte bancaire','cartes bancaires'],
  ['casque audio','casques audio'],['appareil photo','appareils photo'],['piste cyclable','pistes cyclables'],
  ['pension complète','pensions complètes'],['automate à billets','automates à billets'],['œil','yeux'],['genou','genoux'],['travail','travaux'],['grand-père','grands-pères'],['grand-mère','grands-mères'],
  ['salle de bains','salles de bains'],['salle à manger','salles à manger'],['boîte aux lettres','boîtes aux lettres'],
  ['langue parlée','langues parlées'],['pays d’origine','pays d’origine'],
  ['nom de famille','noms de famille'],['numéro de téléphone','numéros de téléphone'],
  ['carte d’identité','cartes d’identité'],['carte d’étudiant','cartes d’étudiant'],['permis de séjour','permis de séjour'],
  ['feuille de papier','feuilles de papier'],['salle de classe','salles de classe'],['chauffeur de bus','chauffeurs de bus'],
  ['employé de bureau','employés de bureau'],['aide-soignante','aides-soignantes'],['rendez-vous','rendez-vous'],
  ['terminal','terminaux'],['hôpital','hôpitaux'],['festival','festivals'],['nez','nez'],['feu rouge','feux rouges'],
  ['chambre double','chambres doubles'],['chambre simple','chambres simples'],['visite guidée','visites guidées'],
  ['téléphone portable','téléphones portables'],['ordinateur portable','ordinateurs portables'],['tableau blanc','tableaux blancs'],
  ['carte journalière','cartes journalières'],['passage piéton','passages piétons'],['salade composée','salades composées'],
])
function plural(noun: string) {
  if (irregular.has(noun)) return irregular.get(noun)
  if (noun.includes('-')) return undefined
  const [first, ...tail] = noun.split(' ')
  if (tail.length && !/^(de$|d’|à$|au$|USB$|en$)/.test(tail[0])) return undefined
  const suffix = /[sxz]$/.test(first) ? '' : /eau$/.test(first) ? 'x' : 's'
  return [first + suffix,...tail].join(' ')
}

export const vowel = /[aeiouyàâéèêëïîôöùûüœ]/i
const elide = (s: string) => /^(?:y(?!aourt|oga)|[aeiouàâéèêëïîôöùûüœ]|h(?!all|ameau|angar|arpe|amster|aut-|ockey|ublot))/.test(s.toLowerCase())
export function describe(w: Word) {
  const country = countries.find(e => e.word === w.word)
  const entry = meanings.get(w.word)
  const known = country || entry
  const label = w.literal ? w.word : libelleMot(w.word).split(' / ')[0]
  const prefix = !w.literal && known && label !== 'une heure' && label.match(/^(?:l’|(?:le|la|les|un|une|des) )/)?.[0] || ''
  const bare = label.slice(prefix.length)
  const many = prefix === 'les ' || prefix === 'des '
  const one = many ? numbers.get(bare) : bare
  const pair = country ?? familyPairs.get(w.word) ?? (w.feminine ? {masculine:w.word,feminine:w.feminine} : known && pairs.find(p => p.masculine === one || p.feminine === one))
  const job = !prefix && pair && ['couturière','mécanicien','vendeuse','boulanger','infirmière','jardinier'].includes(bare)
  const noun = !!prefix || job
  const female = /^(la|une) /.test(prefix) || (prefix === 'l’' && (feminine.has(bare) || bare === 'avoine' || bare === 'hygiène' || bare === 'eau gazeuse' || bare === 'aire de repos')) ||
    (many && ['bottes','charges','chaussettes','chaussures de sécurité','chips','céréales','espèces','gouttes','heures supplémentaires','lèvres','sandales','urgences','vacances','pâtes','lunettes','frites','chaussures','baskets','alliances','boucles d’oreilles','lunettes de soleil','béquilles','toilettes','Philippines'].includes(bare)) ||
    (job && pair?.feminine === bare)
  const gender = !noun || either.has(bare) ? '' : female ? 'féminin' : 'masculin'
  const definite = !noun ? '' : many ? 'les ' : elide(bare) ? 'l’' : female ? 'la ' : 'le '
  const indefinite = !noun || country || mass.has(bare) || noNumber.has(bare) || (!gender && prefix === 'l’') ? ''
    : many ? 'des ' : female ? 'une ' : 'un '
  const partitive = known && mass.has(bare) ? (elide(bare) ? 'de l’' : female ? 'de la ' : 'du ') : ''
  const several = noun && one && !mass.has(bare) && !noNumber.has(bare) && !country ? many ? bare : plural(one) : undefined
  const singular = several && one ? (elide(one) ? 'l’' : female ? 'la ' : 'le ') + one : ''
  const gloss = w.definition || w.question?.trim() || (w.literal && w.clue) || (country ? 'Pays d’une personne de nationalité ' + country.feminine : entry?.[0] ?? w.clue)
  const phrase = w.example ?? (w.literal && greetingPhrases[w.word] ? greetingPhrases[w.word][0] : country ? 'Je suis ' + country.masculine + '. Mon pays, c’est ' + prefix + '~.' : entry?.[1])
  const pieces = oralParts(bare)
  const parts = pieces.length > 1 && pieces.join('') === bare.replaceAll(' ','') ? pieces : []
  return { ...w, label, bare, prefix, gloss, phrase, parts, gender, definite, indefinite, partitive, pair,
    singular, plural: several ? 'les ' + several : '' }
}
export type Card = ReturnType<typeof describe>

// La fiche « Les mots en situation » et l’exercice donnent le même indice.
export function definition(card:Card) {
  const text = card.gloss ?? card.note ?? card.clue ?? ''
  return text.trim().split(/(?<=[.!?])\s+|\s+·\s+/)[0].replace(/([^.!?])$/,'$1.')
}
