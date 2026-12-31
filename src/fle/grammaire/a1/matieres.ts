import {makeBank, type ExerciseCase} from '../model'

// L’atelier s'appuie sur la composition et l’usage du vêtement. On choisit
// le nombre du verbe et la construction « en + matière » sans article.
type Matiere='coton'|'cuir'|'soie'|'velours'|'laine'|'caoutchouc'
type Article=[article:string,matiere:Matiere,demande:string]
const rayons:Article[]=[
  ['Ce pull','laine','Je cherche un pull pour les soirs froids.'],
  ['Les chaussures de mon frère','cuir','Mon frère cherche un produit pour nettoyer ses chaussures.'],
  ['La robe de mariée','soie','La couturière prépare une robe légère pour le mariage.'],
  ['Les bottes de pluie','caoutchouc','Une mère veut des bottes pour sauter dans les flaques.'],
  ['Mon pantalon de fête','velours','Je montre à mes amis mon pantalon pour la fête.'],
  ['Les tee-shirts du club','coton','Le responsable du club vérifie la commande des tee-shirts.'],
  ['Les écharpes tricotées','laine','Les tricoteuses présentent leurs écharpes au marché.'],
  ['Ma ceinture brune','cuir','Il faut réparer ma ceinture brune.'],
  ['Ces foulards de fête','soie','Vous cherchez des foulards doux à offrir.'],
  ['La semelle de cette chaussure','caoutchouc','Le cordonnier remplace la semelle.'],
  ['Les vestes de scène','velours','Avant le spectacle, un comédien vérifie les vestes.'],
  ['La chemise blanche','coton','Une vendeuse conseille une chemise pour l’été.'],
  ['Les chaussettes de ski','laine','Votre ami se prépare pour sa première journée de ski.'],
  ['Le sac de voyage','cuir','Votre oncle vous offre un sac pour les vacances.'],
  ['Ma veste bleue','coton','Je cherche une veste facile à laver pour le travail.'],
  ['Le foulard à fleurs','soie','Une amie hésite à laver son foulard en machine.'],
  ['Les gants de ménage','caoutchouc','Un client cherche des gants pour laver le sol.'],
  ['Le col du manteau','velours','Un tailleur ajoute un col doux au manteau.'],
  ['Nos bonnets','laine','Nous préparons les bonnets de la sortie en montagne.'],
  ['Les gants de moto','cuir','Un motard commande des gants solides.'],
  ['Le tee-shirt sans manches','coton','Une cliente prépare sa valise pour la plage.'],
  ['Les robes du défilé','soie','Les élèves découvrent les robes du défilé.'],
  ['Les sandales de piscine','caoutchouc','Le maître-nageur montre les sandales prévues pour la piscine.'],
  ['La jupe rouge','velours','Une actrice demande une jupe épaisse pour jouer en hiver.'],
  ['La doublure de cette veste','laine','Un client demande pourquoi cette veste tient chaud.'],
  ['Les poches de la veste','cuir','Une couturière remplace les poches usées.'],
  ['Le pyjama de bébé','coton','On vérifie le pyjama avant la première nuit à la maison.'],
  ['La cravate de mariage','soie','Le marié choisit une cravate brillante.'],
  ['Ce tablier de travail','caoutchouc','Un employé a besoin d’un tablier pour laver des pièces.'],
  ['Les pantalons des enfants','velours','Une mère commande deux pantalons identiques.'],
  ['Le pull à rayures','coton','Vous voulez un pull léger pour le printemps.'],
  ['Les manteaux du vestiaire','laine','Au vestiaire, deux visiteurs demandent leurs manteaux chauds.'],
  ['Le bracelet de ma montre','cuir','Je voudrais changer le bracelet de ma montre.'],
  ['Les chemisiers de la vitrine','soie','Une cliente demande à toucher le tissu des chemisiers.'],
  ['La bande sous la chaussure','caoutchouc','La bande sous la chaussure évite de glisser.'],
  ['Mon costume noir','velours','Je décris mon costume de concert au téléphone.'],
  ['Les shorts de sport','coton','Une équipe cherche des shorts pour les entraînements.'],
  ['Notre couverture de voyage','laine','Nous emportons une couverture pour le train de nuit.'],
  ['Ces chaussures de ville','cuir','Une cliente prépare un entretien dans un bureau.'],
  ['Les rubans du chapeau','soie','La vendeuse explique comment laver les rubans du chapeau.'],
  ['Le pantalon pour la pêche','caoutchouc','Votre cousin veut entrer dans l’eau sans se mouiller.'],
  ['La robe de poupée','velours','Un enfant cherche un tissu doux pour habiller sa poupée.'],
  ['Les bretelles de mon sac','coton','Je vais raccourcir les bretelles de mon sac.'],
  ['Les manches du gilet','laine','Une grand-mère termine les manches du gilet.'],
  ['La veste du motard','cuir','Un garagiste rend sa veste à un motard.'],
  ['Mon écharpe légère','soie','Je range mon écharpe légère avant les premiers froids.'],
  ['Les bottines de jardin','caoutchouc','Un jardinier choisit ses bottines pour les jours de pluie.'],
  ['Les costumes de danse','velours','Les danseurs essaient leurs costumes pour la dernière scène.'],
  ['La petite robe à pois','coton','La vendeuse montre une robe d’été pour une enfant.'],
  ['Les pulls du magasin','laine','Le magasin explique la composition de sa nouvelle collection de pulls.'],
]
function etiquette([article,matiere,demande]:Article,i:number):ExerciseCase {
  const plusieurs=/^(Les|Ces|Nos) /.test(article)
  const verbe=plusieurs?'sont':'est'
  const nom=article.charAt(0).toLowerCase()+article.slice(1)
  const forme=verbe+' en '+matiere
  const feminin=['laine','soie'].includes(matiere)
  const articleIncorrect=feminin?'la':'le'
  const sujet=plusieurs?'au pluriel':'au singulier'
  const source=article+' • '+(feminin?'la ':'le ')+matiere
  const consigne=i%2?'Écrivez la composition avec être et en.':'Présentez l’article avec être en. Retirez le ou la devant la matière.'
  return [demande+' Étiquette • '+nom+', '+matiere+'. Comment présenter la matière ?',
    article+' ['+forme+'].',(plusieurs?'est':'sont')+' en '+matiere,verbe+' en '+articleIncorrect+' '+matiere,
    source,consigne,matiere,'Le sujet est '+sujet+'. Écrivez « '+verbe+' en '+matiere+' » sans article devant '+matiere+'.']
}
export const matieres=makeBank('matieres',
  'Le pull est en laine. Les bottes sont en caoutchouc. Après en, le nom de la matière ne prend pas d’article.',
  'Écrivez une phrase avec le nom de l’article, être et en.',rayons.map(etiquette),2)
