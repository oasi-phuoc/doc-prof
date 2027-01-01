// Les crochets désignent la réponse dans la phrase, ou le groupe à remplacer
// dans la source. Une situation reste la même quel que soit le mode de travail.
export type ExerciseCase = [
  cue: string, marked: string, wrong: string, other: string, source: string, change: string,
  hint?: string, reason?: string,
]
const target = /\[([^\]]+)\]/
const focus = (text: string) => text.match(target)![1]
const clean = (text: string) => text.replace(target, '$1')

export function negative(rows: [string, string][], compound = false): ExerciseCase[] {
  return rows.map(([cue, positive]) => {
    const verb = focus(positive)
    const ne = /^[aeiouhé]/i.test(verb) ? 'n’' : 'ne '
    const marked = positive.replace('J’[', 'Je [').replace(target, '[' + ne + verb + ' pas]')
    return [cue, marked, verb + ' ne pas', 'ne pas ' + verb, clean(positive),
      'Dites le contraire avec « ne … pas ».', verb,
      'Placez « ' + ne.trim() + ' » avant ' + (compound ? 'l’auxiliaire' : 'le verbe') + ' « ' + verb + ' » et « pas » après.']
  })
}

type VerbRow = [cue: string, source: string, verb: string]
export function past(rows: VerbRow[]): ExerciseCase[] {
  return rows.map(([cue, source, verb]) => {
    const [aux, ...rest] = verb.split(' ')
    const [a, b] = ['a', 'ont', 'avons', 'ai'].filter(v => v !== aux)
    const marked = source.replace(/([Jj])e \[/, '$1’[').replace(target, '[' + verb + ']')
    return [cue, marked, [a, ...rest].join(' '), [b, ...rest].join(' '), clean(source),
      'Racontez cette action au passé composé.', focus(source),
      'Utilisez « ' + aux + ' » avec ce sujet. Ajoutez « ' + rest.join(' ') + ' ».']
  })
}

export function directObjects(rows: [cue: string, marked: string, source: string][]): ExerciseCase[] {
  return rows.map(([cue, marked, source]) => {
    const noun = focus(source)
    const pronoun = focus(marked)
    const [a, b] = (pronoun === 'l’' ? ['les','la'] : ['le', 'la', 'les']).filter(v => v !== pronoun)
    const why = pronoun === 'l’' ? 'Le verbe commence par une voyelle ou un h muet.'
      : pronoun === 'les' ? 'Il y en a plusieurs.'
      : pronoun === 'la' ? 'Le nom est féminin singulier.' : 'Le nom est masculin singulier.'
    return [cue, marked, a, b, clean(source), 'Remplacez « ' + noun + ' » par un pronom.', noun,
      '« ' + pronoun + ' » remplace « ' + noun + ' ». ' + why]
  })
}

export function earlier(rows: VerbRow[]): ExerciseCase[] {
  return rows.map(([cue, source, verb]) => {
    const before = focus(source)
    const wrong = verb.replace(/avais|avait|avions|aviez|avaient|étais|était|étaient/, aux =>
      aux.startsWith('ét') ? (aux === 'étaient' ? 'était' : 'étaient') : (aux === 'avaient' ? 'avait' : 'avaient'))
    return [cue, source.replace(target, '[' + verb + ']'), before, wrong, clean(source),
      'Mettez « ' + before + ' » au plus-que-parfait.', before,
      'Cette action a eu lieu avant le moment de la question. L’auxiliaire est à l’imparfait.']
  })
}

export function agreement(rows: [string, string, string, string, string?][]): ExerciseCase[] {
  return rows.map(([cue, marked, infinitive, base, object]) => {
    const variants = [base, base + 'e', base.endsWith('s') ? base : base + 's', base + 'es']
    const [a, b] = [...new Set(variants)].filter(v => v !== focus(marked))
    return [cue, marked, a, b, marked.replace(target, '(' + infinitive + ')'),
      'Écrivez le participe passé. Vérifiez la fin du mot.', infinitive, object
        ? 'Le complément direct « ' + object + ' » est avant le verbe. Le participe s’accorde avec lui.'
        : 'Le complément direct vient après le verbe. Avec « avoir », le participe ne change pas.']
  })
}

export function makeBank(unit: string, rule: string, action: string, rows: ExerciseCase[], revision:1|2|3=1) {
  // La révision 1 garde l’ordre des cas. Une autre série ou un réordonnancement
  // exige une nouvelle révision pour pouvoir relire les fiches enregistrées.
  const cases = rows.map(([cue, marked, wrong, other, source, change, hint, reason], index) => {
    const answer = focus(marked)
    const gap = marked.replace(target, '…')
    const prompt = hint ? hint + ' → ' + gap : gap
    const full = clean(marked)
    return { id: unit + '/' + revision + '/' + (index+1), cue, marked, full, answer, wrong, other, source, change,
      prompt, gap, hint, reason: reason ?? rule, production: cue + ' ' + action }
  })
  return { unit, rule, action, cases, revision }
}
export type SituationBank = ReturnType<typeof makeBank>
export type Situation = SituationBank['cases'][number]
