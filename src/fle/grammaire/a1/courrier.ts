import {createRng,shuffle} from '@/math/rng'
import {series,type Field} from '../../comprehension/practice'
import lexique from '../../dossier/banques.json'
import {debutAtelier,etape} from './parcours'

// Un avis présente un objet, puis le reprend. Le message à écrire demande
// d’indiquer le lieu. Les reprises de lieux ont leur propre série.
export const supports=[
  ['colis','un','le'],['enveloppe','une','l’'],['lettre','une','la'],
  ['paquet','un','le'],['avis','un','l’'],['carte','une','la'],
] as const
export const articles=['le','la','l’']
const enveloppe=lexique.adresse.find(c=>c.word==='l’enveloppe')!.image
const paquet=lexique.adresse.find(c=>c.word==='le colis')!.image
export const objets=[
  {nom:'colis',image:paquet},
  {nom:'enveloppe',image:enveloppe},
  {nom:'lettre',image:'/lib/images/tcf/co/qcm/mobile-a2/detoures/lettre-dans-une-enveloppe-047b.webp'},
  {nom:'carte',image:'/lib/images/grammaire/fle/vocabulaire/carte-postale.webp'},
  {nom:'avis',image:'/lib/images/vie-scolaire/lexique/avis.webp'},
  {nom:'paquet',image:'/lib/images/vocabulaire/objets/paquet.webp'},
]
export const avis=`
colis/La factrice apporte/Je signe pour/à la réception
enveloppe/Le voisin me donne/Je ferme/dans le tiroir
lettre/Paul écrit/Mila poste/à la poste
paquet/Un client dépose/Le facteur pèse/sur la balance
avis/La poste envoie/Je lis/dans la boîte aux lettres
carte/Anna reçoit/Elle montre/près du calendrier
colis/On attend/Le concierge prend/chez le concierge
enveloppe/Je prépare pour toi/Tu ouvres/sur le bureau
lettre/La mairie poste/Vous gardez/dans le dossier bleu
paquet/La boutique prépare/Je récupère/à la caisse
avis/Nous recevons/Le gardien affiche/sur la porte
carte/Le facteur trouve/Il examine/sous la sonnette
colis/Une camionnette transporte/Nous déchargeons/devant le garage
enveloppe/Il reste/Je timbre/à côté des timbres
lettre/La factrice tient/Elle distribue/dans le sac jaune
paquet/Un voisin prend pour moi/Il protège/à l’abri de la pluie
avis/La factrice laisse/Vous cherchez/près de la porte
carte/Mes amis écrivent/Je relis/à côté des photos
colis/Je prépare/Tu reçois/rue du Lac
enveloppe/Sur la table, il y a/J’emporte/sur la table du salon
lettre/Mon frère envoie/Je lis/au bureau du premier étage
paquet/Je vais chercher/Je rapporte/à la maison
avis/La régie publie/Les voisins regardent/dans le hall
carte/Je choisis/J’achète/dans la vitrine
colis/On vient de livrer/Le gardien range/sous l’escalier
enveloppe/Un collègue apporte/Nous vérifions/dans le panier
lettre/Un étudiant attend/Le secrétariat reçoit/au secrétariat
paquet/Le chauffeur cherche/Nous retrouvons/dans la camionnette
avis/La concierge prépare/Lina colle/à côté de l’ascenseur
carte/Une amie m’offre/J’accroche/au mur
colis/La famille envoie/L’agent contrôle/à la douane
enveloppe/Le bureau fournit/Je remplis/à côté du formulaire
lettre/Le directeur dicte/Son collègue imprime/près de l’imprimante
paquet/La libraire apporte/Elle pose/sur le comptoir
avis/Le concierge rédige/Je garde/dans mon portefeuille
carte/La vendeuse me montre/J’emporte/dans mon sac
colis/Le magasin renvoie/Le client suit/au centre de tri
enveloppe/J’utilise/Je dépose/dans la boîte jaune
lettre/On me remet à l’entrée/Je plie/dans ma poche
paquet/La poste livre/Vous ouvrez/à l’accueil
avis/Une entreprise dépose/La voisine lit/au rez-de-chaussée
carte/Vous cherchez/Ma sœur retrouve/sous une pile de journaux
colis/Mon père fait livrer/Je laisse/au deuxième étage
enveloppe/Une voisine perd/Je ramasse/par terre
lettre/Le courrier contient/Maman ouvre/dans le panier du courrier
paquet/Un collègue dépose/J’étiquette/à l’entrepôt
avis/Le magasin affiche/Le client photographie/sur la vitrine
carte/Le bureau reçoit/Je classe/dans la chemise verte
colis/La cliente apporte/Le vendeur emballe/sur la table de travail
enveloppe/Un ami oublie/Je retrouve/sur le banc de l’arrêt
`.trim().split('\n').map((ligne,i)=>{
  const [nom,verbe,action,lieu]=ligne.split('/')
  const [,premier,article]=supports.find(s=>s[0]===nom)!
  return {ref:i+1,nom,premier,article,verbe,action,lieu}
})

// Les indications de rue et d’étage ne sont jamais des noms propres à compléter.
const reperes=[
  ['Il y a une nouvelle rue ici.','Le facteur traverse','rue','la'],
  ['Le client indique un étage.','Je vérifie','étage','l’'],
  ['Il y a une sonnette à droite.','Julie cherche','sonnette','la'],
  ['Une factrice arrive à vélo.','Paul salue','factrice','la'],
  ['Il manque un code postal.','Le livreur demande','code postal','le'],
  ['Luc indique un numéro de rue.','Je note','numéro de rue','le'],
  ['L’agence propose un rez-de-chaussée.','Vous visitez','rez-de-chaussée','le'],
  ['La boîte porte une adresse.','Vous lisez','adresse','l’'],
  ['La maison a une boîte aux lettres.','La gardienne ouvre','boîte aux lettres','la'],
  ['Un facteur attend dehors.','Mia remercie','facteur','le'],
  ['Le panneau indique une ville.','Le chauffeur reconnaît','ville','la'],
  ['On cherche un village près du lac.','Je trouve','village','le'],
  ['Le plan indique un quartier.','Le livreur connaît','quartier','le'],
  ['Mon ami habite dans une commune suisse.','Nous traversons','commune','la'],
  ['Un immeuble se trouve au bout de la rue.','Je vois','immeuble','l’'],
]
const lieux=[
  ['rue','une','J’habite dans une rue calme.','est courte.'],
  ['ville','une','On visite une ville au bord du lac.','a deux gares.'],
  ['village','un','Nous habitons dans un village.','est près de Sion.'],
  ['quartier','un','Je découvre un quartier de Lausanne.','est près du centre.'],
  ['maison','une','La factrice arrive devant une maison.','a un portail vert.'],
  ['hameau','un','Le facteur traverse un hameau.','a six maisons.'],
  ['place','une','Au bout de la rue, il y a une place.','est très grande.'],
  ['bureau de poste','un','Je cherche un bureau de poste.','est au coin de la rue.'],
  ['gare','une','Derrière la poste, il y a une gare.','est petite.'],
  ['bâtiment','un','Le livreur entre dans un bâtiment.','a dix étages.'],
  ['commune','une','Lina habite dans une commune du Valais.','a deux écoles.'],
  ['garage','un','Je vois un garage près du numéro cinq.','est ouvert.'],
]
const paires=[
  ['colis','lettre'],['enveloppe','avis'],['carte','paquet'],
  ['lettre','avis'],['colis','carte'],['paquet','enveloppe'],
]
export const suiteEnvoi:Record<string,string>={
  colis:'Le colis est lourd.',lettre:'La lettre est pliée.',enveloppe:'L’enveloppe est fermée.',
  avis:'L’avis est daté.',carte:'La carte est signée.',paquet:'Le paquet est fragile.',
}
const choixObjet={label:'Premier envoi',choices:objets.map(o=>o.nom)}
const champs:Record<number,Field[]>={
  201:['Lieu de livraison',choixObjet,{...choixObjet,label:'Deuxième envoi'}],
  202:['Première phrase','Début de la deuxième phrase','Nom',{label:'Article de reprise',choices:articles}],
  203:[{label:'Lieu',choices:lieux.map(([nom])=>nom)},{label:'Première mention',choices:['un','une']},'Première phrase','Suite après le nom'],
  204:['Objet',{label:'Première mention',choices:['un','une']},{label:'Reprise',choices:articles},'Lieu'],
}
export type Avis={ref:number,texte:string[],inverse:boolean,objet?:typeof objets[number]}
function donnees(id:number,draw:number,start?:number):Avis[]{
  const ordre=shuffle(createRng(draw),avis)
  const rng=createRng(19+draw)
  const destinations=shuffle(rng,['à la réception','au premier étage','à l’accueil','à cette adresse','au bureau 12','chez le concierge'])
  const inverse=rng()<.5
  if(id===201)return shuffle(rng,paires).map(([a,b],i)=>{
    const objet=objets.find(o=>o.nom===a)!
    return {ref:i+1,objet,inverse:inverse===(i%2===1),texte:[destinations[i],a,b]}
  })
  if(id===203)return shuffle(rng,lieux).map((texte,i)=>({ref:i+1,texte,inverse:inverse===(i%2===1)}))
  const debut=(start??(id===202?0:debutAtelier('adresse',id)-etape('adresse',201)![2]-etape('adresse',203)![2]))%ordre.length
  return ordre.slice(debut).concat(ordre.slice(0,debut)).map(({ref,nom,verbe,action,lieu,premier,article})=>{
    const texte=id===202 && ref<=reperes.length?reperes[ref-1]:id===202?[verbe+' '+premier+' '+nom+'.',action,nom,article]
      :[nom,premier,article,lieu]
    return {ref,inverse:false,texte}
  })
}
export function pratiqueAvis(id:number,draw:number,n?:number,start?:number){
  const resultat=series('adresse-g'+id,donnees(id,draw,start),n??etape('adresse',id)![2],champs[id],
    r=>r.texte,(r,texte)=>({...r,texte}),1,([a,b,c,d])=>{
      if(id===201&&(b===c||!suiteEnvoi[b]||!suiteEnvoi[c]))return 'Choisissez deux envois différents.'
      const mot=id===202?c:a
      const support=supports.find(s=>s[0]===mot)
      if(id===202 && !a.toLowerCase().includes(' '+c.toLowerCase()))return 'Le nom à reprendre doit figurer dans la première phrase.'
      if(support&&id===202&&d!==support[2])return 'Vérifiez l’article de reprise.'
      if(id===203&&!support&&(lieux.find(l=>l[0]===a)?.[1]!==b||!c.toLowerCase().includes(b+' '+a)))return 'Présentez le lieu avec son article dans la première phrase.'
      if(support&&(id===203||id===204)&&(support[1]!==b || id===204&&support[2]!==c))return 'Vérifiez le genre et l’élision devant le nom.'
    })
  resultat.pool.preview=([a,b,c,d])=>id===201?b+' et '+c+' · '+a
    :id===203?c+' '+(b==='un'?'Le':'La')+' '+a+' '+d:id===204?b+' '+a+' · '+d:a
  return resultat
}
