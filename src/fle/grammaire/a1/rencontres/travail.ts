import { etreRows } from '../../etre'
import { countries } from '../../origine'
import trades from '../../../vocabulaire/metiers.json'
import { banque, cas, marques, mélange, nom, personnes, role, variantes, type Cas } from './principes'

const depart=['Je viens','Tu viens','Elle vient','Il vient','Nous venons','Vous venez','Elles viennent','Ils viennent']
const destination=['Sion','Berne','Zurich','Fribourg','Genève','Vevey','Bâle','Lausanne']
const pays=[...countries,countries[0]]
const prenoms=['Nora','Sofia','Ana','Inès','Yara','Chloé','Nina','Clara','Julia','Lina','Maya','Eva']

export function nationalites(id:number,seed:number):Cas[] {
  if(id===1019 || id===1020)return etreRows(id===1019?'choix':'images',seed).map((r,i)=>{
    if(r.kind==='images')return cas(i,[r.sentence,'ABC'[r.images.indexOf(r.file)]],r.images.map(role))
    if(r.kind==='choix')return cas(i,[r.subject+' … '+r.end,r.verb,...r.choices])
    throw new Error('Série de conjugaison inconnue')
  })
  return pays.map((c,i)=>{
    const p=personnes[i]
    if(id===1016 || id===1017){
      const sujet=depart[(i+(id===1017?3:0))%depart.length]
      return cas(i,[sujet+' …'+c.country+'.',c.form.trim(),c.word,destination[i%8]],[c.image])
    }
    if(id===1018)return cas(i,[p.nom,p.nom+' vient '+c.origin+'.',c.country],[p.image])
    const feminin=p.pronom==='elle'
    const nationalite=feminin?c.female:c.male
    if(id===1021)return cas(i,[marques(p.nom+' ('+p.pronom+')','nationalité '+nationalite),nationalite,
      p.nom+' est … ('+(feminin?c.male:c.female)+').'])
    if(id===1022) {
      const a=prenoms[i%12],b=prenoms[(i+5)%12]
      return cas(i,[a+' est '+c.female+'.',a+' et '+b+' sont '+c.female+'s.',b+' est '+c.female+'.'])
    }
    // Le pays de provenance ne donne jamais la réponse de nationalité.
    const autre=countries[(i+7)%countries.length]
    return cas(i,[p.nom+' ('+p.pronom+')','Je viens '+autre.origin+'.',autre.country,'Je suis '+nationalite+'.',nationalite])
  })
}

const postes=[
  ['en cuisine','préparer les repas','prépare les repas','une casserole','des couteaux'],
  ['en salle','servir les clients','sert les clients','un carnet','des plateaux'],
  ['au salon de coiffure','couper les cheveux','coupe les cheveux','un peigne','des ciseaux'],
  ['au dépôt','livrer les colis','livre les colis','une camionnette','des colis'],
  ['au magasin','conseiller les clients','conseille les clients','un badge','des articles à vendre'],
  ['à la caisse','encaisser les achats','encaisse les achats','une caisse','des tickets'],
  ['au garage','réparer les voitures','répare les voitures','une boîte à outils','des clés'],
  ['dans le bus','conduire le bus','conduit le bus','un permis','des véhicules'],
  ['à l’école','donner des cours','donne des cours','un tableau','des livres'],
  ['au secrétariat','classer les dossiers','classe les dossiers','un classeur','des ordinateurs'],
  ['à la boulangerie','préparer le pain','prépare le pain','un four','des fours'],
  ['à la boucherie','couper la viande','coupe la viande','un couteau','des tabliers'],
  ['dans le train','vérifier les billets','vérifie les billets','un lecteur de billets','des lecteurs de billets'],
  ['à la caserne','éteindre les incendies','éteint les incendies','un camion','des casques'],
  ['au commissariat','surveiller les rues','surveille les rues','un uniforme','des radios'],
]
const avoir=['ai','as','a','avons','avez','ont']
const sujets=['J’','Tu','Elle','Nous','Vous','Ils']
const pluriel=(metier:string)=>metier.replace(/^([^ ]+)/,'$1s')

export function metiers(id:number,seed:number):Cas[] {
  if(id===1027)return banque(54,i=>{
    const k=(i+3)%6
    const objet=i===0?'une tenue de travail':i<=15?trades[i-1].object:i<=30?postes[i-16][3]:i<=45?postes[i-31][4]:
      ['des chaussures de sécurité','des gants','une tablette','une veste de travail','des badges','un téléphone','des lunettes de protection','un stylo'][i-46]
    return cas(i,[sujets[k]+(k?' ':'')+'… '+objet+'.',avoir[k],...variantes(seed+7019*i,avoir[k],avoir)])
  })
  const double=id===1028||id===1029
  return banque(double?60:30,i=>{
    const j=Math.floor(i/2)%15, f=i%2, groupe=i>=30
    const job=trades[j], lieu=postes[j]
    const prenom=(f?job.woman:job.man).split(' ')[0]
    const p=f?'Elle':'Il'
    const mot=f?job.female:job.male
    const image=[job.pictures[f].src]
    if(id===1024)return cas(i,[prenom+' ('+p.toLowerCase()+') travaille '+lieu[0]+'.',mot,p+' est ….',...mélange(seed+i,[job.male,job.female])],image)
    if(id===1025)return cas(i,[p+' est '+mot+'.','C’est '+(f?'une ':'un ')+mot+'.'])
    if(id===1026) {
      const k=(j+2)*2+(f?0:1)
      const autre=nom(k)===prenom?nom(k+2):nom(k)
      return cas(i,[prenom+' est '+mot+'.',pluriel(mot),autre+' aussi.',prenom+' et '+autre+' sont ….'])
    }
    const equipement=groupe?lieu[4]:job.object
    if(id===1028)return cas(i,[(groupe?'Les '+pluriel(mot):(/^[aeiou]/.test(mot)?'L’':f?'La ':'Le ')+mot)+' … '+equipement+'.',groupe?'ont':'a'],image)
    if(id===1029){
      const [qui,etre,possede]=groupe?[['Nous','sommes','avons'],['Vous','êtes','avez'],[p+'s','sont','ont']][j%3]:
        [[p,'est','a'],['Tu','es','as'],['Vous','êtes','avez']][j%3]
      return cas(i,[qui+' … '+(groupe?pluriel(mot):mot)+'.',etre,qui+' … '+equipement+'.',possede],image)
    }
    return cas(i,[p+' · '+mot,p+' '+lieu[2]+'.',lieu[1],p+' a '+lieu[3]+'.','avoir '+lieu[3]],image)
  })
}
