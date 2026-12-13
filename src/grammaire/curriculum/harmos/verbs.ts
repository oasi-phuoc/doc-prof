import { capital, copy, selectLabel } from './bank'
import { classBank } from './classes'
import { directPronominal } from './developed'
import { developedAnalysis, simpleAnalysis } from './sentences'
import { moreAttributes } from './fonctions-avancees'

const verbForms = [
  ['fermer', 'fermé'], ['plier', 'plié'], ['ramasser', 'ramassé'], ['dessiner', 'dessiné'], ['chercher', 'cherché'],
  ['prendre', 'pris'], ['lire', 'lu'], ['réparer', 'réparé'], ['arroser', 'arrosé'], ['porter', 'porté'],
  ['attraper', 'attrapé'], ['préparer', 'préparé'], ['distribuer', 'distribué'], ['gonfler', 'gonflé'], ['laver', 'lavé'],
  ['lancer', 'lancé'], ['copier', 'copié'], ['jouer', 'joué'], ['construire', 'construit'], ['promener', 'promené'],
  ['chercher', 'cherché'], ['compter', 'compté'], ['écouter', 'écouté'], ['ouvrir', 'ouvert'], ['remonter', 'remonté'],
  ['ranger', 'rangé'], ['choisir', 'choisi'], ['coller', 'collé'], ['saluer', 'salué'], ['partager', 'partagé'],
  ['nettoyer', 'nettoyé'], ['croiser', 'croisé'], ['planter', 'planté'], ['garder', 'gardé'], ['écouter', 'écouté'],
  ['choisir', 'choisi'], ['photographier', 'photographié'], ['découper', 'découpé'], ['poser', 'posé'], ['écrire', 'écrit'],
  ['montrer', 'montré'], ['écrire', 'écrit'], ['rendre', 'rendu'], ['confier', 'confié'], ['prêter', 'prêté'],
  ['annoncer', 'annoncé'], ['offrir', 'offert'], ['présenter', 'présenté'], ['envoyer', 'envoyé'], ['lire', 'lu'],
] as const
const tonic = { je: 'moi', tu: 'toi', il: 'lui', elle: 'elle', ils: 'eux', elles: 'elles', nous: 'nous', vous: 'vous' }

export const voiceRows = directPronominal.map((row, index) => {
  const [infinitive, participle] = verbForms[index]!
  const fm = /^(?:la |sa |ma |ta |cette |une |de la )/u.test(row.target) || ['son amie', 'les pommes', 'les plantes',
    'les chaises', 'les lettres', 'les clés', 'des fleurs', 'des cartes'].includes(row.target)
  const plural = /^(?:les |mes |tes |ses |nos |vos |leurs |ces |des )/u.test(row.target)
  const finished = participle + (fm && !participle.endsWith('e') ? 'e' : '') + (plural && !participle.endsWith('s') ? 's' : '')
  const agent = row.pronoun === row.subject ? tonic[row.pronoun] : row.subject
  const remaining = row.complements.filter(cv => cv !== row.target).join(' ')
  const continuation = [remaining, row.adjunct].filter(Boolean).join(' ')
  const verbBe = plural ? 'sont' : 'est'
  const group = `par ${agent}`
  return { ...row, infinitive, participle, agreement: finished, agent, agentGroup: group, plural, feminine: fm,
    passive: `${capital(row.target)} ${verbBe} ${finished} ${group} ${continuation}.`,
    passiveNoAgent: `${capital(row.target)} ${verbBe} ${finished} ${continuation}.`,
  }
})

const auxiliaries = { je: 'ai', tu: 'as', nous: 'avons', vous: 'avez', il: 'a', elle: 'a', ils: 'ont', elles: 'ont' }
const semi = { je: 'vais', tu: 'vas', nous: 'allons', vous: 'allez', il: 'va', elle: 'va', ils: 'vont', elles: 'vont' }
const moods = voiceRows.map((row, index) => {
  const helper = index % 2 === 0 ? auxiliaries[row.pronoun] : semi[row.pronoun]
  const verb = index % 2 === 0 ? row.participle : row.infinitive
  const elision = helper.startsWith('a') && row.subject === 'je'
  const phrase = `${elision ? 'J’' : capital(row.subject) + ' '}${helper} ${verb} ${row.complements.join(' ')}.`
  return {
    phrase, helper, full: `${helper} ${verb}`, answer: index % 2 === 0 ? 'Auxiliaire' : 'Semi-auxiliaire',
    explanation: index % 2 === 0 ? '« Avoir » avec le participe passé forme ici le passé composé.'
      : '« Aller » avec l’infinitif donne ici le futur proche.',
  }
})

const impersonal = [
  ['Il pleut depuis midi.', 'pleut'], ['Il neige près du col.', 'neige'], ['Il faut ranger les tables.', 'faut'],
  ['Il grêle sur la plaine.', 'grêle'], ['Il semble que le bus soit plein.', 'semble'],
  ['Il y avait trois bancs dans la cour.', 'avait'], ['Il arrive que la cloche sonne plus tôt.', 'arrive'],
  ['Il vente au bord du lac.', 'vente'], ['Il suffit de prendre une feuille.', 'suffit'],
  ['Il manque deux places pour le concert.', 'manque'], ['Il reste de la soupe.', 'reste'],
  ['Il paraît que le pont est réparé.', 'paraît'], ['Il gèle devant le refuge.', 'gèle'],
  ['Il convient de garder ce document.', 'convient'], ['Il est possible de traverser ici.', 'est'],
  ['Il se peut que le match soit annulé.', 'se peut'], ['Il est arrivé un accident hier.', 'est arrivé'],
  ['Il est facile de trouver la gare.', 'est'], ['Il est utile de conserver son ticket.', 'est'],
  ['Il s’agit de choisir un nouveau livre.', 's’agit'], ['Il faut encore attendre cinq minutes.', 'faut'],
  ['Il n’y a plus de pain.', 'a'], ['Il faisait froid hier soir.', 'faisait'],
  ['Il importe de vérifier les freins.', 'importe'], ['Il court un bruit dans la classe.', 'court'],
] as const

const reflexive = [
  ['Léa se lave avant le repas.', 'se lave'], ['Tu te réveilles tôt.', 'te réveilles'],
  ['Nous nous habillons dans le vestiaire.', 'nous habillons'], ['Vous vous souvenez du match.', 'vous souvenez'],
  ['Ils se promènent près du lac.', 'se promènent'], ['Elles se reposent sous le préau.', 'se reposent'],
  ['Je m’ennuie dans la salle vide.', 'm’ennuie'], ['Le hérisson se cache sous les feuilles.', 'se cache'],
  ['Mina s’assoit devant le tableau.', 's’assoit'], ['Les nageurs se préparent.', 'se préparent'],
  ['Tu t’intéresses aux oiseaux.', 't’intéresses'], ['Les frères se parlent après l’école.', 'se parlent'],
  ['Le garçon s’endort dans le train.', 's’endort'], ['Je me trompe de porte.', 'me trompe'],
  ['Les deux chats se battent.', 'se battent'], ['Vous vous relevez après la chute.', 'vous relevez'],
  ['Les amis se retrouvent à la gare.', 'se retrouvent'], ['Elle se brosse les dents.', 'se brosse'],
  ['Nous nous dépêchons pour arriver à l’heure.', 'nous dépêchons'], ['Je me réchauffe près du feu.', 'me réchauffe'],
  ['Elles s’éloignent du quai.', 's’éloignent'], ['Sami se demande où est sa clé.', 'se demande'],
  ['On se tait pendant le spectacle.', 'se tait'], ['Tu te méfies de ce chien.', 'te méfies'],
  ['Lina s’occupe du panneau.', 's’occupe'],
] as const

const verbs = ['Verbe d’état', 'Auxiliaire', 'Semi-auxiliaire', 'Verbe impersonnel', 'Verbe pronominal', 'Verbe d’action']
const intransitives = developedAnalysis.filter(row => !row.complements.length)
const transitiveRows = developedAnalysis.map((_, index) => {
  const sample = index % 2 === 0 ? directPronominal[index]! : intransitives[index % intransitives.length]!
  return { ...sample, answer: sample.complements.length ? 'Transitif' : 'Intransitif',
    sentence: index >= 30 && index % 2 === 1 ? sample.moved : sample.sentence }
})

function roleChoice(sentence: string, target: string, answer: string, options: string[], rule: string) {
  return selectLabel(sentence, `Type de « ${target} »`, answer, options, rule)
}

export const verbs9 = [
  classBank('9H', 'verbe', 'reperer', 'Repérer le verbe et ses formes composées',
    'Recopiez les mots qui forment le verbe.\nGardez l’auxiliaire ou le semi-auxiliaire s’il y en a.', 'transform',
    moods.map(row => copy(row.phrase, '', row.full, row.explanation))),
  classBank('9H', 'verbe', 'etre-etat', 'Reconnaître être et les autres verbes d’état',
    'Lisez le verbe indiqué.\nChoisissez son type.', 'choice',
    moreAttributes.map((row, index) => {
      const verb = index % 2 === 0 ? row.verb : row.verb === 'sont' ? 'semblent' : 'semble'
      return roleChoice(`${capital(row.subject)} ${verb} ${row.attribute}.`, verb, index % 2 === 0 ? 'Verbe être' : 'Autre verbe d’état',
        ['Verbe être', 'Autre verbe d’état'], 'Ce verbe relie le sujet à un attribut.')
    })),
  classBank('9H', 'verbe', 'auxiliaire', 'Distinguer un auxiliaire et un semi-auxiliaire',
    'Regardez le verbe indiqué.\nCochez sa fonction.', 'choice',
    moods.map(row => roleChoice(row.phrase, row.helper, row.answer, ['Auxiliaire', 'Semi-auxiliaire'], row.explanation))),
  classBank('9H', 'verbe', 'personnel-impersonnel', 'Distinguer un verbe personnel et un emploi impersonnel',
    'Regardez le verbe et son sujet.\nCochez le type.', 'choice', impersonal.flatMap(([sentence, verb], index) => [
      roleChoice(sentence, verb, 'Emploi impersonnel', ['Emploi personnel', 'Emploi impersonnel'],
        'Le sujet « il » ne désigne ici aucune personne ni aucune chose.'),
      roleChoice(simpleAnalysis[index]!.sentence, simpleAnalysis[index]!.verb, 'Emploi personnel', ['Emploi personnel', 'Emploi impersonnel'],
        'Le sujet désigne ici de qui ou de quoi parle le verbe.'),
    ])),
  classBank('9H', 'verbe', 'transitif', 'Distinguer un verbe transitif et un verbe intransitif',
    'Regardez le verbe.\nVérifiez s’il a un complément de verbe.', 'choice',
    transitiveRows.map(row => roleChoice(row.sentence, row.verb, row.answer, ['Transitif', 'Intransitif'],
      row.answer === 'Transitif' ? 'Dans cette phrase, le verbe a un complément de verbe.'
        : 'Dans cette phrase, le verbe s’emploie sans complément de verbe.'))),
  classBank('9H', 'verbe', 'pronominal', 'Repérer les verbes pronominaux',
    'Regardez le verbe indiqué.\nDites s’il est employé avec un pronom réfléchi.', 'choice',
    reflexive.flatMap(([sentence, verb], index) => [
      roleChoice(sentence, verb, 'Pronominal', ['Pronominal', 'Non pronominal'], 'Le pronom reprend le sujet.'),
      roleChoice(developedAnalysis[index]!.sentence, developedAnalysis[index]!.verb, 'Non pronominal', ['Pronominal', 'Non pronominal'],
        'Le verbe n’est pas employé avec un pronom réfléchi.'),
    ])),
  classBank('9H', 'verbe', 'revisions', 'Réviser les différents types de verbes',
    'Lisez la phrase.\nCochez le type du verbe indiqué.', 'choice', moods.map((row, index) => {
      const type = index % 6
      if (type === 0) return roleChoice(moreAttributes[index]!.sentence, moreAttributes[index]!.verb, verbs[0]!, verbs, 'Le verbe relie le sujet à un attribut.')
      if (type <= 2) return roleChoice(row.phrase, row.helper, row.answer, verbs, row.explanation)
      if (type === 3) {
        const [sentence, verb] = impersonal[index % 25]!
        return roleChoice(sentence, verb, verbs[3]!, verbs, 'Le sujet « il » ne désigne rien ici.')
      }
      if (type === 4) {
        const [sentence, verb] = reflexive[index % 25]!
        return roleChoice(sentence, verb, verbs[4]!, verbs, 'Le pronom reprend le sujet.')
      }
      return roleChoice(simpleAnalysis[index]!.sentence, simpleAnalysis[index]!.verb, verbs[5]!, verbs, 'Le verbe indique une action.')
    })),
]
