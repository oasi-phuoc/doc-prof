import { joinPhrase } from '@/francais/phrase-sentences'
import type { PhraseCategory } from '@/math/types'
import { illustratedPractice, type Practice } from './bank'

const comparisons = [
  ['theorie/couper-une-tranche-de-pain', 'Ce pain', 'celui d’hier', 'choisir le pain', 'choisit le pain', 'Le pain est très ___ choisi.', false],
  ['theorie/verser-de-la-soupe-dans-un-bol', 'Cette soupe', 'celle de lundi', 'préparer la soupe', 'prépare la soupe', 'La soupe est très ___ préparée.', true],
  ['theorie/peser-les-pommes-au-marche', 'Cette compote', 'celle du magasin', 'peser les pommes', 'pèse les pommes', 'Les pommes sont très ___ pesées.', true],
  ['theorie/manger-une-tranche-de-pain', 'Cette tartine', 'celle de ce matin', 'griller le pain', 'grille le pain', 'Le pain est très ___ grillé.', true],
  ['theorie/preparer-le-repas-de-ce-soir', 'Ce plat', 'celui de la cantine', 'mélanger la sauce', 'mélange la sauce', 'La sauce est très ___ mélangée.', false],
  ['theorie/demander-un-citron-au-marche', 'Ce jus', 'celui de la bouteille', 'presser les citrons', 'presse les citrons', 'Les citrons sont très ___ pressés.', false],
  ['theorie/arriver-au-marche', 'Cette salade', 'celle du buffet', 'laver les légumes', 'lave les légumes', 'Les légumes sont très ___ lavés.', true],
  ['theorie/porter-le-pain-sur-la-terrasse', 'Ce sandwich', 'celui d’hier midi', 'couper les morceaux', 'coupe les morceaux', 'Les morceaux sont très ___ coupés.', false],
  ['theorie/prendre-la-tasse-bleue', 'Ce thé', 'celui de ce matin', 'servir le thé', 'sert le thé', 'Le thé est très ___ servi.', false],
  ['theorie/commencer-a-preparer-le-repas', 'Cette tarte', 'celle de la boulangerie', 'cuire la pâte', 'cuit la pâte', 'La pâte est très ___ cuite.', true],
] as const

const comparing = illustratedPractice({
  subtheme: 'f9', topic: 'gram-decrire', level: 'A2', title: 'Choisir bon, bien, meilleur ou mieux',
  objective: 'Employer un adjectif pour le goût et un adverbe pour la façon de faire.',
  reference: 'La grammaire au quotidien A2, fiche 40 (p. 195–196). Exemples originaux.',
}, 'bon-bien', {
  choice: 'Lisez la phrase.\nCochez le bon mot.',
  gap: 'Complétez avec bon, bien, meilleur ou mieux.\nFaites l’accord si nécessaire.',
}, comparisons.flatMap(([image, noun, other, infinitive, action, prepared, feminine]): Practice[] => {
  const best = feminine ? 'meilleure' : 'meilleur'
  const practice = (prompt: string, answer: string, explanation: string, alternatives: string[]): Practice => [image, {
    kind: 'completion', prompt, answers: [answer], explanation,
    options: [answer, ...alternatives].map((text, index) => ({ id: `choix-${index + 1}`, text })),
  }]
  return [
    practice(`${noun} a un ___ goût.`, 'bon', '« Bon » décrit « goût », un nom masculin singulier.', ['bien', 'bonne', 'mieux']),
    practice(`Cette personne sait très ___ ${infinitive}.`, 'bien', '« Bien » précise comment la personne fait l’action.', ['bon', 'bonne', 'mieux']),
    practice(`${noun} est ___ que ${other}.`, best, 'Pour comparer le goût, on accorde « meilleur » avec ce que l’on décrit.',
      [feminine ? 'meilleur' : 'meilleure', 'mieux', 'bien']),
    practice(`Cette personne ${action} ___ qu’avant.`, 'mieux', '« Mieux » compare deux façons de faire une action.', [best, 'bien', 'bon']),
    practice(prepared, 'bien', 'Dans « très bien », « bien » indique comment l’action a été faite.', ['bon', 'meilleur', 'mieux']),
  ]
}))

const commands = [
  ['theorie/detourees/ranger-la-salle', 'ranger', 'range', 'rangeons', 'rangez', 'les chaises'],
  ['theorie/couper-une-tranche-de-pain', 'couper', 'coupe', 'coupons', 'coupez', 'le pain'],
  ['theorie/demander-de-fermer-une-porte', 'fermer', 'ferme', 'fermons', 'fermez', 'la porte'],
  ['theorie/laver-le-velo', 'laver', 'lave', 'lavons', 'lavez', 'le vélo'],
  ['theorie/detourees/remplir-une-gourde', 'remplir', 'remplis', 'remplissons', 'remplissez', 'la gourde'],
  ['theorie/detourees/prendre-le-bus', 'prendre', 'prends', 'prenons', 'prenez', 'le bus'],
  ['theorie/demander-douvrir-une-porte', 'ouvrir', 'ouvre', 'ouvrons', 'ouvrez', 'la porte'],
  ['theorie/montrer-son-billet-au-controleur', 'montrer', 'montre', 'montrons', 'montrez', 'le billet'],
  ['theorie/verser-de-la-soupe-dans-un-bol', 'verser', 'verse', 'versons', 'versez', 'la soupe'],
  ['theorie/placer-la-cle-dans-la-boite', 'mettre', 'mets', 'mettons', 'mettez', 'la clé dans la boîte'],
] as const

const givingDirections = illustratedPractice({
  subtheme: 'f11', topic: 'gram-conseiller', level: 'A2', title: 'Donner une consigne et transformer en interdiction',
  objective: 'Former un impératif avec tu, nous ou vous et placer ne et pas autour du verbe.',
  reference: 'La grammaire au quotidien A1, fiche 33 et A2, fiche 37 (p. 178–184). Consignes originales.',
}, 'consignes', {
  transform: 'Lisez la situation.\nRéécrivez la consigne comme demandé.',
}, commands.flatMap(([image, infinitive, tu, nous, vous, object]): Practice[] => {
  const cap = (text: string) => text[0]!.toUpperCase() + text.slice(1)
  const action = `${infinitive} ${object}`
  const negation = infinitive === 'ouvrir' ? 'N’' : 'Ne '
  const task = (prompt: string, directive: string, answer: string, explanation: string): Practice =>
    [image, { kind: 'transform', prompt, directive, answers: [answer], explanation }]
  const noSubject = 'À l’impératif, le pronom sujet disparaît.'
  return [
    task(`Tu dois ${action}.`, 'Donnez la consigne à la forme affirmative avec « tu ».', `${cap(tu)} ${object}.`, noSubject),
    task(`Nous devons ${action}.`, 'Proposez une action avec « nous » à l’impératif.', `${cap(nous)} ${object}.`, noSubject),
    task(`Vous devez ${action}.`, 'Donnez la consigne à la forme affirmative avec « vous ».', `${cap(vous)} ${object}.`, noSubject),
    task(`${cap(tu)} ${object}.`, 'Adressez-vous à la même personne. Interdisez l’action.', `${negation}${tu} pas ${object}.`,
      'La négation se place de chaque côté de l’impératif.'),
    task(`${cap(vous)} ${object}.`, 'Adressez-vous aux mêmes personnes. Interdisez l’action.', `${negation}${vous} pas ${object}.`,
      'Conservez la forme avec « vous ». Placez « ne » ou « n’ » avant le verbe et « pas » après.'),
  ]
}))

const transfers = [
  ['theorie/detourees/donner-un-livre-a-lina', 'à Lina', 'lui', 'donne', 'donné', 'donnerai', 'donner', 'un', 'livre'],
  ['theorie/montrer-son-billet-au-controleur', 'au contrôleur', 'lui', 'montre', 'montré', 'montrerai', 'montrer', 'mon', 'billet'],
  ['theorie/rendre-des-cahiers', 'à mes camarades', 'leur', 'rends', 'rendu', 'rendrai', 'rendre', 'les', 'cahiers'],
  ['theorie/detourees/demander-un-verre-deau', 'à la serveuse', 'lui', 'demande', 'demandé', 'demanderai', 'demander', 'un', 'verre'],
  ['theorie/indiquer-la-grande-salle', 'à mes collègues', 'leur', 'indique', 'indiqué', 'indiquerai', 'indiquer', 'le', 'chemin'],
  ['theorie/montrer-sa-cle-aux-objets-trouves', 'à la responsable', 'lui', 'remets', 'remis', 'remettrai', 'remettre', 'la', 'clé'],
  ['theorie/peser-les-pommes-au-marche', 'aux clientes', 'leur', 'pèse', 'pesé', 'pèserai', 'peser', 'les', 'pommes'],
  ['theorie/consulter-son-agenda-avant-de-partir', 'aux organisateurs', 'leur', 'propose', 'proposé', 'proposerai', 'proposer', 'une', 'date'],
  ['theorie/entrer-a-la-poste-avec-une-lettre', 'à ma sœur', 'lui', 'envoie', 'envoyé', 'enverrai', 'envoyer', 'une', 'lettre'],
  ['theorie/verser-de-la-soupe-dans-un-bol', 'aux invités', 'leur', 'sers', 'servi', 'servirai', 'servir', 'la', 'soupe'],
] as const

const placingPronoun = illustratedPractice({
  subtheme: 'i5', topic: 'gram-pronoms', level: 'A2', title: 'Placer lui et leur dans des phrases mélangées',
  objective: 'Repérer la place du pronom avec un verbe simple, un auxiliaire ou un infinitif.',
  reference: 'La grammaire au quotidien A1, fiche 29 et A2, fiche 35 (p. 166–171). Phrases originales.',
}, 'ordre-coi', {
  order: 'Remettez les mots dans l’ordre.\nÉcrivez la phrase sur la ligne.',
}, transfers.flatMap(([image, recipient, pronoun, present, participle, future, infinitive, article, object]): Practice[] => {
  const verb = (text: string) => [text, 'verbe'] as const
  const subject = ['Je', 'pronom'] as const
  const objectPronoun = [pronoun, 'pronom'] as const
  const task = (description: string, explanation: string, ...beginning: ReadonlyArray<readonly [string, PhraseCategory]>): Practice => {
    const sentence = [...beginning, [article, 'determinant'] as const, [object, 'nom'] as const]
    const tokens = sentence.map(([text, category], index) => ({ id: `mot-${index + 1}`, text, category }))
    return [image, { kind: 'order', prompt: description, cue: description, tokens, answers: [joinPhrase(tokens)], explanation }]
  }
  const main = `« ${pronoun} » reprend « ${recipient} ».`
  return [
    task(`Action au présent, ${recipient}.`, `${main} Placez le pronom devant le verbe.`, subject, objectPronoun, verb(present)),
    task(`Action terminée, ${recipient}.`, `${main} Placez le pronom devant « ai ».`, subject, objectPronoun, verb('ai'), verb(participle)),
    task(`Action au futur simple, ${recipient}.`, `${main} Placez le pronom devant le verbe au futur.`, subject, objectPronoun, verb(future)),
    task(`Action au futur proche, ${recipient}.`, `${main} Placez le pronom devant l’infinitif.`, subject, verb('vais'), objectPronoun, verb(infinitive)),
    task(`Action souhaitée, ${recipient}.`, `${main} Placez le pronom devant l’infinitif.`, subject, verb('veux'), objectPronoun, verb(infinitive)),
  ]
}))

export const practiceDecks = [comparing, givingDirections, placingPronoun]
