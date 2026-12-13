const informalCommands: Readonly<Record<string, string>> = {
  additionne: 'additionnez', aide: 'aidez', ajoute: 'ajoutez', aligne: 'alignez', applique: 'appliquez', arrête: 'arrêtez',
  arrive: 'arrivez', associe: 'associez', avance: 'avancez', barre: 'barrez', calcule: 'calculez',
  change: 'changez', cherche: 'cherchez', choisis: 'choisissez', classe: 'classez', coche: 'cochez',
  colorie: 'coloriez', commence: 'commencez', compare: 'comparez', complète: 'complétez',
  compte: 'comptez', construis: 'construisez', continue: 'continuez', convertis: 'convertissez',
  copie: 'copiez', décompose: 'décomposez', décris: 'décrivez', déplace: 'déplacez', détermine: 'déterminez',
  dessine: 'dessinez', dis: 'dites', divise: 'divisez', donne: 'donnez', écris: 'écrivez', écoute: 'écoutez',
  effectue: 'effectuez', enlève: 'enlevez', encadre: 'encadrez', entoure: 'entourez', estime: 'estimez', évite: 'évitez',
  évalue: 'évaluez', explique: 'expliquez', fais: 'faites', forme: 'formez', garde: 'gardez', identifie: 'identifiez',
  imagine: 'imaginez', indique: 'indiquez', justifie: 'justifiez', laisse: 'laissez', lis: 'lisez',
  mesure: 'mesurez', mets: 'mettez', montre: 'montrez', multiplie: 'multipliez', nomme: 'nommez', note: 'notez',
  observe: 'observez', ordonne: 'ordonnez', pars: 'partez', partage: 'partagez', passe: 'passez',
  place: 'placez', pose: 'posez', poursuis: 'poursuivez', prends: 'prenez', prépare: 'préparez',
  range: 'rangez', recommence: 'recommencez', recopie: 'recopiez', regarde: 'regardez',
  relie: 'reliez', remets: 'remettez', remplis: 'remplissez', reporte: 'reportez', repère: 'repérez',
  réduis: 'réduisez', réponds: 'répondez', reproduis: 'reproduisez', résous: 'résolvez', retiens: 'retenez',
  retire: 'retirez', simplifie: 'simplifiez', soustrais: 'soustrayez', sépare: 'séparez', souligne: 'soulignez', suis: 'suivez', termine: 'terminez',
  trace: 'tracez', transforme: 'transformez', trouve: 'trouvez', utilise: 'utilisez', vérifie: 'vérifiez',
}

export const mathInstructionVerbs = new Set(Object.values(informalCommands))
const command = new RegExp(
  `(^|[.!?;,:]\\s*|\\b(?:puis|ensuite|et|ne)\\s+)((?:\\[\\[(?:b|em)\\]\\])?)(${Object.keys(informalCommands).join('|')})(?!\\p{L})`,
  'gimu',
)
const pronouns: Readonly<Record<string, string>> = {
  'tu peux': 'vous pouvez', 'tu dois': 'vous devez', 'tu as': 'vous avez', 'tu vois': 'vous voyez',
  'tu veux': 'vous voulez', 'tu vas': 'vous allez', 'tu trouves': 'vous trouvez',
  'vois-tu': 'voyez-vous', 'as-tu': 'avez-vous', 'peux-tu': 'pouvez-vous', 'trouves-tu': 'trouvez-vous',
  't’aider': 'vous aider', ton: 'votre', ta: 'votre', tes: 'vos', toi: 'vous',
}
const address = new RegExp(`(?<!\\p{L})(${Object.keys(pronouns).join('|')})(?!\\p{L})`, 'giu')
const keepCase = (word: string, replacement: string) =>
  word[0] === word[0]?.toUpperCase() ? replacement[0]!.toUpperCase() + replacement.slice(1) : replacement

export function removePrintScaleInstruction(instruction?: string): string | undefined {
  const cleaned = instruction
    ?.replace(/(^|[.!?\n][ \t]*)Imprimez?\s+à\s+100\s*%\s*,\s*puis\s+(\p{L})/giu,
      (_, prefix: string, letter: string) => prefix + letter.toLocaleUpperCase('fr'))
    .replace(/(^|[.!?\n][ \t]*)(?:\*\*)?Imprimez?(?:\*\*)?\s+à\s+100\s*%(?:\*\*)?(?:\.(?:\*\*)?|(?=\n|$))[ \t]*/giu, '$1')
  return cleaned === instruction ? instruction : cleaned?.trim()
}

export function mathInstructionLines(text: string): string[] {
  const formal = text
    .replace(command, (_, prefix: string, markup: string, word: string) =>
      prefix + markup + keepCase(word, informalCommands[word.toLowerCase()]!))
    .replace(address, (_, word: string) => keepCase(word, pronouns[word.toLowerCase()]!))
  return formal.split('\n').flatMap(line =>
    line.split(/(?<!^\s*\(?\d{1,3}\.)(?<!\b[Mm]me\.)(?<!\b[Mm]\.)(?<=[.!?])\s+(?=[A-ZÀ-Ÿ«])/u))
}

export const mathColorNames: Readonly<Record<string, string>> = {
  bleu: 'blue', bleue: 'blue', bleus: 'blue', bleues: 'blue',
  vert: 'green', verte: 'green', verts: 'green', vertes: 'green',
  jaune: 'yellow', jaunes: 'yellow', rouge: 'red', rouges: 'red',
  violet: 'violet', violette: 'violet', violets: 'violet', violettes: 'violet',
  orange: 'orange', oranges: 'orange', rose: 'pink', roses: 'pink',
  brun: 'brown', brune: 'brown', bruns: 'brown', brunes: 'brown', marron: 'brown',
  gris: 'gray', grise: 'gray', grises: 'gray', noir: 'black', noire: 'black', noirs: 'black', noires: 'black',
  blanc: 'white', blanche: 'white', blancs: 'white', blanches: 'white',
}
