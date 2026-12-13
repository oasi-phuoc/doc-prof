/** Wording used when the application addresses a learner. */
const regularVerbs = (
  'accorder accepter accrocher additionner aider aimer ajouter aligner annoncer apporter appliquer appuyer arrêter arriver ' +
  'assembler associer avancer barrer bloquer calculer changer chercher classer cliquer cocher coller colorier ' +
  'commander commencer comparer compter confirmer conjuguer connecter conserver considérer consigner ' +
  'contacter continuer contrôler coiffer corriger couper découper décomposer demander démarquer démarrer démontrer ' +
  'déplacer déposer dessiner détecter déterminer développer discuter diviser donner échanger écouter effectuer ' +
  'encadrer encercler entourer entrer épeler essayer estimer étudier évaluer éviter examiner expliquer ' +
  'exprimer factoriser fabriquer fermer fixer former garder glisser grouper hachurer habiter identifier illustrer ' +
  'imaginer imprimer indiquer insérer interpréter inventer inviter jouer justifier lancer laisser légender lister ' +
  'localiser marquer masquer mesurer mélanger mémoriser modifier monter montrer multiplier naviguer nommer noter ' +
  'observer oublier ordonner organiser parler partager passer penser placer pointer porter poser préparer présenter ' +
  'procéder prononcer proposer quitter raconter ramasser ranger rapprocher recommencer recopier regarder regrouper ' +
  'régler relier remanier remarquer remercier remplacer rencontrer renseigner rentrer reporter représenter ' +
  'réserver respecter rester résumer retirer retourner retrouver réutiliser saluer sélectionner séparer signaler ' +
  'simplifier situer souligner souhaiter stopper terminer tester toucher tracer transformer ' +
  'travailler trier tromper trouver utiliser valider vérifier visiter accompagner débuter participer ' +
  'expérimenter manipuler annoter surligner documenter apposer favoriser'
).split(' ')

const verbForms: readonly (readonly [infinitive: string, singular: string, plural: string])[] = [
  ...[...new Set(regularVerbs)].map((verb) => [verb, verb.slice(0, -1), `${verb.slice(0, -2)}ez`] as const),
  ['acheter', 'achète', 'achetez'], ['compléter', 'complète', 'complétez'], ['repérer', 'repère', 'repérez'],
  ['répéter', 'répète', 'répétez'], ['préférer', 'préfère', 'préférez'], ['épeler', 'épelle', 'épelez'], ['appeler', 'appelle', 'appelez'], ['envoyer', 'envoie', 'envoyez'],
  ['choisir', 'choisis', 'choisissez'], ['conclure', 'conclus', 'concluez'],
  ['construire', 'construis', 'construisez'], ['convertir', 'convertis', 'convertissez'],
  ['convaincre', 'convaincs', 'convainquez'], ['découvrir', 'découvre', 'découvrez'],
  ['décrire', 'décris', 'décrivez'], ['définir', 'définis', 'définissez'],
  ['dire', 'dis', 'dites'], ['écrire', 'écris', 'écrivez'],
  ['établir', 'établis', 'établissez'], ['entendre', 'entends', 'entendez'],
  ['faire', 'fais', 'faites'], ['finir', 'finis', 'finissez'],
  ['fournir', 'fournis', 'fournissez'], ['lire', 'lis', 'lisez'], ['relire', 'relis', 'relisez'],
  ['mettre', 'mets', 'mettez'], ['obtenir', 'obtiens', 'obtenez'],
  ['ouvrir', 'ouvre', 'ouvrez'], ['partir', 'pars', 'partez'],
  ['poursuivre', 'poursuis', 'poursuivez'], ['prendre', 'prends', 'prenez'],
  ['prévenir', 'préviens', 'prévenez'], ['recevoir', 'reçois', 'recevez'],
  ['reconnaître', 'reconnais', 'reconnaissez'], ['récrire', 'récris', 'récrivez'],
  ['réduire', 'réduis', 'réduisez'], ['réécrire', 'réécris', 'réécrivez'],
  ['remettre', 'remets', 'remettez'], ['remplir', 'remplis', 'remplissez'],
  ['rendre', 'rends', 'rendez'], ['répartir', 'répartis', 'répartissez'],
  ['répondre', 'réponds', 'répondez'], ['reprendre', 'reprends', 'reprenez'],
  ['reproduire', 'reproduis', 'reproduisez'], ['résoudre', 'résous', 'résolvez'],
  ['retenir', 'retiens', 'retenez'], ['réunir', 'réunis', 'réunissez'],
  ['saisir', 'saisis', 'saisissez'], ['servir', 'sers', 'servez'],
  ['sortir', 'sors', 'sortez'], ['soustraire', 'soustrais', 'soustrayez'],
  ['suivre', 'suis', 'suivez'], ['tendre', 'tends', 'tendez'],
  ['traduire', 'traduis', 'traduisez'], ['transcrire', 'transcris', 'transcrivez'],
  ['vendre', 'vends', 'vendez'], ['venir', 'viens', 'venez'], ['voir', 'vois', 'voyez'],
  ['attendre', 'attends', 'attendez'], ['comprendre', 'comprends', 'comprenez'],
  ['aller', 'va', 'allez'], ['asseoir', 'assieds', 'asseyez'],
  ['lever', 'lève', 'levez'], ['mener', 'mène', 'menez'],
  ['peser', 'pèse', 'pesez'], ['enlever', 'enlève', 'enlevez'],
]
const commands = new Map<string, string>()
const secondPerson = new Map<string, string>(Object.entries({
  as: 'avez', es: 'êtes', suis: 'suivez', vas: 'allez', peux: 'pouvez', dois: 'devez',
  veux: 'voulez', sais: 'savez', voudrais: 'voudriez', aimerais: 'aimeriez', pourrais: 'pourriez',
  ferais: 'feriez', dirais: 'diriez', étais: 'étiez', avais: 'aviez', seras: 'serez', auras: 'aurez',
}))
export const imperativeVerbs = new Set<string>()
const infinitives = new Set<string>()
const regularParticiples = new Set(regularVerbs.map(verb => `${verb.slice(0, -2)}é`))
const questionVerbs = new Set((
  'agit aiment annonce apporte apportent arrive arrivent attend contient contiennent consigne coûte coûtent ' +
  'couvre couvrent demande demandent décrit dépose dessine devient dit disent donnent dure enlève entend ' +
  'exige exprime fait font faut gagne gagnent habite hésite indique indiquez invite manque manquent mène mesure ' +
  'mesurent montrent montre occupe obtient parle parlent participe part passent passe paye paie pèse pèsent ' +
  'permet permettent prend prennent préparé présente représente représentent remplit remplissent rentre répond ' +
  'reste restent revient sépare servent sert sort souhaite signifie signale tient travaille trouvent utilise ' +
  'utilisent vaut valent vend viennent vient veulent vise vote vont correspondant comprend conseillent'
).split(' '))

for (const [infinitive, singular, plural] of verbForms) {
  imperativeVerbs.add(plural)
  infinitives.add(infinitive)
  commands.set(singular, plural)
  commands.set(infinitive, plural)
  secondPerson.set(singular.endsWith('e') ? `${singular}s` : singular, plural)
}

const literalText = /«[^»]*»|“[^”]*”|„[^“]*“|"[^"\n]*"|`[^`\n]*`/gu
const wordOrQuote = new RegExp(`${literalText.source}|\\p{L}+`, 'gu')
const sentenceBreakOrQuote = new RegExp(
  `(?:${literalText.source})|(?<!^\\s*\\(?\\d{1,3}\\.)(?<!\\b[Mm]me\\.)(?<!\\b[Mm]\\.)(?<=[.!?])\\s+(?=[A-ZÀ-Ÿ«])`,
  'gu',
)

export function activitySentences(line: string): string[] {
  const sentences: string[] = []
  let start = 0
  for (const match of line.matchAll(sentenceBreakOrQuote)) {
    if (!/^\s/u.test(match[0])) continue
    sentences.push(line.slice(start, match.index))
    start = match.index + match[0].length
  }
  return [...sentences, line.slice(start)]
}

const markup = '(?:\\[\\[/?(?:b|em|c)\\]\\]|\\*\\*)*'
const subject = new RegExp(
  `(?<![\\p{L}’'])tu(\\s+(?:(?:ne|en|y|les?|la|lui|leur|nous|me|te|se|moi|toi)\\s+|(?:[nmlts])[’'])*${markup})([\\p{L}]+)`,
  'giu',
)
const inversion = new RegExp(`(?<![\\p{L}’'])([\\p{L}]+)(${markup})-tu(?!\\p{L})`, 'giu')
const command = new RegExp(
  `(^[ \\t]*(?:(?:[-–—•·]|\\(?\\d{1,3}[.)]|[a-z][.)]) +)?|[.!?;:]\\s+|(?:,\\s*|\\b(?:puis|ensuite|et|ou|ne)\\s+|(?<!\\p{L})n[’']))(${markup})(?!(?:puis|ensuite|et|ou|ne)\\b)([\\p{L}]+)(?=${markup}(?:\\s|[-,.!?;:]|$))`,
  'gimu',
)
const possessives: Readonly<Record<string, string>> = {
  ton: 'votre', ta: 'votre', tes: 'vos', tien: 'vôtre', tienne: 'vôtre', tiens: 'vôtres', tiennes: 'vôtres',
  toi: 'vous', 'toi-même': 'vous-même', te: 'vous',
}
const address = /(?<![\p{L}’'-])(?:toi-même|ton|ta|tes|tien|tienne|tiens|tiennes|toi|te)(?![\p{L}’'-])|(?<![\p{L}’'])t[’'](?=\p{L})/giu
const ambiguousCommand = /^(?:aide|compte|forme|ligne|marque|mesure|note|place|pèse|range|reste|support|trace)$/iu
const linkedCommand = /^(?:,\s*|(?:puis|ensuite|et|ou|ne)\s+|n[’'])$/iu
const nominalComplement = /^(?:à|au|aux|de|du|des|où|pour)\s/iu
const introductoryClause = /^\s*(?:pour|si|s[’']il|après|avant|sinon|quand|lorsque|avec|sans)\b/iu

function keepCase(word: string, replacement: string): string {
  return word[0] === word[0]?.toUpperCase() ? replacement[0]!.toUpperCase() + replacement.slice(1) : replacement
}

function isInfinitiveLabel(word: string, tail: string): boolean {
  return infinitives.has(word) && !tail.trim() && !imperativeVerbs.has(word)
}

export function formalActivityWording(text: string): string {
  const quotes: string[] = []
  return text
    .replace(literalText, quote => `\uE000${quotes.push(quote) - 1}\uE001`)
    .replace(subject, (match, between: string, verb: string) => {
      const plural = secondPerson.get(verb.toLowerCase())
      return plural ? keepCase(match, 'vous') + between + keepCase(verb, plural) : match
    })
    .replace(inversion, (match, verb: string, brackets: string) => {
      const plural = secondPerson.get(verb.toLowerCase())
      return plural ? keepCase(verb, plural) + brackets + '-vous' : match
    })
    .replace(command, (match, prefix: string, brackets: string, verb: string, index: number, value: string) => {
      const word = verb.toLowerCase()
      const plural = commands.get(word)
      const after = value.slice(index + match.length).replace(/^(?:\[\[\/(?:b|em|c)\]\]|\*\*)*/, '').trimStart()
      if (!plural || isInfinitiveLabel(word, after)) return match
      // Keep nominal headings and conventional infinitives expressing the purpose of an action.
      if (ambiguousCommand.test(word) && ((nominalComplement.test(after) && !/^à partir de\b/iu.test(after)) || after.startsWith(':'))) return match
      if (linkedCommand.test(prefix)) {
        if (infinitives.has(word) && /^(?:,|et|ou)/iu.test(prefix)) return match
        const clause = value.slice(0, index).split(/[.!?;:\n]/u).at(-1) ?? ''
        const firstWord = clause.replace(/^\s*(?:\[\[b\]\]|\*\*)/, '').match(/\p{L}+/u)?.[0]?.toLowerCase() ?? ''
        if (firstWord && !imperativeVerbs.has(firstWord) && !commands.has(firstWord) && !introductoryClause.test(clause)) return match
        if (/^(?:et|ou|ne|n[’'])/iu.test(prefix) && /\b(?:que|qui|quand|où|lorsque)\b/iu.test(clause)) return match
      }
      return prefix + brackets + keepCase(verb, plural)
    })
    .replace(/-toi(?:-même)?\b/giu, (word) => word.endsWith('-même') ? '-vous-même' : '-vous')
    .replace(address, (word) => keepCase(word, possessives[word.toLowerCase()] ?? 'vous '))
    .replace(/\uE000(\d+)\uE001/gu, (_, index: string) => quotes[Number(index)]!)
}

export function activityWordParts(text: string): { text: string; bold: boolean }[] {
  const parts: { text: string; bold: boolean }[] = []
  const readsAsPrompt = /\?/u.test(text) || imperativeVerbs.has(text.match(/^\s*(\p{L}+)/u)?.[1]?.toLowerCase() ?? '')

  let start = 0
  for (const match of text.matchAll(wordOrQuote)) {
    if (!/^\p{L}/u.test(match[0])) continue
    const word = match[0].toLowerCase()
    const index = match.index
    const before = text.slice(0, index)
    const after = text.slice(index + word.length)
    const explicitAddress = /^-vous\b/u.test(after) || /\bvous\s+(?:(?:ne|en|y|les?|la|lui|leur|nous|me|vous)\s+|[nml][’'])*$/iu.test(before)
    const isNoun = /(?:^|\s)(?:le|la|les|un|une|des|du|d’|l’|votre|vos|ce|cette|ces|de)\s*$/iu.test(before)
    const formalAction = imperativeVerbs.has(word) || (explicitAddress && /ez$/.test(word) && word !== 'chez' && !['avez', 'devez', 'pouvez', 'voulez'].includes(word))
    const participle = /\b(?:a|as|avez|ont|est|sont|été|être|avait|avaient|a-t-il|a-t-elle|avez-vous|a-t-on)\s+(?:-?vous\s+|déjà\s+|bien\s+|pas\s+)*$/iu.test(before) &&
      (regularParticiples.has(word.replace(/(?<=é)(?:e?s?)$/, '')) || /^(?:dit|lu|écrit|choisi|fait|pris|mis|placé|reçu|ouvert|décrit|construit|résolu|entendu|perdu|répondu|vu)(?:e?s?)$/u.test(word))
    const actionInQuestion = readsAsPrompt && ((questionVerbs.has(word) && !isNoun) || participle)
    if (!formalAction && !infinitives.has(word) && !actionInQuestion) continue
    if (index > start) parts.push({ text: text.slice(start, index), bold: false })
    parts.push({ text: match[0], bold: true })
    start = index + word.length
  }
  if (start < text.length) parts.push({ text: text.slice(start), bold: false })
  return parts
}

function startsWithAction(text: string): boolean {
  const unmarked = text.trimStart().replace(/^(?:\*\*|\[\[(?:b|em|c)\]\])/, '')
  const lead = unmarked.match(/^\p{L}+/u)?.[0]?.toLowerCase() ?? ''
  if (imperativeVerbs.has(lead) || (commands.has(lead) && !ambiguousCommand.test(lead))) return true
  return /^(?:trace|compte|mesure|place|range|note|marque|forme)\s+(?:le|la|les|un|une|chaque|ce|cette|ces|dans|sur|à partir)\b/iu.test(unmarked)
}

/** Keep grammar and spelling stimuli intact while formatting actual instructions and questions. */
export function isActivityPrompt(text: string): boolean {
  if (startsWithAction(text)) return true
  if (/_{2,}|_\s+_|\{\{[^{}]+\}\}/u.test(text)) return false
  if (/\?\s*$/u.test(text)) return true
  if (/^(?:vous|tu)\s+(?:ne\s+|n[’'])?(?:pouvez|peux|devez|dois|voulez|veux)\b/iu.test(text.trimStart())) return true
  return text.split('\n').some(line => activitySentences(line).some(startsWithAction))
}
