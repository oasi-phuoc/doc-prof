import banks from '../dossier/banques.json'

export const familyWords = new Set([...banks['a1-l02'], ...banks.etatCivil, ...banks.parente].map(c=>c.word))
export const kinshipWords = new Set([...banks['a1-l02'], ...banks.parente].map(c=>c.word))

// Vérifier les deux cartes d’une paire, sauf si les deux mots sont sur une même carte.
export const partnerWord = new Map<string,string>()
export const kinshipPairs = new Map<string,{masculine:string,feminine:string}>()
export const familyPairs = new Map<string,{masculine:string,feminine:string}>()
for (const [masculine,feminine] of [
  ['le père','la mère'], ['le fils','la fille'], ['le frère','la sœur'],
  ['le grand-père','la grand-mère'], ['le petit-fils','la petite-fille'],
  ['le mari','l’épouse'], ['le cousin','la cousine'], ['l’oncle','la tante'],
  ['le neveu','la nièce'], ['le beau-frère','la belle-sœur'], ['le beau-père','la belle-mère'],
  ['le gendre','la belle-fille'], ['le parrain','la marraine'],
  ['un copain','une copine'], ['un ami','une amie'], ['un petit ami','une petite amie'],
]) {
  const noun = feminine.replace(/^(?:la |l’|une )/,'')
  const pair = {
    masculine:masculine.replace(/^(?:le |l’|un )/,'mon '),
    feminine:(/^[aé]/.test(noun) ? 'mon ' : 'ma ') + noun,
  }
  if (masculine.startsWith('un ')) familyPairs.set(masculine+' / '+feminine,pair)
  else {
    if (kinshipWords.has(masculine)) {
      const nouns={masculine,feminine}
      kinshipPairs.set(masculine,nouns).set(feminine,nouns)
    }
    partnerWord.set(masculine,feminine).set(feminine,masculine)
    familyPairs.set(masculine,pair).set(feminine,pair)
  }
}
