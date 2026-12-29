// Rattacher les signes avant le mélange, même quand un mot apparaît deux fois.
export function punctuate<T extends {text:string}>(sentence:string, words:T[]):T[] {
  let cursor=0
  const model=sentence.toLocaleLowerCase('fr')
  return words.map(word=>{
    const text=word.text.replace(/\s*[,;:.?!…]+$/u,'')
    const index=model.indexOf(text.toLocaleLowerCase('fr'),cursor)
    if(index<0 || !text) return word
    cursor=index+text.length
    const mark=sentence.slice(cursor).match(/^\s*([,;:.?!…]+)/u)?.[1]
    return mark ? {...word,text:text+(/^[;:?!]/.test(mark)?'\u202f':'')+mark} : word
  })
}
