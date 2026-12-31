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
// Même famille de départ dans les deux exercices. Les quatre portraits
// supplémentaires sont l’oncle, la tante, le cousin et la cousine.
const relatives = [
  ['Paul','Emma','Ali','Eva'],
  ['Idrissa','Mariama','Sami','Binta'],
  ['Thomas','Lucie','Noé','Léa'],
  ['Huy','Linh-An','Duc','Kim'],
  ['Nabil','Leïla','Amir','Inès'],
  ['José','Elena','Leo','Mia'],
  ['Dev','Anita','Arjun','Tara'],
  ['Malik','Zahra','Idris','Aïcha'],
  ['Enzo','Bianca','Marco','Rosa'],
  ['Mehdi','Nora','Sami','Lina'],
]
export const extendedFamilies=families.map((group,i)=>[...group,...relatives[i]])
export const treePortrait=(index:number,position:number)=>'/lib/images/fle/arbres/'+index+'-'+position+(position<7?'.webp':'.png')
export const ofName=(name:string)=>(/^[aehiouyéè]/i.test(name)?'d’':'de ')+name

function relations() {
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
  return {names,links,relation}
}

export function familyRelations(index:number) {
  const [grandpa,grandma,mother,father,son,girl,older]=families[index]
  const paternal=index%2===1
  const adult=paternal?father:mother
  const children=[son,girl,older]
  const {names,links,relation}=relations()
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

// Dans les familles paires, la mère et l’oncle sont frère et sœur.
// Dans les familles impaires, ce sont le père et la tante.
export function extendedRelations(index:number) {
  const [grandpa,grandma,mother,father,son,girl,older,uncle,aunt,boy,cousin]=extendedFamilies[index]
  const paternal=index%2===1
  const [brother,sister,groom,bride]=paternal ? [father,aunt,uncle,mother] : [uncle,mother,father,aunt]
  const {names,links,relation}=relations()
  for (const [adults,children,others,nephew,nieces] of [
    [[mother,father],[son,girl,older],[uncle,aunt],boy,[cousin]],
    [[aunt,uncle],[boy,cousin],[father,mother],son,[girl,older]],
  ] as const) {
    for (const child of children) {
      const [man,woman]=others
      relation('l’oncle',child,[man])
      relation('la tante',child,[woman])
      relation('le cousin',child,[nephew])
      relation('la cousine',child,[...nieces],'les cousines')
    }
    for (const adult of adults) {
      relation('le neveu',adult,[nephew])
      relation('la nièce',adult,[...nieces],'les nièces')
    }
  }
  for(const elder of [grandpa,grandma]){
    relation('le gendre',elder,[groom])
    relation('la belle-fille',elder,[bride])
  }
  for(const [person,partner,sibling,role] of [
    [groom,sister,brother,'le beau-frère'],[bride,brother,sister,'la belle-sœur'],
  ]) {
    relation('le beau-père',person,[grandpa])
    relation('la belle-mère',person,[grandma])
    relation(role,person,[sibling])
    relation(role,sibling,[person])
    const target=ofName(person)
    const noun=role==='le beau-frère'?'le frère':'la sœur'
    names.push({word:'la belle-famille',prompt:'Dans la belle-famille '+target+', qui est '+noun+' '+ofName(partner)+' ?',answer:sibling})
    links.push({word:'la belle-famille',prompt:'La famille '+ofName(partner)+' est la … '+target+'.',answer:'belle-famille'})
  }
  // Le parrainage ne se déduit pas de l’arbre. La consigne donne un indice
  // seulement si la sélection comporte l’un de ces deux mots.
  for(const [word,answer,label] of [['le parrain',uncle,'Quel oncle'],['la marraine',aunt,'Quelle tante']]) {
    names.push({word,prompt:label+' est aussi '+word+' '+ofName(girl)+' ?',answer})
    const male=word==='le parrain'
    links.push({word,prompt:'À la naissance '+ofName(girl)+', '+answer+' devient '+(male?'son':'sa')+' ….',answer:male?'parrain':'marraine'})
  }
  return {names,links}
}
