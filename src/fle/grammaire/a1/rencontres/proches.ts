import { accord, banque, cas, etiquette, maj, marques, mélange, nom, personnes, pronom, type Cas } from './principes'

// Noms sans élision pour les séries qui proposent « de » et non « d’ ».
const proches=['Sophie','Louis','Nadège','Luc','Nora','Pierre','Julia','Tim','Carla','Téo','Lise','Raoul','Paula','Denis','Nadia','Théo']
const adulte=(i:number)=>proches[i%proches.length]
const de=(name:string)=>/^[aeioué]/i.test(name)?'d’':'de'
const lien=(name:string)=>de(name)+(de(name)==='de'?' ':'')+name
const unite=(i:number)=>['marié','fiancé','séparé','divorcé','en couple'][i%5]
const etat=(p:string,mot:string)=>mot==='en couple'?mot:mot==='célibataire'?mot+(p.endsWith('s')?'s':''):accord(p,mot)
const paire=(a:number,b:number)=>a%2===0&&b%2===0?'elles':'ils'
const mots=['mariage','fiançailles','séparation','divorce','en couple']
const changements=[
  ['Je viens de me marier.','marié','célibataire'],
  ['Nous nous marions dans trois mois. Je porte ma bague de fiançailles.','fiancé','marié'],
  ['Nous ne sommes plus ensemble. Le divorce n’est pas encore prononcé.','séparé','divorcé'],
  ['Mon divorce est prononcé.','divorcé','marié'],
  ['Nous sommes ensemble, mais nous ne sommes pas mariés.','en couple','marié'],
  ['Je suis seul maintenant. Je ne suis plus en couple.','célibataire','en couple'],
  ['Notre mariage a eu lieu hier à la commune.','marié','fiancé'],
  ['Hier, nous avons fêté nos fiançailles. Le mariage sera en juin.','fiancé','marié'],
  ['Notre séparation est récente. Nous ne vivons plus ensemble.','séparé','en couple'],
  ['Nous avons signé les papiers du divorce hier.','divorcé','fiancé'],
]

function preposition(i:number,t:number){
  const forme=['en couple','séparé','fiancé','marié'][t]
  const prep=['avec','de','à','à'][t]
  const k=i+t*2, qui=nom(k)
  const autre=adulte(i+3+t*3)
  const cible=qui===autre?adulte(i+5+t*3):autre
  return [qui+' est '+etat(pronom(k),forme)+' … '+cible+'.',prep]
}
export function civil(id:number,seed:number):Cas[] {
  return banque(50,i=>{
    const p=pronom(i),a=nom(i),b=adulte(i+3)
    const j=i%5,k=(i+1+Math.floor(i/5)%4)%5
    const mot=unite(j)
    if(id===1052) {
      const x=i+1,y=i+3+Math.floor(i/2)%2
      const elles=paire(x,y),adj=etat(p,i%6===0?'célibataire':mot)
      const pluriel=etat(elles,unite(k))
      return cas(i,[etiquette(i)+' · « Je suis '+adj+'. »',maj(p)+' est '+adj+'.',
        nom(x)+' et '+nom(y)+' ('+elles+') · « Nous sommes '+pluriel+'. »',
        maj(elles)+(pluriel==='en couple'?' forment un couple.':' sont '+pluriel+'.')])
    }
    if(id===1053)return cas(i,preposition(i,i%3+1))
    if(id===1054)return cas(i,mélange(seed+i*393,[ '0','1',i%2?'2':'3' ]).flatMap(t=>preposition(i,Number(t))))
    if(id===1055)return cas(i,(i%2?[0,1]:[1,0]).flatMap(t=>preposition(i+7,Number(t))))
    if(id===1056){
      const trio=[0,1,i%2?2:3].map((t,k)=>{
        const [phrase,prep]=preposition(i+11,t)
        const fausse=k===i%3
        return {phrase:phrase.replace('…',fausse?['de','à','de'][k]:prep),juste:phrase.replace('…',prep),fausse}
      })
      const ordre=mélange(seed+i*17,['0','1','2']).map(k=>trio[Number(k)])
      return cas(i,[ordre[0].phrase,'ABC'[ordre.findIndex(r=>r.fausse)],ordre[1].phrase,ordre[2].phrase,ordre.find(r=>r.fausse)!.juste])
    }
    if(id===1057) {
      const [msg,cible,avant]=changements[(i+Math.floor(i/10))%10]
      return cas(i,[etiquette(i)+' · « '+msg.replace('seul ',p==='elle'?'seule ':'seul ')+' »',
        a+' est '+etat(p,cible)+'.',a+' est '+etat(p,avant)+'.',cible])
    }
    if(id===1058){
      // Un couple réunit deux portraits adultes issus de deux arbres différents.
      const j=i%2?i:i+1
      const lui=personnes[j],elle=personnes[(j-1+(i%2?6:12))%personnes.length]
      const etape=['fiancé','marié','en couple'][i%3]
      return cas(i,[lui.nom+' est '+etape+(etape==='en couple'?' avec ':' à ')+elle.nom+'.',
        'Ils sont '+etat('ils',etape)+'.',lui.nom+' (il)',elle.nom+' (elle)'],[lui.image,elle.image])
    }
    if(id===1059) {
      const lien=i%3===0?'marié':i%3===1?'fiancé':'en couple'
      const action=lien==='marié'?'mariage':lien==='fiancé'?'fiançailles':'en couple'
      return cas(i,[marques(etiquette(i),action,b),a+' est '+etat(p,lien)+(lien==='en couple'?' avec ':' à ')+b+'.'])
    }
    function legende(n:number,pos:number){
      const m=n+2+Math.floor(n/2)%2,noms=nom(n)+' et '+nom(m),qui=paire(n,m)
      return [marques(noms+' ('+qui+')',mots[pos]),noms+' sont '+etat(qui,unite(pos))+'.']
    }
    return cas(i,[...legende(i+3,j),...legende(i+9,k)])
  })
}

// Les relations sont explicitement indiquées sur les cartes. Un lien par
// mariage ne sert jamais à deviner un parrainage ou une filiation.
const enfants=['Léo','Ana','Louise','Emma','Idris','Inès','Thomas','Alice','Tim','Omar','Luc','Eva','Sara','Adam','Manon','Anna','Nils','Ali','Louis','Inaya']
const age=(i:number)=>enfants[i%enfants.length]
const repere=[
  ['le père','la mère','fils','fille'],['l’oncle','la tante','neveu','nièce'],
  ['le grand-père','la grand-mère','petit-fils','petite-fille'],
]
const filles=['Alice','Ana','Louise','Emma','Eva','Inès','Sonia','Elena','Inaya','Laura']
const fils=['Mario','Victorino','Lino','Léo','Ivan','Nils','Omar','Idris','Benjamin','Ali']
export function parente(id:number):Cas[] {
  return banque(50,i=>{
    const femme=i%2===0,p=pronom(i)
    const x=nom(i), y=nom(i+3)
    const enfant=age(i+5)
    const enfant2=age(i+8)
    const lienAdulte=femme?'la tante':'l’oncle'
    const parent=femme?'la mère':'le père'
    const fratrie=femme?'la sœur':'le frère'
    if(id===1061)return cas(i,[x+' est '+lienAdulte+' …'+enfant+' et …'+enfant2+'.',de(enfant),de(enfant2),etiquette(i),etiquette(i+3),enfant,enfant2])
    if(id===1062) {
      const a=i%3===0?'une sœur':'un frère'
      const f=i%3===0?i+2-(i%2):i+3-(i%2)
      const enfantF=i%4<2,d=enfantF?filles[i%10]:fils[i%10]
      const qui=nom(f)===d?nom(f+4):nom(f)
      const intro=etiquette(i)+' a '+a+', '+qui+'. '+qui+' a '+(enfantF?'une fille':'un fils')+', '+d+'.'
      return cas(i,[intro,femme?'tante':'oncle',x+' est '+(femme?'la ':'l’')+'… '+lien(d)+'.'])
    }
    if(id===1063) {
      const b=adulte(i+3),c=adulte(i+7),d=adulte(i+9),e=adulte(i+2),f=adulte(i+4)
      const q=[b+' est en couple','avec '+c,d+' est '+(i%2?'la mère':'le père'),'de '+e,x+' est '+accord(p,'fiancé'),'à '+f]
      const titre=marques('Couple '+b+' et '+c,d+(i%2?', mère de ':', père de ')+e,'Fiançailles de '+x+' et '+f)
      return cas(i,[titre,...q])
    }
    if(id===1064) {
      const cles=i%3===0?['avec',de(enfant)]:['à',de(enfant)]
      const couple=i%3===0?'en couple':accord(p,i%3===1?'fiancé':'marié')
      const base=x+' est '+couple+' … '+y+' et '+p+' est '+parent+' …'+enfant+'.'
      return cas(i,[base,...cles])
    }
    const relation=repere[Math.floor(i/2)%repere.length]
    const terme=relation[femme?1:0]
    if(id===1065) {
      const mot=i%3===0?fratrie:terme
      const depart=x+' est '+mot
      return cas(i,[depart+' à '+enfant+'.',depart+' '+lien(enfant)+'.'])
    }
    if(id===1066)return cas(i,[x+' est '+parent+' '+lien(enfant)+'.',x,enfant,parent],[], 'nvnsn')
    if(id===1067){
      const fille=i%4===0||i%4===1
      const qui=fille?filles[i%10]:fils[i%10]
      return cas(i,[x+' est '+terme+' '+lien(qui)+'.',qui+' est '+(fille?'la ':'le ')+relation[fille?3:2]+' '+lien(x)+'.',qui+(fille?' est une fille.':' est un garçon.')])
    }
    if(id===1068) {
      const b=nom(i+(i>=30?7:3)), epoux=nom(i+5)
      const beau=femme?'belle-mère':'beau-père',union=pronom(i+5)==='elle'?'belle-fille':'gendre'
      return cas(i,[epoux+' est '+(union==='gendre'?'le ':'la ')+'… '+lien(x)+'.',union,x+' est '+(femme?'la ':'le ')+'… '+lien(epoux)+'.',beau,
        etiquette(i),b,etiquette(i+5)])
    }
    if(id===1069){
      const a=personnes[(i*2+1)%personnes.length],b=personnes[(i*2+4)%personnes.length]
      const child=[age(i),age(i+1),age(i+2)].find(n=>n!==a.nom&&n!==b.nom)!
      return cas(i,[a.nom+' · parrain',a.nom+' est le parrain '+lien(child)+'.',b.nom+' · marraine',b.nom+' est la marraine '+lien(child)+'.',child],[a.image,b.image])
    }
    const enfantF=i%4===1||i%4===2
    const role=enfantF?'la fille':'le fils'
    const z=nom(i+2),d=enfantF?filles[i%10]:fils[i%10]
    const couple=x+' est en couple avec '+z+'.'
    const proche=y+' est '+(femme?'le frère':'la sœur')+' '+lien(x)+'.'
    const generation=y+' est '+(femme?'l’oncle':'la tante')+' '+lien(d)+'.'
    const question='Qui est '+d+' pour '+y+' ?'
    const reponse=d+' est '+(enfantF?'la nièce':'le neveu')+' '+lien(y)+'.'
    return cas(i,[etiquette(i),couple,etiquette(i+3),etiquette(i+2),d+(enfantF?' (elle)':' (il)'),question,reponse,role,proche,generation])
  })
}
