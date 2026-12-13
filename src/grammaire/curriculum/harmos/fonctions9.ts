import { capital, copy, selectLabel } from './bank'
import { grammarOptions } from './classes'
import { widerRelatives } from './classes-avancees'
import { baseCircumstances } from './circumstances9'
import { directPronominal, indirectPronominal } from './developed'
import { functionBank, parts } from './fonctions'
import { moreAttributes } from './fonctions-avancees'
import { developedNominals } from './nominals'
import { developedAnalysis } from './sentences'
import { voiceRows } from './verbs'

const direct = 'Complément de verbe direct'
const indirect = 'Complément de verbe indirect'
const attr = 'Attribut du sujet'
const answerTypes = [direct, indirect]
const objRule = 'Le groupe complète le verbe.'
const attrRule = 'L’attribut donne une information sur la personne ou la chose qu’il décrit.'
const adjectiveObject = developedNominals.map(row => ({
  phrase: `Je trouve ${row.base} ${row.adjective}.`, attribute: row.adjective, target: row.base,
  short: `Je ${row.plural ? 'les' : row.feminine ? 'la' : 'le'} trouve ${row.adjective}.`,
}))

const adjectiveComplements = [
  ['Lina est prête', 'à partir'], ['Samir est fier', 'de sa médaille'], ['Le magasin est proche', 'du stade'],
  ['Il est capable', 'de lire ce plan'], ['Mila est contente', 'de sa note'], ['La table est facile', 'à déplacer'],
  ['Le frère de Lina est fort', 'en calcul'], ['Cette soupe est riche', 'en légumes'], ['Le sac est plein', 'de courrier'],
  ['Lina est heureuse', 'de revoir sa sœur'], ['Ce plat est différent', 'du précédent'], ['L’élève est attentif', 'à la consigne'],
  ['Notre chalet est éloigné', 'de la route'], ['Cette boîte est utile', 'pour le rangement'], ['Le gymnase est ouvert', 'au public'],
  ['Malo est responsable', 'du matériel'], ['La trousse est semblable', 'à la mienne'], ['Nous sommes sûrs', 'du résultat'],
  ['Mina est sensible', 'au froid'], ['Nora est satisfaite', 'de son dessin'], ['Le chien est habitué', 'à la foule'],
  ['Je suis curieuse', 'de connaître l’histoire'], ['La serre est remplie', 'de plantes'], ['Elles sont absentes', 'du cours'],
  ['Vous êtes contents', 'de vos progrès'], ['Lina est surprise', 'par la nouvelle'], ['Cette ligne est parallèle', 'au mur'],
  ['Les enfants sont impatients', 'de partir'], ['Tu es libre', 'de choisir'], ['Ce terrain est propice', 'au jeu'],
  ['Cette boisson est agréable', 'à boire'], ['Le chef est prêt', 'pour le service'], ['Maëlle est inquiète', 'pour son chat'],
  ['Le livre est difficile', 'à comprendre'], ['La salle est accessible', 'aux visiteurs'], ['Ils sont ravis', 'de leur séjour'],
  ['Mon père est favorable', 'à cette idée'], ['La classe est intéressée', 'par les fossiles'],
  ['Eden est déçu', 'de son résultat'], ['La rue est fermée', 'aux voitures'], ['Mon amie est fière', 'de sa collection'],
  ['Ce sol est couvert', 'de feuilles'], ['Les enfants sont heureux', 'de cette surprise'], ['Cette planche est solide', 'malgré son âge'],
  ['Le gardien est chargé', 'de fermer le portail'], ['Cette salle est réservée', 'aux élèves'], ['La chaise est identique', 'à celle du bureau'],
  ['Tu es disponible', 'pour ce projet'], ['Nous sommes proches', 'de notre objectif'], ['Les plantes sont résistantes', 'au gel'],
] as const

const adverbModification = developedNominals.map((row, index) => {
  const act = developedAnalysis[index]!
  const kind = index % 3
  if (kind === 0) return { phrase: `${capital(row.base)} ${row.plural ? 'sont' : 'est'} très ${row.adjective}.`,
    word: 'très', target: row.adjective, answer: 'Adjectif' }
  if (kind === 1) return { phrase: `${capital(act.subject)} ${act.group}. Puis le temps passe trop vite.`,
    word: 'trop', target: 'vite', answer: 'Adverbe' }
  return { phrase: `${act.core}\n${capital(act.pronoun === 'je' ? 'j’ai' : act.pronoun === 'il' ? 'il a' : act.pronoun === 'elle' ? 'elle a'
    : act.pronoun === 'nous' ? 'nous avons' : act.pronoun === 'vous' ? 'vous avez' : act.pronoun === 'tu' ? 'tu as' : act.pronoun + ' ont')} beaucoup travaillé.`,
    word: 'beaucoup', target: 'travaillé', answer: 'Verbe' }
})

export const functions9 = [
  functionBank('9H', 'sujet', 'reperer', 'Repérer le sujet et préciser sa classe',
    'Recopiez le sujet.\nIndiquez s’il est un nom propre, un groupe nominal ou un pronom.', 'transform',
    developedAnalysis.map(row => copy(row.moved, '', `${row.subject} · ${row.form}`, 'Le sujet commande l’accord du verbe.'))),
  functionBank('9H', 'cv', 'direct', 'Repérer le complément de verbe direct',
    'Recopiez le complément de verbe direct.\nPosez la question « qui ? » ou « quoi ? » après le verbe.',
    'transform', directPronominal.map(row => copy(row.moved, '', row.target, objRule))),
  functionBank('9H', 'cv', 'indirect', 'Repérer le complément de verbe indirect',
    'Recopiez un complément de verbe indirect.\nCherchez le groupe qui dépend du verbe.',
    'transform', indirectPronominal.map(row => copy(row.moved, '', row.target,
      'Le complément indirect est introduit ici par une préposition.'))),
  functionBank('9H', 'cv', 'direct-indirect', 'Distinguer les compléments de verbe directs et indirects',
    'Regardez le complément indiqué.\nCochez sa fonction.', 'choice',
    directPronominal.map((row, index) => {
      const item = index % 2 === 0 ? row : indirectPronominal[index]!
      return selectLabel(item.sentence, `Fonction de « ${item.target} »`, answerTypes[index % 2]!, answerTypes, objRule)
    })),
  functionBank('9H', 'cp', 'lieu-temps-maniere', 'Repérer les compléments de lieu, de temps et de manière',
    'Lisez les mots indiqués.\nChoisissez la précision qu’ils apportent.', 'choice',
    baseCircumstances.map(row => selectLabel(row.sentence, `Valeur de « ${row.target} »`, row.value, ['lieu', 'temps', 'manière'],
      'Posez les questions « où ? », « quand ? » ou « comment ? ».'))),
  functionBank('9H', 'analyse', 'fonctions-base', 'Réviser les fonctions de base',
    'Repérez le sujet, le verbe et les compléments.\nPrécisez la fonction de chaque complément.', 'transform',
    developedAnalysis.map((row, index) => {
      const cv = index < 25 ? [['CVD', row.complements[0]!], ['CVI', row.complements[1]!]] as const
        : row.complements.length ? [['CVI', row.complements[0]!]] as const : []
      return copy(row.sentence, '', parts([['Sujet', row.subject], ['Verbe', row.verb], ...cv, [`CP (${row.circumstance})`, row.adjunct]]),
        'Un complément de phrase donne ici une indication de lieu ou de temps.', 2)
    })),
  functionBank('9H', 'attribut', 'sujet', 'Repérer l’attribut du sujet',
    'Recopiez l’attribut du sujet.\nIndiquez le sujet qu’il décrit.', 'transform',
    moreAttributes.map(row => copy(row.sentence, '', `${row.attribute} · ${row.subject}`, attrRule))),
  functionBank('9H', 'attribut', 'cvd', 'Repérer l’attribut du complément de verbe direct',
    'Recopiez le CVD.\nRecopiez l’attribut qui décrit ce complément.', 'transform',
    adjectiveObject.map(row => copy(row.phrase, '', parts([['CVD', row.target], ['Attribut', row.attribute]]), attrRule))),
  functionBank('9H', 'autres-fonctions', 'agent', 'Repérer le complément d’agent',
    'Lisez la phrase au passif.\nRecopiez le groupe qui indique qui fait l’action.', 'transform',
    voiceRows.map(row => copy(row.passive, '', row.agentGroup, 'Le complément d’agent commence souvent par « par ».'))),
  functionBank('9H', 'autres-fonctions', 'epithete-attribut', 'Distinguer l’épithète et l’attribut du sujet',
    'Regardez l’adjectif indiqué.\nIndiquez sa fonction.', 'choice', developedNominals.map((row, index) => {
      const associated = [row.withAdjective, moreAttributes[index]!.sentence][index % 2]!
      return selectLabel(associated, `Fonction de « ${row.adjective} »`, index % 2 === 0 ? 'Épithète' : attr, ['Épithète', attr],
        'L’épithète est dans le groupe du nom. L’attribut est lié au sujet par un verbe.')
    })),
  functionBank('9H', 'autres-fonctions', 'adjectif-cvd', 'Identifier l’adjectif attribut du CVD',
    'Remplacez le CVD par un pronom.\nGardez l’adjectif qui le décrit.', 'transform',
    adjectiveObject.map(row => copy(row.phrase, '', row.short,
      'L’attribut du CVD reste présent quand le complément devient un pronom.'))),
  functionBank('9H', 'autres-fonctions', 'relatif', 'Indiquer la fonction du pronom relatif',
    'Repérez le pronom relatif.\nIndiquez sa fonction dans la subordonnée.', 'choice', widerRelatives.map((row, index) => {
      const role = row.pronoun === 'qui' ? 'Sujet' : row.pronoun === 'dont' ? indirect :
        row.pronoun === 'où' ? 'Complément de lieu ou de temps' : direct
      return selectLabel(row.sentence, `Fonction de « ${row.pronoun} »`, role,
        grammarOptions(['Sujet', direct, indirect, 'Complément de lieu ou de temps'], role, index, 4),
        'Cherchez le rôle du pronom dans la subordonnée et le mot qu’il remplace.')
    })),
  functionBank('9H', 'autres-fonctions', 'adverbe-cp', 'Reconnaître l’adverbe comme complément de lieu, de temps ou de manière',
    'Le mot indiqué est un adverbe.\nCochez la précision qu’il ajoute.', 'choice',
    developedAnalysis.map((row, index) => {
      const words = [['hier', 'bientôt', 'maintenant', 'demain', 'parfois'],
        ['ici', 'là-bas', 'ailleurs', 'dehors', 'partout'], ['calmement', 'lentement', 'soigneusement', 'prudemment', 'rapidement']]
      const mode = index % 3
      const value = ['temps', 'lieu', 'manière'][mode]!
      const word = words[mode]![Math.floor(index / 3) % 5]!
      return selectLabel(`${row.core.slice(0, -1)} ${word}.`, `Valeur de « ${word} »`, value, ['temps', 'lieu', 'manière'],
        'L’adverbe donne une indication sur la situation.')
    })),
  functionBank('9H', 'autres-fonctions', 'adverbe-modificateur', 'Indiquer quel mot l’adverbe modifie',
    'Regardez l’adverbe indiqué.\nRecopiez le mot dont il modifie le sens.', 'transform',
    adverbModification.map(row => copy(row.phrase, `Quel mot « ${row.word} » précise-t-il ?`, row.target,
      `Cet adverbe modifie le sens d’un ${row.answer.toLowerCase()}.`))),
  functionBank('9H', 'autres-fonctions', 'complement-nom', 'Repérer le complément du nom',
    'Lisez le groupe nominal.\nRecopiez le complément du nom.', 'transform',
    developedNominals.map(row => copy(row.withExtension, `Repérez ce qui précise « ${row.noun} ».`, row.extension,
      'Le complément du nom ajoute une précision sur le nom.'))),
  functionBank('9H', 'autres-fonctions', 'complement-adjectif', 'Repérer le complément de l’adjectif',
    'Recopiez le groupe qui donne une précision sur l’adjectif.', 'transform',
    adjectiveComplements.map(([start, rest], index) => {
      const base = index === 43 ? 'La boîte est facile' : start
      const target = index === 43 ? 'à fermer' : rest
      return copy(`${base} ${target}.`, '', target, 'Le complément de l’adjectif dépend de l’adjectif.')
    })),
  functionBank('9H', 'autres-fonctions', 'nom-ou-adjectif', 'Distinguer le complément du nom et le complément de l’adjectif',
    'Regardez les mots indiqués.\nDites quel mot ils complètent.', 'choice',
    adjectiveComplements.map(([start, rest], index) => {
      const nominal = developedNominals[index]!
      const nominalGroup = index % 2 === 0
      return selectLabel(nominalGroup ? nominal.withExtension : index === 43 ? 'Ce vêtement est facile à laver.' : `${start} ${rest}.`,
        `Fonction de « ${nominalGroup ? nominal.extension : index === 43 ? 'à laver' : rest} »`,
        nominalGroup ? 'Complément du nom' : 'Complément de l’adjectif',
        ['Complément du nom', 'Complément de l’adjectif'], 'Cherchez si le groupe précise un nom ou un adjectif.')
    })),
]
