import {makeBank, type ExerciseCase} from '../model'

// La couleur est donnée au masculin singulier. Le groupe entier à produire
// relie l’accord de porter à la personne et celui de la couleur au vêtement.
type Cas=[sujet:string,article:string,couleur:string,repere:string,demande:string]
const vestiaire:Cas[]=[
  ['Je','un pull','bleu','dans le train','Un ami vient vous chercher dans le train.'],
  ['Tu','une casquette','vert','pour jouer au tennis','Votre partenaire de tennis cherche sa casquette.'],
  ['La gardienne','des gants','blanc','à l’entrée','Vous montrez la gardienne de la piscine à un visiteur.'],
  ['Nous','des chemises','noir','pendant le concert','Les musiciens présentent leur tenue de concert.'],
  ['Vous','une écharpe','rouge','sur la photo','Vous aidez une dame à se reconnaître sur une photo.'],
  ['Les enfants','des bottes','jaune','dans les flaques','Les parents regardent leurs enfants jouer après la pluie.'],
  ['Lina','une robe','blanc','pour la cérémonie','La famille attend Lina devant la mairie.'],
  ['Je','des lunettes','noir','au bord du lac','Vous attendez vos amis sur le quai du lac.'],
  ['Les cyclistes','des rubans','bleu','au bras gauche','Vous indiquez comment reconnaître les cyclistes du groupe.'],
  ['Nous','des pulls','vert','pour la sortie de classe','Le professeur demande la tenue du groupe pour demain.'],
  ['Tu','des baskets','blanc','à la fête','Votre camarade se prépare pour une fête.'],
  ['Les serveuses','un tablier','noir','au café','Vous expliquez comment reconnaître les serveuses au café.'],
  ['Mon père','un chapeau','gris','en été','Vous aidez une collègue à reconnaître votre père en juillet.'],
  ['Vous','des chaussures','bleu','pour le spectacle','Les acteurs doivent savoir ce que le groupe mettra aux pieds.'],
  ['La danseuse','un foulard','jaune','autour du cou','Vous présentez le dernier costume de la danseuse.'],
  ['Je','une veste','noir','pour mon entretien','Demain, vous rencontrez votre futur employeur.'],
  ['Les infirmiers','des blouses','blanc','à l’hôpital','Un visiteur veut reconnaître les infirmiers dans le service.'],
  ['Tu','une jupe','bleu','le dimanche','Vous décrivez à une amie sa tenue du dimanche.'],
  ['Nous','des chaussettes','rouge','pour le match','La capitaine veut vérifier la tenue prévue pour le match.'],
  ['Les conductrices','un gilet','vert','dans le dépôt','Des conductrices se déplacent à pied dans le dépôt.'],
  ['Le cuisinier','un pantalon','blanc','au travail','Un apprenti demande comment s’habille le cuisinier.'],
  ['Vous','des bonnets','rouge','en montagne','Vous rappelez à deux randonneurs leur tenue pour la montagne.'],
  ['Je','un imperméable','jaune','les jours de pluie','Vous expliquez comment vous restez au sec sous la pluie.'],
  ['Mes sœurs','des robes','vert','pour le mariage','Un cousin cherche vos sœurs dans la salle du mariage.'],
  ['Tu','une chemise','gris','sous ton pull','Votre frère vous demande ce qui dépasse de son pull.'],
  ['Nous','un maillot','bleu','à domicile','Votre club présente sa tenue pour les rencontres à domicile.'],
  ['Le facteur','une veste','jaune','le matin','Vous regardez le facteur arriver dans la rue.'],
  ['Les guides','des foulards','blanc','au musée','Un visiteur du musée cherche les guides de langue française.'],
  ['Je','des gants','noir','pour conduire','Vous présentez les accessoires de votre voiture.'],
  ['Vous','un manteau','gris','devant la gare','Un voyageur veut savoir comment vous le reconnaissez devant la gare.'],
  ['Ma tante','une ceinture','blanc','sur sa robe','On vous demande quel accessoire votre tante met sur sa robe.'],
  ['Tu','des lunettes','vert','dans le film','Un ami joue un personnage dans un film pour enfants.'],
  ['Les joueurs','des shorts','noir','à l’entraînement','Le public veut distinguer les joueurs des entraîneurs.'],
  ['Nous','des casquettes','bleu','dans le parc','Les parents organisent une rencontre pour leur groupe au parc.'],
  ['Je','une blouse','vert','dans mon atelier','Vous présentez vos habits de travail à une cliente.'],
  ['La vendeuse','un chemisier','rouge','derrière la caisse','Un client demande quelle vendeuse tient la caisse.'],
  ['Vous','des ceintures','jaune','au cours de judo','Le professeur de judo rappelle la couleur des ceintures du groupe.'],
  ['Les clients','des chaussons','gris','dans le chalet','On vous explique les habitudes des personnes qui louent le chalet.'],
  ['Tu','un tee-shirt','rouge','pour courir','Votre ami prépare son sac pour le jogging.'],
  ['Les filles','des pantalons','blanc','pendant le défilé','Vous renseignez les familles avant le début du défilé.'],
  ['Nous','une cravate','bleu','à la réception','Les employés de l’hôtel décrivent leur uniforme.'],
  ['Je','des sandales','vert','au camping','Vous voulez retrouver une paire de sandales près de la tente.'],
  ['Votre fils','un blouson','noir','à l’arrêt de bus','Un parent demande si vous avez vu son fils à l’arrêt de bus.'],
  ['Les voisines','des écharpes','gris','en hiver','On veut reconnaître deux voisines sur une photo de neige.'],
  ['Vous','une robe','rouge','pour votre anniversaire','Vous parlez de sa fête à une dame que vous vouvoyez.'],
  ['Mon frère et moi','des vestes','blanc','au restaurant','Vous travaillez au restaurant avec votre frère.'],
  ['Tu','un bonnet','bleu','sous ton casque','Votre amie essaie son nouveau casque de vélo.'],
  ['Paul et Sami','des pulls','gris','sur la scène','On cherche Paul et Sami sur la scène du théâtre.'],
  ['Je','une montre','noir','au poignet gauche','Vous décrivez la place de votre montre à un photographe.'],
  ['Les apprentis','des chaussures','rouge','à la remise des diplômes','Le photographe doit retrouver les apprentis après la cérémonie.'],
]
function porter([sujet,article,couleur,repere,demande]:Cas):ExerciseCase {
  const groupe=sujet==='Nous'||sujet==='Mon frère et moi'?'portons':sujet==='Vous'?'portez':sujet==='Tu'?'portes':
    /^(Les |Mes |Paul et )/.test(sujet)?'portent':'porte'
  const feminin=/^une |^des (bottes|lunettes|chemises|baskets|chaussures|blouses|chaussettes|robes|casquettes|ceintures|sandales|vestes|écharpes)$/.test(article)
  const pluriel=article.startsWith('des ')
  const base=feminin ? couleur==='blanc'?'blanche':couleur.endsWith('e')?couleur:couleur+'e' : couleur
  const accord=base+(pluriel && !base.endsWith('s')?'s':'')
  const autreCouleur=accord==='gris'?'grise':accord.endsWith('s') ? accord.slice(0,-1) : accord+'s'
  const reponse=groupe+' '+article+' '+accord
  const autre=(groupe==='porte'?'portent':'porte')+' '+article+' '+accord
  const source=sujet+' • porter • '+article+' • '+couleur+' • '+repere
  const instruction='Conjuguez porter et accordez la couleur.'
  const cue=demande+' « '+sujet+' » • '+article+' • '+couleur+'. Comment décrire la tenue '+repere+' ?'
  return [cue,sujet+' ['+reponse+'] '+repere+'.',autre,groupe+' '+article+' '+autreCouleur,
    source,instruction,article+' • '+couleur,
    'Avec « '+sujet+' », écrivez « '+groupe+' ». La couleur de « '+article+' » est au '+(feminin?'féminin':'masculin')+' '+(pluriel?'pluriel.':'singulier.')]
}
export const tenues=makeBank('tenue',
  'Je porte un pull bleu. Tu portes une chemise bleue. Ils portent des gants bleus. On regarde le sujet du verbe puis le vêtement.',
  'Utilisez porter au présent et la couleur demandée.',vestiaire.map(porter),2)
