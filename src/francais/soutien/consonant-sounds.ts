const VOWEL = /^[aàâäeéèêëiîïoôöuùûüyÿœæ]/u
const SOFT_G = /^g[eéèêëiîïyÿ]/u
const G_HARD_EXCEPTIONS = /^(?:ginkgo|gimbal|geisha)/u
const FINAL_S_HEARD = /^(?:as|atlas|bus|cassis|fils|hélas|iris|lys|mars|ours|sens|tennis|tous)$/u
const FINAL_X_HEARD = /(?:ax|ex|oryx|onyx|lynx|ph[ée]nix|sphinx)$/u
const NON_VOICED_S = /^(?:antis|contres|p[ao]rasol|resurg|tournesol|vraisembl)/u
const CH_AS_K = /^(?:ch[lr]|chaos|chœurs?|chor(?:ale|iste|é)|cholin|christ|chron|chry|écho|orchestr|psycho|techni)/u
const HARD_ILL = /^(?:bacill|civill?|distill|imbécill|instill|lill|mill|oscill|pupill|tranquill|vill(?:e|a|égiat))/u

/** Graphies de consonnes dont la lecture dépend des lettres voisines. */
export function consonantMatches(graph: string, word: string, offset: number, sound?: string): boolean {
  const rest = word.slice(offset)
  const after = rest.slice(graph.length)
  const before = word.slice(0, offset)
  switch (graph) {
    case 'g':
      if (rest.startsWith('gn')) return false
      if (!after && /(?:ing|long|sang|rang|poing|bourg)$/u.test(word)) return false
      if (sound === '/ʒ/' || sound === '/g/') {
        const soft = SOFT_G.test(rest) && !(offset === 0 && G_HARD_EXCEPTIONS.test(word))
        return soft === (sound === '/ʒ/')
      }
      return true
    case 's': {
      if (word === 'est' || before.endsWith('s') || after.startsWith('s')) return false
      if (!after) return sound !== '/z/' && FINAL_S_HEARD.test(word)
      const voiced = VOWEL.test(after) && (
        (VOWEL.test(before.slice(-1)) && !NON_VOICED_S.test(word)) || /^(?:tran|retran)$/u.test(before)
      )
      return sound === '/z/' ? voiced : !voiced
    }
    case 'x': {
      if (!after && !FINAL_X_HEARD.test(word)) return false
      if (/^(?:[ds]ixième|soixant)/u.test(word)) return false
      const voiced = /^(?:e|ine)$/u.test(before) && (/^h?[aàâeéèêiîoôuûy]/u.test(after))
      return !sound || voiced === (sound === '/gz/')
    }
    case 'ch':
      return !CH_AS_K.test(rest) && !CH_AS_K.test(word)
    case 'ill':
      return !HARD_ILL.test(word)
    case 'il':
      return /[aeuœ]$/u.test(before) && /^s?$/u.test(after)
    default:
      return true
  }
}
