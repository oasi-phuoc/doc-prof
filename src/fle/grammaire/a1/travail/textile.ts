import {lecon,liste,modele} from '../cahier/modele'
import {article} from './rayon'
// Les fournisseurs indiquent uniquement des matières plausibles pour chaque article.
const catalogue:Record<string,string[]>={
  pull:['laine','coton','lin','polyester'],
  écharpe:['soie','laine','coton','nylon','lin','satin'],
  'tee-shirt':['lin','coton','polyester'],
  sac:['cuir','tissu','plastique','nylon','velours','coton'],
  veste:['velours','cuir','lin','laine','polyester'],
  ceinture:['cuir','tissu','métal'],
  robe:['soie','lin','dentelle','coton','velours','satin'],
  chemise:['coton','lin','soie','polyester'],
  jupe:['cuir','coton','laine','satin','lin'],
  bracelet:['métal','cuir','plastique'],
  foulard:['nylon','soie','coton','lin','satin'],
}
const matieres=[...new Set(Object.values(catalogue).flat())]
const mots=Object.keys(catalogue)
const produit=(label:string)=>liste(label,mots)
const matiere=(label:string)=>liste(label,matieres)
const descriptif=[produit('Article'),matiere('Matière')]
const tissages=mots.flatMap(mot=>catalogue[mot].map(m=>[mot,m]))
const marche=tissages.map(([mot,m])=>{
  const liste=catalogue[mot]
  const autre=liste[(liste.indexOf(m)+1)%liste.length]
  return [mot,m,autre]
})
const couples=tissages.map(([mot,m],i)=>{
  const suite=tissages.slice(i+7).concat(tissages)
  const autre=suite.find(([n,c])=>n!==mot&&c!==m)!
  return [mot,m,...autre]
})
couples[0]=['tee-shirt','lin','écharpe','soie']
const compatible=(article:string,m:string)=>catalogue[article].includes(m)
const probleme='Vérifiez que la matière fait partie du catalogue de cet article.'
const verifier=([nom,m,n]:string[])=>!compatible(nom,m)||n&&!compatible(nom,n)?probleme:n===m?'Choisissez deux matières différentes.':undefined
export const matiereComplete=(m:string)=>(['laine','soie','dentelle'].includes(m)?'la ':'le ')+m
export const pronom=(mot:string)=>article(mot).f?'Elle':'Il'
export const composition={
  matieres:lecon('matieres',6,{
    id:'etiquette-matiere',title:'Présenter une matière avec « en »',
    scene:['De quelle matière est cette écharpe ?','Elle est [en] laine.'],
    rule:'Pour indiquer la matière, j’ajoute « en » après le nom de l’article ou après le verbe « être ».',
    head:['Sur l’étiquette','Dans le catalogue'],
    rows:[['Le coton','Un tee-shirt [en coton]'],['La soie','Une écharpe [en soie]'],['Le cuir','Un sac [en cuir]']],
    change:'Groupe de mots ou phrase ?',why:'Pour former une phrase complète, je reprends le nom ou je le remplace par « il » ou « elle ». Je place « être » avant la matière.',
    pairs:[['Un pull [en laine]','Il [est en laine].'],['Une veste [en lin]','Elle [est en lin].']],
    remember:'Après « en », la matière s’écrit sans « le » ou « la ». Deux sacs en tissu, une robe en dentelle.',
  },{
    481:modele('Lire la composition','Reliez chaque étiquette à la légende qui convient.',2,
      'La composition se lit sous le nom de l’article. « 100 % coton » correspond à « en coton ».',
      [...descriptif,matiere('Deuxième matière')],marche,verifier),
    482:modele('Écrire le descriptif','Réunissez les mots de chaque paire avec « en ».',2,
      'Gardez le premier article. Enlevez le déterminant de la matière après « en ».',
      [...descriptif,produit('Autre article'),matiere('Autre matière')],couples,([a,b,c,d])=>verifier([a,b])??verifier([c,d])??(a===c?'Choisissez deux articles différents.':undefined)),
    483:modele('Répondre au client','Répondez avec une phrase qui contient « être » et « en ».',3,
      'Réponse possible. Le nom de l’article peut être remplacé par « il » ou « elle ».',
      descriptif,tissages,verifier),
    484:modele('Contrôler le colis','Choisissez l’article qui correspond à la commande. Justifiez avec « en ».',2,
      'Réponse possible. Précisez la lettre de l’article, puis sa composition avec « en ».',
      [produit('Article'),matiere('Commande'),matiere('Autre étiquette')],marche.map(([a,b,c])=>[a,c,b]),verifier),
  }),
}
