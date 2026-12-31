import type { Word } from './parcours'

export const treeTitles = { names:'Retrouver les prénoms dans l’arbre', links:'Compléter les liens de famille' }
export type TreeReading = keyof typeof treeTitles
type Row = [question:string, names:string, sentence:string]

const close:Record<string,Row> = {
  'le père':['Qui est le père de Léo ?','Marc','Marc est le … de Mila.'],
  'la mère':['Qui est la mère de Nina ?','Rosa','Nina est la … de Léo.'],
  'les parents':['Qui sont les parents de Nina ?','Jean et Rosa','Nina et Marc sont les … d’Inès.'],
  'le fils':['Qui est le fils de Nina ?','Léo','Léo est le … de Marc.'],
  'la fille':['Qui est la fille de Jean sur cet arbre ?','Nina','Inès est la … de Nina.'],
  'l’enfant':['Quel enfant de Rosa figure sur cet arbre ?','Nina','Nina est l’… de Jean et de Rosa.'],
  'le frère':['Qui est le frère d’Inès ?','Léo','Léo est le … de Mila.'],
  'la sœur':['Qui est la sœur de Mila ?','Inès','Mila est la … d’Inès.'],
  'la famille':['Qui présente cette famille ? Cherchez le cercle.','Mila','Ces personnes forment une ….'],
  'le grand-père':['Qui est le grand-père de Mila ?','Jean','Jean est le … de Léo.'],
  'la grand-mère':['Qui est la grand-mère de Léo ?','Rosa','Rosa est la … d’Inès.'],
  'les grands-parents':['Qui sont les grands-parents d’Inès ?','Jean et Rosa','Jean et Rosa sont les … de Mila.'],
  'le petit-fils':['Qui est le petit-fils de Rosa ?','Léo','Léo est le … de Jean.'],
  'la petite-fille':['Quelle petite-fille de Jean est entourée ?','Mila','Inès est la … de Rosa.'],
  'les petits-enfants':['Qui sont les trois petits-enfants de Jean ?','Léo, Mila et Inès','Les trois … de Rosa sont en bas de l’arbre.'],
  'le bébé':['Qui est le bébé sur la photo ?','Mila','À trois mois, Mila était encore un ….'],
}
const extended:Record<string,Row> = {
  'le cousin':['Qui est le cousin de Mila ?','Ali','Léo est le … d’Eva.'],
  'la cousine':['Qui est la cousine de Léo ?','Eva','Mila est la … d’Ali.'],
  'l’oncle':['Qui est l’oncle de Léo ?','Paul','Marc est l’… d’Ali.'],
  'le neveu':['Qui est le neveu de Nina ?','Ali','Léo est le … d’Emma.'],
  'la nièce':['Qui est la nièce de Nina ?','Eva','Inès est la … d’Emma.'],
  'la tante':['Qui est la tante d’Eva ?','Nina','Emma est la … d’Inès.'],
  'le beau-frère':['Qui est le beau-frère de Nina ?','Paul','Marc est le … d’Emma.'],
  'la belle-sœur':['Qui est la belle-sœur de Marc ?','Emma','Nina est la … de Paul.'],
  'le beau-père':['Qui est le beau-père de Paul ?','Jean','Jean est le … de Marc.'],
  'le gendre':['Quel gendre de Rosa est marié à Emma ?','Paul','Marc, le mari de Nina, est le … de Jean.'],
  'la belle-fille':['Qui est la belle-fille des parents de Paul ?','Emma','Emma est la … des parents de Paul.'],
  'la belle-mère':['Qui est la belle-mère de Marc ?','Rosa','Rosa est la … de Paul.'],
  'la belle-famille':['Quelle sœur d’Emma fait partie de la belle-famille de Paul ?','Nina','La famille d’Emma est la … de Paul.'],
  'le parrain':['Quel oncle est aussi le parrain de Mila ?','Paul','À la naissance de Mila, Paul devient son ….'],
  'la marraine':['Quelle tante est aussi la marraine de Mila ?','Emma','À la naissance de Mila, Emma devient sa ….'],
}

export function treeQuestions(unit:string,words:Word[],kind:TreeReading) {
  const bank = unit==='a1-l02' ? close : unit==='parente' ? extended : undefined
  if (!bank) return []
  return words.flatMap(({word})=>{
    if (!Object.hasOwn(bank,word)) return []
    const [question,names,sentence]=bank[word]
    return [{word,prompt:kind==='names'?question:sentence,answer:kind==='names'?names:word.replace(/^(?:le |la |les |l’)/,'')}]
  })
}
