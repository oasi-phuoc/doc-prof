import { createRng, shuffle } from '@/math/rng'
import { series, checkGap, type Field } from '../../../comprehension/practice'
import type { Etape } from '../parcours'
import { join } from '../support'

export type Nom = {
  nom:string
  forme:string
  feminin:boolean
  pluriel:boolean
  image:string
}
export type Lecon = {
  formes:string[]
  mots:Nom[]
  consignes:{
    relier:string
    indice:[string,string]
    genre:string
    classer:string
    aller:[string,string]
    retour:[string,string]
    changer:[string,string,string]
    remplacer:[string,string]
    images:[string,string]
    tableau:[string,string,string]
    repondre:string
    demander:string
  }
  // Le signe … marque la place du déterminant. Le nom reste visible.
  debuts:string[]
  illustres?:string[]
  refus?:string[][]
  indice:(mot:Nom)=>string
  transformations:string[][]
  changer:(mot:Nom,autre:Nom)=>string[]
  remplacer:(mot:Nom)=>string[][]
  tableau:string[][]|((mot:Nom)=>string[])
  erreur?:(mot:Nom)=>string
  dialogues:(mot:Nom)=>string[][]
}
type Format='relier'|'choix'|'indice'|'genre'|'classer'|'aller'|'retour'|'changer'|'remplacer'|'images'|'corriger'|'tableau'|'repondre'|'demander'|'ordre'
export type Atelier = {
  type:Format
  etape:Etape
  champs:Field[]
  lignes:string[][]
  exemple?:string
  titres?:string[]
  lecon:Lecon
}
export function parcours(debut:number,lecon:Lecon){
  const {mots,formes,consignes:c,transformations}=lecon
  const resultat:Record<number,Atelier>={}
  function ajouter(type:Format,titre:string,consigne:string,quantite:number,champs:Field[],lignes:string[][],aide:string,exemple?:string,titres?:string[]){
    const capacite=type==='relier'?formes.length:lignes.length
    resultat[debut++]={type,etape:[titre,consigne,quantite,capacite,aide],champs,lignes,exemple,titres,lecon}
  }
  const choix={label:'Forme correcte',choices:formes}
  const phrases=mots.flatMap(m=>lecon.debuts.map(d=>[d+' …'+m.nom+'.',m.forme,m.nom]))
  const dialogues=[...mots.flatMap(lecon.dialogues),...lecon.refus??[]]
  const illustres=lecon.illustres??mots.map(m=>m.nom)
  const regle='Choisissez entre '+formes.join(' / ')+'.'
  ajouter('relier','Relier les éléments',c.relier,4,[choix,'Nom'],mots.map(m=>[m.forme,m.nom]),regle)
  ajouter('choix','Choisir la bonne forme','Entourez la bonne forme.',9,['Phrase avec …',choix],
    phrases.map(([p,f])=>[p,f]),regle)
  ajouter('indice',...c.indice,8,['Phrase avec …',choix,'Indice'],
    phrases.map(([p,f,n])=>[p,f,lecon.indice(mots.find(m=>m.nom===n)!)]),regle)
  ajouter('genre','Identifier le genre et le nombre',c.genre,7,
    ['Nom',choix,{label:'Genre',choices:['M','F']},{label:'Nombre',choices:['S','P']}],
    mots.map(m=>[m.nom,m.forme,m.feminin?'F':'M',m.pluriel?'P':'S']),'Cochez un genre et un nombre par ligne.')
  ajouter('classer','Classer les mots',c.classer,12,['Nom',choix],mots.map(m=>[m.nom,m.forme]),regle)
  ajouter('aller',...c.aller,5,['Départ','Réponse'],transformations,c.aller[1])
  ajouter('retour',...c.retour,5,['Départ','Réponse'],transformations.map(([a,b])=>[b,a]),c.retour[1])
  ajouter('changer',c.changer[0],c.changer[1],6,['Phrase','Réponse','Nouvel élément'],
    mots.flatMap(m=>mots.filter(n=>n.forme!==m.forme).map(n=>lecon.changer(m,n))),regle,c.changer[2])
  ajouter('remplacer','Remplacer le déterminant',c.remplacer[0],7,
    ['Départ avec …','Forme de départ','Phrase avec …',choix],mots.flatMap(lecon.remplacer),regle,c.remplacer[1])
  ajouter('images',...c.images,6,['Phrase avec …',choix,{label:'Illustration',choices:illustres}],
    phrases.filter(([, ,nom])=>illustres.includes(nom)),regle)
  ajouter('corriger','Corriger les erreurs','Corrigez la forme incorrecte. Réécrivez la phrase.',6,['Phrase incorrecte','Correction'],
    phrases.map(([p,f,n],i)=>{
      const faux=lecon.erreur?.(mots.find(m=>m.nom===n)!)??formes.filter(v=>v!==f)[i%(formes.length-1)]
      return [p.replace('…'+n,join(faux,n)),p.replace('…'+n,join(f,n))]
    }),'Corrigez la forme sans changer le nom.')
  ajouter('tableau','Compléter le tableau',c.tableau[0],7,c.tableau.slice(1),Array.isArray(lecon.tableau)?lecon.tableau:mots.map(lecon.tableau),c.tableau[0],undefined,c.tableau.slice(1))
  ajouter('repondre','Répondre aux questions',c.repondre,6,['Question','Réponse possible'],dialogues,'Acceptez toute réponse cohérente avec la forme attendue.')
  ajouter('demander','Poser la question',c.demander,6,['Réponse','Question possible'],dialogues.map(([q,r])=>[r,q]),'Acceptez toute question cohérente avec la réponse.')
  ajouter('ordre','Remettre les groupes dans l’ordre','Remettez les groupes dans l’ordre. Écrivez la phrase.',7,['Phrase complète'],
    phrases.map(([p,f,n])=>[p.replace('…'+n,join(f,n))]),'Vérifiez l’ordre des mots et la ponctuation.')
  return resultat
}

export function pratique(atelier:Atelier,unit:string,id:number,draw=0,quantite?:number,debut=0){
  const {type,etape,champs,lignes,lecon}=atelier
  const rng=createRng(draw+id)
  const melange=shuffle(rng,lignes)
  const index=debut%melange.length
  let liste=melange.slice(index).concat(melange.slice(0,index))
  // D’abord un exemple de chaque forme, puis un exemplaire de chaque
  // objet. Les autres formulations restent accessibles dans la banque.
  function prioriser(cle:(ligne:string[])=>string,uniques=false){
    const vus=new Set<string>()
    const suite:string[][]=[]
    liste=liste.filter(ligne=>{
      const valeur=cle(ligne)
      if(vus.has(valeur)){suite.push(ligne);return false}
      vus.add(valeur)
      return true
    })
    if(!uniques)liste.push(...suite)
  }
  if(type==='relier')prioriser(l=>l[0],true)
  if(type==='classer'||type==='genre')prioriser(l=>l[1])
  if(type==='images'||type==='choix'||type==='indice'){
    prioriser(l=>l[0].split('…')[1])
    prioriser(l=>l[1])
  }
  if(type==='aller'||type==='retour')prioriser(l=>l[0].split(' ').slice(-1)[0].replace(/[.]/g,''))
  if(type==='repondre'||type==='demander'){
    prioriser(l=>l[0].split(' ').slice(-2).join(' ').replace(/[.?]/g,'').trim())
  }
  if((type==='repondre'||type==='demander')&&lecon.refus){
    // Faire apparaître les deux intentions même dans une courte série.
    const premier=type==='repondre'?1:0
    prioriser(l=>l[premier].split(',')[0])
  }
  if(type==='tableau'&&Array.isArray(lecon.tableau)){
    prioriser(l=>l[0].split(' + ')[1])
    prioriser(l=>l[1].includes(' aux ')?'aux':'au')
  }
  if(type==='ordre'||type==='corriger'){
    const phrase=type==='ordre'?0:1
    const mots=lecon.mots.slice().sort((a,b)=>b.nom.length-a.nom.length)
    const cible=(l:string[])=>mots.find(m=>l[phrase].endsWith(m.nom+'.'))
    prioriser(l=>cible(l)?.nom??l[phrase])
    prioriser(l=>cible(l)?.forme??l[phrase])
  }
  if(type==='changer')prioriser(l=>l[2])
  if(type==='remplacer')prioriser(l=>l[0].split('…')[1])
  function verifier(v:string[]){
    if(v.length!==champs.length||v.some(s=>!s.trim()))return 'Complétez chaque champ.'
    if(['choix','indice','images','remplacer'].includes(type)){
      if(checkGap(v)||type==='remplacer'&&checkGap(v.slice(2)))return 'Gardez un signe « … » par phrase à compléter.'
    }
    if(type==='ordre'&&v[0].trim().split(/\s+/).length<3)return 'Écrivez une phrase de trois mots au minimum.'
    if(type==='relier'&&!lecon.formes.includes(v[0]))return 'Choisissez une forme de la liste.'
  }
  const banque=series(unit+'-g'+id,liste,quantite??etape[2],champs,l=>l,(_,v)=>v,1,verifier)
  banque.pool.preview=v=>v.join(' · ')
  return banque
}
