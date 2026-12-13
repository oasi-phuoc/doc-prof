import { capital, choice, copy, selectLabel } from './bank'
import { classBank, classes, grammarOptions, initialPreposition, prepGroups, prepPrompt,
  sortWords, identifyWord, nounComplementRule, pronounRule } from './classes'
import { directPronominal, indirectPronominal, mixedPronominal, relatives } from './developed'
import { replaceCv } from './fonctions-avancees'
import { articleNoun, developedNominals, simpleNominals } from './nominals'
import { developedAnalysis, simpleAnalysis } from './sentences'

const relRule = 'La relative est introduite par un pronom relatif. Elle précise un nom.'
const gnRule = 'Cherchez d’abord le nom principal et son déterminant.'

const extraRelatives = [
  ['le village', 'où', 'tu habites', 'est près du lac', 'Tu habites dans ce village.'],
  ['le chien', 'dont', 'nous parlons', 'est chez ma tante', 'Nous parlons de ce chien.'],
  ['la salle', 'où', 'on chante', 'est à l’étage', 'On chante dans cette salle.'],
  ['le projet', 'dont', 'vous discutez', 'concerne le quartier', 'Vous discutez de ce projet.'],
  ['la saison', 'où', 'la neige fond', 'arrive bientôt', 'La neige fond pendant cette saison.'],
  ['le cahier', 'dont', 'il a besoin', 'est dans le tiroir', 'Il a besoin de ce cahier.'],
  ['le refuge', 'où', 'les jeunes dorment', 'se trouve près du col', 'Les jeunes dorment dans ce refuge.'],
  ['la valise', 'dont', 'tu parles', 'est vide', 'Tu parles de cette valise.'],
  ['le jour', 'où', 'les élèves partent', 'est un lundi', 'Les élèves partent ce jour-là.'],
  ['la course', 'dont', 'elle rêve', 'a lieu à Sion', 'Elle rêve de cette course.'],
  ['le parc', 'où', 'on joue au ballon', 'ferme à dix-huit heures', 'On joue au ballon dans ce parc.'],
  ['le livre', 'dont', 'on se souvient', 'est épuisé', 'On se souvient de ce livre.'],
  ['la rue', 'où', 'j’attends le bus', 'est étroite', 'J’attends le bus dans cette rue.'],
  ['la lampe', 'dont', 'il se sert', 'reste dans le placard', 'Il se sert de cette lampe.'],
  ['le soir', 'où', 'la neige est arrivée', 'était très froid', 'La neige est arrivée ce soir-là.'],
  ['les voiles', 'dont', 'tu as besoin', 'sont déjà sèches', 'Tu as besoin de ces voiles.'],
  ['le chemin', 'où', 'vous marchez', 'monte vers la forêt', 'Vous marchez sur ce chemin.'],
  ['l’amie', 'dont', 'tu te souviens', 'habite maintenant à Fribourg', 'Tu te souviens de cette amie.'],
  ['le musée', 'où', 'elle travaille', 'présente des photos', 'Elle travaille dans ce musée.'],
  ['le lac', 'dont', 'Nora parle', 'se trouve dans le Jura', 'Nora parle de ce lac.'],
  ['la table', 'où', 'vous déposez les sacs', 'est en bois', 'Vous déposez les sacs sur cette table.'],
  ['les plantes', 'dont', 'elle s’occupe', 'grandissent vite', 'Elle s’occupe de ces plantes.'],
  ['l’atelier', 'où', 'mon voisin peint', 'donne sur la cour', 'Mon voisin peint dans cet atelier.'],
  ['le match', 'dont', 'ils reparlent', 'a duré deux heures', 'Ils reparlent de ce match.'],
  ['la ferme', 'où', 'nous achetons le lait', 'est au bout du village', 'Nous achetons le lait dans cette ferme.'],
] as const

export const widerRelatives = [...relatives.slice(0, 25), ...extraRelatives.map(([noun, pronoun, tail, main, second]) => ({
  noun, pronoun, tail, main, second, relative: `${pronoun} ${tail}`,
  sentence: `${capital(noun)} ${pronoun} ${tail} ${main}.`,
  first: `${capital(noun)} ${main}.`,
  gap: `${capital(noun)} ___ ${tail} ${main}.`,
}))]

function relativesFor(year: '7H' | '8H') {
  const rows = year === '7H' ? relatives : widerRelatives
  const words = year === '7H' ? ['qui', 'que', 'qu’'] : ['qui', 'que', 'qu’', 'dont', 'où']
  return [
    classBank(year, 'relative', 'reperer', year === '7H' ? 'Repérer la phrase relative' : 'Repérer la phrase relative et son antécédent',
      year === '7H' ? 'Recopiez la relative.\nIndiquez le pronom relatif.' : 'Recopiez la relative.\nIndiquez le nom qu’elle précise.',
      'transform', rows.map(row => copy(row.sentence, '', `${row.relative} · ${year === '7H' ? row.pronoun : row.noun}`, relRule))),
    classBank(year, 'relative', 'completer', 'Compléter avec un pronom relatif',
      'Lisez la phrase.\nCochez le pronom relatif qui convient.', 'choice',
      rows.map(row => choice(row.gap, row.pronoun, words, relRule))),
    classBank(year, 'relative', 'creer', 'Créer une phrase avec une relative',
      'Transformez les deux phrases en une seule.\nUtilisez un pronom relatif.', 'transform',
      rows.map(row => copy(`${row.first}\n${row.second}`, `Utilisez « ${row.pronoun} ».`, row.sentence, relRule, 2))),
  ]
}

const groupWithRelative = widerRelatives.map((row, index) => {
  const nominal = developedNominals[index]!
  if (index % 4 === 0) return { text: nominal.withAdjective, components: `déterminant « ${nominal.det} » · nom « ${nominal.noun} » · adjectif « ${nominal.adjective} »` }
  if (index % 4 === 1) return { text: nominal.withExtension, components: `déterminant « ${nominal.det} » · nom « ${nominal.noun} » · complément « ${nominal.extension} »` }
  return { text: `${row.noun} ${row.relative}`, components: `groupe de base « ${row.noun} » · relative « ${row.relative} »` }
})

const nominalSubjects = developedAnalysis.filter(row => row.pronoun !== row.subject)
const replaceSubjects = [...nominalSubjects, ...simpleAnalysis.filter(row => row.pronoun !== row.subject)].slice(0, 50)
function replaceSubject(row: (typeof replaceSubjects)[number]) {
  return copy(row.sentence, `Remplacez « ${row.subject} » par un pronom personnel.`, row.pronounSentence, pronounRule)
}

const antecedents = developedNominals.map((row, index) => {
  const subject = ['Mina', 'Léa', 'Samir', 'Eden', 'Nora'][index % 5]!
  const form = row.plural ? 'les' : row.feminine ? 'la' : 'le'
  const stage1 = `${subject} regarde ${row.expanded}.`
  const stage2 = index % 3 === 0 ? `${capital(row.pronoun)} ${row.plural ? 'restent' : 'reste'} dans le magasin.`
    : `${subject} ${form} ${index % 2 ? 'montre à sa sœur' : 'choisit'}.`
  return { row, stage1, stage2, pronoun: index % 3 === 0 ? row.pronoun : form, subject }
})

function pronominalActivities(year: '7H' | '8H') {
  const rows = year === '7H' ? antecedents : antecedents.slice().reverse()
  return [
    classBank(year, 'pronom', 'antecedent', 'Identifier ce que reprend le pronom personnel',
      'Lisez les deux phrases.\nRecopiez le groupe de mots que reprend le pronom indiqué.', 'transform',
      rows.map(({ row, stage1, stage2, pronoun }) => copy(`${stage1}\n${stage2}`,
        `Cherchez ce que reprend « ${pronoun} ».`, row.expanded, pronounRule))),
    classBank(year, 'pronom', 'det-ou-pronom', 'Distinguer le déterminant et le pronom personnel',
      'Lisez les deux phrases.\nIndiquez la classe du mot montré.', 'choice',
      rows.map(({ row, stage1, subject }, index) => {
        const det = row.plural ? 'les' : row.feminine && !row.vowel ? 'la' : !row.vowel ? 'le' : 'l’'
        const a = `${subject} regarde ${articleNoun(det, row.noun)}.`
        const b = `${subject} ${det.endsWith('’') ? 'l’observe' : det + ' montre'}.`
        const answer = index % 2 === 0 ? 'Déterminant' : 'Pronom personnel'
        return selectLabel(`${a}\n${b}\n${stage1 === a ? '' : 'Même objet dans les deux phrases.'}`,
          `« ${det} » dans la ${index % 2 === 0 ? 'première' : 'deuxième'} phrase`,
          answer, ['Déterminant', 'Pronom personnel'], 'Le déterminant accompagne un nom. Le pronom reprend un groupe de mots.')
      })),
    classBank(year, 'pronom', 'reperer', 'Repérer les pronoms personnels',
      'Recopiez les pronoms personnels dans la deuxième phrase.', 'transform',
      rows.map(({ stage1, stage2, pronoun }) => copy(`${stage1}\n${stage2}`, '', pronoun, pronounRule))),
  ]
}

export const classes7 = [
  ...relativesFor('7H'),
  classBank('7H', 'relative', 'remplacer', 'Remplacer une précision du nom par une relative',
    'Réécrivez le groupe.\nRemplacez l’adjectif par une relative qui commence par « qui ».', 'transform',
    developedNominals.map(row => copy(row.withAdjective, '', `${row.base} qui ${row.plural ? 'sont' : 'est'} ${row.adjective}`, relRule))),
  classBank('7H', 'gn', 'composants', 'Repérer le groupe nominal et nommer ses composants',
    'Recopiez le groupe nominal.\nNommez son nom et les autres composants.', 'transform',
    groupWithRelative.map(row => copy(row.text, '', row.components, gnRule, 2))),
  classBank('7H', 'complement-nom', 'reperer', 'Repérer le complément du nom',
    'Lisez le groupe.\nRecopiez les mots qui précisent le nom indiqué.', 'transform',
    developedNominals.map(row => copy(`${row.withAdjective} ${row.extension}`, `Repérez les précisions de « ${row.noun} ».`,
      `${row.adjective} · ${row.extension}`, nounComplementRule))),
  classBank('7H', 'pronom', 'sujet', 'Remplacer un groupe nominal sujet par un pronom',
    'Réécrivez la phrase.\nRemplacez le sujet indiqué par un pronom.', 'transform', replaceSubjects.map(replaceSubject)),
  classBank('7H', 'pronom', 'cv', 'Remplacer un groupe nominal complément de verbe par un pronom',
    'Réécrivez les phrases avec le pronom qui reprend le groupe indiqué.', 'transform', directPronominal.map(replaceCv)),
  classBank('7H', 'pronom', 'sujet-ou-cv', 'Remplacer un sujet ou un complément de verbe par un pronom',
    'Repérez les mots indiqués.\nRemplacez-les par un pronom.', 'transform',
    replaceSubjects.map((row, index) => index % 2 === 0 ? replaceSubject(row) : replaceCv({
      ...indirectPronominal[index]!, sentence: indirectPronominal[index]!.moved,
    }))),
  classBank('7H', 'pronom', 'completer', 'Compléter avec un pronom personnel',
    'Lisez la première phrase.\nChoisissez le pronom personnel qui reprend les mots indiqués.',
    'choice', antecedents.map(({ stage1, stage2, pronoun, row }, index) => {
      const text = stage2.replace(new RegExp(`\\b${pronoun}\\b`, 'iu'), '___')
      const answer = text.startsWith('___') ? capital(pronoun) : pronoun
      const choices = text.startsWith('___') ? ['Il', 'Elle', 'Ils', 'Elles'] : ['le', 'la', 'les', 'lui', 'leur']
      return choice(`${stage1}\nMot ou groupe repris : « ${row.expanded} ».\n${text}`, answer,
        grammarOptions(choices, answer, index, 4), pronounRule)
    })),
  ...pronominalActivities('7H'),
  classBank('7H', 'preposition', 'reperer', 'Distinguer les groupes avec et sans préposition',
    'Recopiez le groupe introduit par une préposition.\nIndiquez la préposition.', 'transform',
    prepGroups.map((group, index) => copy(`${group}   /   ${simpleNominals[index]!.expanded}`, '',
      `${group} · ${initialPreposition(group)}`, 'Une préposition relie ce groupe aux autres mots.'))),
  classBank('7H', 'revisions', 'classer', 'Classer et différencier les mots',
    'Regardez le mot indiqué.\nCochez sa classe.', 'choice',
    developedNominals.map((row, index) => index % 3 === 0 ? selectLabel(prepGroups[index]!, `Classe de « ${initialPreposition(prepGroups[index]!)} »`,
      'Préposition', classes, 'La préposition introduit un groupe.') : sortWords(row, index + 1))),
  classBank('7H', 'revisions', 'reperer', 'Repérer des classes grammaticales',
    'Lisez la consigne sous la phrase.', 'transform',
    developedNominals.map((row, index) => index % 3 === 0 ? copy(relatives[index]!.sentence, 'Recopiez le pronom relatif.',
      relatives[index]!.pronoun, relRule) : identifyWord(row, index + 1))),
]

const demoForms = ['celui', 'celle', 'ceux', 'celles']
const possForms = ['le mien', 'la mienne', 'les miens', 'les miennes']
const yourForms = ['le tien', 'la tienne', 'les tiens', 'les tiennes']
const hisForms = ['le sien', 'la sienne', 'les siens', 'les siennes']
const pronomFamilies = ['Personnel', 'Démonstratif', 'Possessif', 'Indéfini', 'Relatif', 'Interrogatif']

function demonstrative(row: (typeof developedNominals)[number]) {
  const answer = demoForms[row.agreement]!
  return choice(`Pour « ${row.expanded} »\nJe compare avec ___ de la vitrine.`, answer, demoForms,
    'Le pronom démonstratif s’accorde avec le nom repris.')
}

function possessive(row: (typeof developedNominals)[number], index: number) {
  const variants = [possForms, yourForms, hisForms][index % 3]!
  const whose = ['à moi', 'à toi', 'à Maya'][index % 3]!
  return choice(`Ces mots désignent ce qui est ${whose}.\n« ${row.expanded} » → ___`, variants[row.agreement]!, variants,
    'Le pronom possessif indique à qui appartient la chose et reprend le genre et le nombre du nom.')
}

const indefiniteExamples = [
  ['Personne', 'n’attend devant', 'Il n’y a personne.'], ['Chacun', 'choisit une place près de', 'Une place par personne.'],
  ['Quelqu’un', 'a posé un sac près de', 'Une personne dont le nom est inconnu.'], ['Certains', 'attendent près de', 'Une partie du groupe attend.'],
  ['Tous', 'sont arrivés près de', 'Tout le groupe est arrivé.'],
] as const

function indefinite(row: (typeof developedNominals)[number], index: number) {
  const [answer, body, cue] = indefiniteExamples[index % indefiniteExamples.length]!
  return choice(`Indice : ${cue}\n___ ${body} ${row.expanded}.`, answer,
    grammarOptions(indefiniteExamples.map(([word]) => word), answer, index, 4), 'Le pronom indéfini ne nomme pas une personne précise.')
}

function mixedPronoun(row: (typeof developedNominals)[number], index: number) {
  return [demonstrative, possessive, indefinite][index % 3]!(row, index)
}

export const pronounClassRows = developedNominals.map((row, index) => {
  const relative = widerRelatives[index]!
  const personal = antecedents[index]!
  return [
    { sentence: personal.stage1 + '\n' + personal.stage2, target: personal.pronoun, answer: pronomFamilies[0]! },
    { sentence: `Je compare ${row.base} avec ${demoForms[row.agreement]} de la vitrine.`, target: demoForms[row.agreement]!, answer: pronomFamilies[1]! },
    { sentence: `${capital(row.definite === 'l’' ? articleNoun(row.definite, row.noun) : row.base)} ${row.plural ? 'sont' : 'est'} ${possForms[row.agreement]}.`, target: possForms[row.agreement]!, answer: pronomFamilies[2]! },
    { sentence: `Chacun regarde ${row.base}.`, target: 'Chacun', answer: pronomFamilies[3]! },
    { sentence: relative.sentence, target: relative.pronoun, answer: pronomFamilies[4]! },
    { sentence: `Qui regarde ${row.base} ?`, target: 'Qui', answer: pronomFamilies[5]! },
  ]
})

export const pronoun8 = [
  classBank('8H', 'pronom', 'remplacer-gn', 'Remplacer un groupe nominal par un pronom personnel',
    'Réécrivez la phrase.\nRemplacez les mots indiqués par un pronom personnel.', 'transform',
    replaceSubjects.map((row, index) => index % 2 === 1 ? replaceSubject(row) : replaceCv(mixedPronominal[index]!))),
  ...pronominalActivities('8H'),
  classBank('8H', 'autres-pronoms', 'demonstratifs', 'Employer les pronoms démonstratifs',
    'Choisissez celui, celle, ceux ou celles.', 'choice', developedNominals.map(demonstrative)),
  classBank('8H', 'autres-pronoms', 'possessifs', 'Employer les pronoms possessifs',
    'Regardez quel nom est repris et à qui la chose appartient.\nCochez le pronom.', 'choice', developedNominals.map(possessive)),
  classBank('8H', 'autres-pronoms', 'indefinis', 'Employer les pronoms indéfinis',
    'Lisez l’indice.\nChoisissez le pronom indéfini qui convient.', 'choice', developedNominals.map(indefinite)),
  classBank('8H', 'autres-pronoms', 'completer', 'Compléter ou remplacer avec un pronom',
    'Choisissez le pronom qui convient au sens.', 'choice', simpleNominals.map(mixedPronoun)),
  classBank('8H', 'autres-pronoms', 'reperer', 'Repérer et classer les pronoms démonstratifs, possessifs et indéfinis',
    'Recopiez le pronom.\nIndiquez sa classe.', 'transform',
    pronounClassRows.map((group, index) => {
      const { sentence, target, answer } = group[1 + index % 3]!
      return copy(sentence, '', `${target} · ${answer.toLowerCase()}`, 'Le pronom remplace un nom ou un groupe de mots.')
    })),
]

export const relativeAndNoun8 = [
  ...relativesFor('8H'),
  classBank('8H', 'gn', 'composants', 'Repérer le nom principal et les composants du groupe nominal',
    'Recopiez le nom principal.\nRelevez les autres composants du groupe.', 'transform',
    groupWithRelative.map(row => copy(`Dans ce groupe : « ${row.text} »`, '', row.components, gnRule, 2))),
  classBank('8H', 'complement-nom', 'reperer', 'Repérer une précision du nom dans un groupe nominal',
    'Repérez les mots qui complètent le nom indiqué.', 'transform',
    widerRelatives.map((row, index) => index % 2 === 0
      ? copy(row.sentence, `Cherchez ce qui précise « ${row.noun} ».`, row.relative, relRule)
      : copy(developedNominals[index]!.withExtension, `Cherchez ce qui précise « ${developedNominals[index]!.noun} ».`,
        developedNominals[index]!.extension, nounComplementRule))),
  classBank('8H', 'complement-nom', 'remplacer', 'Remplacer un complément du nom par une autre précision',
    'Remplacez la précision indiquée.\nGardez le nom principal.', 'transform',
    developedNominals.map(row => copy(row.withExtension, `Remplacez « ${row.extension} » par le mot « ${row.adjective} ».`,
      row.withAdjective, nounComplementRule))),
  classBank('8H', 'preposition', 'reperer', 'Repérer et écrire les prépositions',
    'Lisez le groupe.\nÉcrivez la préposition en tête.', 'transform',
    prepGroups.map(group => copy(group, '', initialPreposition(group), 'La préposition ouvre ce groupe.'))),
  classBank('8H', 'revisions', 'classer', 'Classer et différencier les mots dans la commode',
    'Choisissez la classe du mot indiqué.', 'choice',
    developedNominals.map((row, index) => index % 3 === 0 ? prepPrompt(prepGroups[index]!, index) : sortWords(row, index + 2))),
  classBank('8H', 'revisions', 'reperer', 'Repérer des classes de mots dans les phrases',
    'Suivez la consigne sous la phrase.', 'transform',
    developedNominals.map((row, index) => index % 3 === 0 ? copy(widerRelatives[index]!.sentence,
      'Recopiez une relative.', widerRelatives[index]!.relative, relRule) : identifyWord(row, index + 2))),
]
