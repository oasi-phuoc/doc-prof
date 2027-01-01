import {lecon,liste,modele,distincts} from '../cahier/modele'
import {lines} from '../support'
import {article,paires} from './rayon'
const habits=['veste','pantalon','manteau','jupe','baskets','imperméable','robe','short','jean','gilet']
const habit=(nom:string)=>liste(nom,habits)
const demandes=lines(`
entrer dans la cabine|essayer ces baskets|prendre une autre taille|voir le prix sur l’étiquette|garder mon pull pour l’essayage
mettre ce pantalon|ouvrir le rideau|regarder les autres jupes|prendre deux vestes en cabine|réserver cet imperméable
changer de cabine|prendre cette robe en 40|utiliser ce miroir|comparer les deux manteaux|passer à la caisse
essayer cette jupe avec un gilet|retourner au rayon des soldes|laisser mes sacs ici|emprunter un cintre|voir ce jean de plus près
essayer ce short en bleu|vérifier la taille du pantalon|fermer la porte|regarder le modèle en vitrine|prendre cette veste en photo
demander un conseil|acheter ce manteau en ligne|sortir de la cabine|aller chercher des baskets|voir ce gilet en noir
échanger cette robe|essayer la taille au-dessus|payer par carte|commander ce pantalon|prendre ce modèle en gris
essayer cette veste sans le pull|rendre ce short trop grand|garder l’étiquette|venir chercher le jean demain|poser le sac sur le banc
demander une retouche|marcher un peu avec ces baskets|emporter les achats sans sac|voir la nouvelle collection|laisser le manteau à la caisse
essayer une autre couleur|montrer la tenue à une amie|avoir un ticket de caisse|attendre devant la cabine|essayer les deux modèles
`)
const cabine=paires(habits,`
20 14 32 40 65 86 73 09 51 97
56 01 17 24 31 48 60 75 82 93
54 46 10 29 38 03 61 78 85 92
58 42 16 28 30 07 64 79 81 95
59 47 12 26 35 08 63 70 84 91`)
const ici=['36','38','40','42','44','46']
const autreTaille=habits.flatMap((mot,i)=>[[mot,ici[i%4],ici[i%4+1]],[mot,ici[i%4+2],ici[i%4+1]]])
const choix=liste('Action demandée',demandes)
export const essayage={
  'a1-l10':lecon('a1-l10',3,{
    id:'cabine-demande',title:'Demander un article ou la permission',
    scene:['Je [voudrais] une veste.','Je [pourrais] essayer cette veste ?'],
    rule:'« Je voudrais » sert à demander poliment. Pour demander la permission, je peux dire « Je pourrais » puis l’action à l’infinitif.',
    head:['Mon besoin','Ma demande'],
    rows:[['Un article','Je [voudrais] une robe.'],['Une taille','Je [voudrais] ce jean en 40.'],['Un essayage','Je [pourrais essayer] ce jean ?']],
    change:'Seul ou à deux ?',why:'Pour demander la permission au nom du groupe, je remplace « je pourrais » par « nous pourrions ». L’action reste à l’infinitif.',
    pairs:[['Je [pourrais] entrer ?','Nous [pourrions] entrer ?'],['Je [pourrais] essayer ?','Nous [pourrions] essayer ?']],
    remember:'Je peux aussi dire « Je voudrais essayer cette veste. » ou « Je pourrais l’essayer ? » Pour les baskets, je dis « les essayer ».',
  },{
    441:modele('Comprendre la demande','Cochez la demande de permission dans chaque scène.',2,
      '« Je pourrais » suivi d’une action permet de demander une autorisation.',[habit('Article demandé'),choix],
      demandes.map((d,i)=>[cabine[i][0],d])),
    442:modele('Compléter en cabine','Placez l’action et le vêtement indiqués dans les deux répliques.',3,
      'Après « je pourrais », on demande à essayer un article. « Je voudrais » introduit ici le vêtement et sa taille.',
      [habit('À essayer'),habit('À demander')],cabine,distincts),
    443:modele('Essayer à deux','Refaites la demande à deux. Commencez par « Nous pourrions ».',2,
      'Gardez l’action à l’infinitif. Pensez au point d’interrogation et aux mots « notre » ou « nos » si nécessaire.',
      [choix],demandes.map(s=>[s])),
    444:modele('Demander une autre taille','Demandez la taille souhaitée puis la permission d’essayer.',2,
      'Réponse possible. Indiquez le vêtement et la nouvelle taille. Acceptez aussi « Je voudrais essayer » ou une demande avec le nom répété.',
      [habit('Vêtement'),liste('Taille actuelle',ici),liste('Taille souhaitée',ici)],autreTaille,
      ([,a,b])=>distincts([a,b])),
  }),
}
export const actionPluriel=(s:string)=>s.replace(' mon ',' notre ').replace(' mes ',' nos ')
export function taille(mot:string,depart:string,arrivee:string){
  const {ce,le,p,f}=article(mot)
  const adj=Number(depart)<Number(arrivee)?'petit':'grand'
  return {taille:le+' en '+depart+(p?' sont':' est')+' trop '+adj+(p?'es':f?'e':''),
    demande:'Je voudrais '+ce+' en '+arrivee+'.',permission:'Je pourrais '+(p?'les ':'l’')+'essayer ?'}
}
