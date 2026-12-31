// Positions des portraits : grands-parents, mère, père, fils, deux filles.
// Selon la famille, les grands-parents sont ceux du côté paternel ou maternel.
export const families = [
  ['Jean','Rosa','Nina','Marc','Léo','Mila','Inès'],
  ['Moussa','Awa','Aïcha','Ibrahim','Omar','Aminata','Fatou'],
  ['Louis','Louise','Julie','David','Hugo','Alice','Chloé'],
  ['Minh','Lan','Mai','Bao','Nam','Linh','Anh'],
  ['Farid','Salma','Dina','Karim','Yanis','Nour','Yara'],
  ['Carlos','Ana','Lucia','Diego','Pablo','Alba','Sofia'],
  ['Raj','Indira','Priya','Arun','Ravi','Maya','Leela'],
  ['Yusuf','Amina','Hana','Samir','Adam','Sara','Lina'],
  ['Gino','Giulia','Maria','Bruno','Luca','Elena','Clara'],
  ['Amar','Leïla','Samia','Rachid','Malik','Lila','Inaya'],
]
export const treeIndex=(index?:number)=>index!=null && families[index] ? index : 0
export const treePortrait=(index:number,position:number)=>'/lib/images/fle/arbres/'+index+'-'+position+'.webp'
export const ofName=(name:string)=>(/^[aehiouyéè]/i.test(name)?'d’':'de ')+name

export function familyRelations(index:number) {
  const [grandpa,grandma,mother,father,son,girl,older]=families[index]
  const paternal=index%2===1
  const adult=paternal?father:mother
  const children=[son,girl,older]
  const names:{word:string,prompt:string,answer:string}[]=[]
  const links:typeof names=[]
  function relation(word:string,owner:string,people:string[],plural=word,group=false) {
    const many=people.length>1
    const answer=people.length===3 ? people[0]+', '+people[1]+' et '+people[2] : people.join(' et ')
    const label=many?plural:word
    const target=ofName(owner)
    names.push({word,prompt:'Qui '+(many?'sont ':'est ')+label+' '+target+' ?',answer})
    for(const person of group?[answer]:people) {
      const noun=word.replace(/^(le |la |les |l’)/,'')
      const prompt=person+(group?' sont ':' est ')+word.slice(0,-noun.length)+'… '+target+'.'
      links.push({word,prompt,answer:noun})
    }
  }
  for(const person of [adult,...children]){
    const [dad,mum]=person===adult?[grandpa,grandma]:[father,mother]
    relation('le père',person,[dad])
    relation('la mère',person,[mum])
    relation('les parents',person,[mum,dad],undefined,true)
  }
  for(const parent of [mother,father]) {
    relation('le fils',parent,[son])
    relation('la fille',parent,[girl,older],'les filles')
    relation('l’enfant',parent,children,'les enfants')
  }
  for(const child of children) {
    if(child!==son)relation('le frère',child,[son])
    relation('la sœur',child,[girl,older].filter(n=>n!==child),'les sœurs')
    relation('le grand-père',child,[grandpa])
    relation('la grand-mère',child,[grandma])
    relation('les grands-parents',child,[grandpa,grandma],undefined,true)
  }
  for(const elder of [grandpa,grandma]) {
    relation(paternal?'le fils':'la fille',elder,[adult])
    relation('l’enfant',elder,[adult])
    relation('le petit-fils',elder,[son])
    relation('la petite-fille',elder,[girl,older],'les petites-filles')
    relation('les petits-enfants',elder,children,undefined,true)
  }
  links.push({word:'la famille',prompt:'Toutes ces personnes forment une ….',answer:'famille'})
  if(!index){
    names.push({word:'le bébé',prompt:'Qui est le bébé sur la photo ?',answer:girl})
    links.push({word:'le bébé',prompt:'À trois mois, '+girl+' était encore un ….',answer:'bébé'})
  }
  return {names,links}
}
