import {createRng,shuffle} from '@/math/rng'
import {series} from '../../comprehension/practice'
import {debutAtelier,etape} from './parcours'
import {cartons} from './cartons'

// Tâches de la fête de classe. La vignette montre l'objet sur lequel on agit.
// Chaque ligne propose une action différente. Les verbes sont réguliers en -er.
export const preparatifs=`
préparer/la musique/musique
décorer/la salle/decoration-de-fete
accrocher/les photos/photo
installer/les tables/table
emballer/le cadeau/cadeau
allumer/les bougies/bougie
distribuer/les invitations/invitation
couper/le gâteau/gateau
photographier/le groupe/appareil-photo
apporter/une guitare/guitare
poser/les assiettes/assiette
aligner/les chaises/chaise
former/un bouquet/bouquet
monter/les cartons/carton
préparer/une surprise/cadeau
gonfler/les ballons/ballon
préparer/le buffet/table
fermer/les enveloppes/enveloppe
chanter/une chanson/musique
inviter/les voisins/invitation
coller/les décorations/decoration-de-fete
jouer/du piano/piano
découper/les cartes/carte
installer/les bancs/banc
cuisiner/une soupe/soupe
laver/les verres/verre
installer/le panneau/panneau
commander/des fleurs/bouquet
trier/les photos/photo
préparer/le jus d’orange/jus-dorange
décorer/le gâteau/gateau
présenter/les cadeaux/cadeau
fabriquer/une étoile en papier/feuille-de-papier
compter/les tasses/tasse
poser/les corbeilles de pain/pain
cacher/la boîte de chocolats/boite-de-chocolats
couper/les pizzas/pizza
presser/les citrons/citron
apporter/les boissons/limonade
laver/les fraises/fraise
découper/les pommes/pomme
préparer/le café/cafe
distribuer/les biscuits/biscuit
parfumer/le thé/the
poser/les saladiers/saladier
transporter/les paniers/panier
brancher/la radio/radio
retirer/les décorations/decoration-de-fete
emporter/les chaises/chaise
rapporter/le matériel de musique/guitare
`.trim().split('\n').map((row,ref)=>{
  const [verbe,objet,mot]=row.split('/')
  return {ref,verbe,objet,image:'/lib/images/grammaire/fle/parcours/a2-mot-'+mot+'.webp'}
})
type Tache=typeof preparatifs[number]
const terminaisons={je:'e',tu:'es',il:'e',nous:'ons',vous:'ez',ils:'ent'}
type Sujet=keyof typeof terminaisons
function present({verbe,objet}:Tache,p:Sujet) {
  return verbe.slice(0,-2)+terminaisons[p]+' '+objet+'.'
}
function avecJe(t:Tache) {
  return (/^[aéeiou]/.test(t.verbe)?'J’':'Je ')+present(t,'je')
}
const champs:Record<number,string[]>={
  181:['Premier sujet','Première fin associée','Deuxième sujet','Deuxième fin associée'],
  182:['Sujet','Verbe conjugué','Complément','Infinitif'],
  183:['Tâche initiale','Phrase au pluriel','Nouveaux responsables'],
  184:['Première tâche','Dernière phrase corrigée','Deuxième tâche','Phrase à corriger'],
  185:['Ma tâche','Ma phrase','Tâche du groupe','Phrase du groupe'],
}
export type LigneFete={ref:number,texte:string[],inverse:boolean,image?:string}

export function pratiqueFete(id:number,draw:number,n?:number,start?:number){
  const rng=createRng(draw+181)
  const ordre=shuffle(rng,preparatifs)
  const debut=(start??debutAtelier('a1-l03',id)-debutAtelier('a1-l03',181))%ordre.length
  const paires=Array.from({length:25},()=>shuffle(rng,[true,false])).flat()
  const lignes=ordre.slice(debut).concat(ordre.slice(0,debut)).map((t,i):LigneFete=>{
    const {ref,verbe,objet,image}=t
    const {auteur,destinataire}=cartons[ref]
    const [u,v]=[17,31].map(p=>ordre[(debut+i+p)%ordre.length])
    const base={ref,inverse:paires[i]}
    if(id===181){
      const groupes:[string,Sujet,string,Sujet][]=[
        ['Nous','nous','Vous','vous'],[auteur,'il','Les invités','ils'],
        ['Tu','tu','Nous','nous'],['Les bénévoles','ils','Vous','vous'],
        [auteur+' et '+destinataire,'ils','Tu','tu'],
      ]
      const [a,p,b,q]=groupes[i%groupes.length]
      return {...base,texte:[a,present(t,p),b,present(u,q)]}
    }
    if(id===182){
      const sujets:[string,Sujet][]=[[auteur+' et '+destinataire,'ils'],['Nous','nous'],['Vous','vous'],[auteur,'il'],['Tu','tu']]
      const [s,p]=sujets[i%sujets.length]
      return {...base,image,texte:[s,verbe.slice(0,-2)+terminaisons[p],objet,verbe]}
    }
    if(id===183){
      const deux=auteur+' et '+destinataire
      return {...base,texte:[auteur+' '+present(t,'il'),deux+' '+present(t,'ils'),deux]}
    }
    if(id===184){
      const fautes:[string,Sujet,Sujet][]=[['Nous','nous','ils'],['Vous','vous','nous'],[auteur,'il','tu'],['Les invités','ils','il']]
      const [s,bon,faux]=fautes[i%fautes.length]
      return {...base,texte:[avecJe(u),s+' '+present(t,bon),'Tu '+present(v,'tu'),s+' '+present(t,faux)]}
    }
    return {...base,texte:[verbe+' '+objet,avecJe(t),u.verbe+' '+u.objet,'Nous '+present(u,'nous')]}
  })
  return series<LigneFete>('a1-l03-g'+id,lignes,n??etape('a1-l03',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte,image:texte[2]===r.texte[2]?r.image:undefined}),1,([a,b,c,d])=>{
      if(id===181&&(a===c || b===d))return 'Distinguez les deux sujets et les deux tâches.'
      if(id===182&&!d.endsWith('er'))return 'Choisissez un verbe en -er.'
      if(id===184&&b===d)return 'Gardez une erreur dans la dernière phrase.'
    })
}
