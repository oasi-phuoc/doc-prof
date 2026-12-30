import { makeBank, type ExerciseCase } from '../model'

// Le dossier donne toujours le statut. Ni le logement, ni la présence
// d’enfants, ni le nom de famille ne permettent de le deviner.
const sujets = {
  elle:['elle','est','une femme','e'],
  il:['il','est','un homme',''],
  femme:['je','suis','une femme','e'],
  homme:['je','suis','un homme',''],
  elles:['elles','sont','deux femmes','es'],
  ils:['ils','sont','deux hommes','s'],
  mixte:['ils','sont','une femme et un homme','s'],
  nous:['nous','sommes','une femme et un homme','s'],
  femmes:['nous','sommes','deux femmes','es'],
} as const
type Statut='fiancé'|'marié'|'en couple'|'divorcé'|'séparé'|'célibataire'
type Dossier=[sujet:keyof typeof sujets, mot:Statut, question:string, phrase:string]
const dossiers:Dossier[]=[
  ['femme','marié','Lina annonce son mariage à ses amis. Date du mariage • samedi dernier.', 'Je … depuis samedi.'],
  ['il','célibataire','La sœur de Marco présente son frère. Ville • Lugano.', 'Il … et habite à Lugano.'],
  ['elle','fiancé','Votre cousine parle de son mariage. Futur mari • mon ami Karim.', 'Elle … à mon ami Karim.'],
  ['nous','en couple','Nina et Pablo racontent leur histoire. Durée • trois ans.', 'Nous … depuis trois ans.'],
  ['elles','divorcé','Deux voisines parlent de leur famille. Les enfants vivent ici.', 'Elles … et leurs enfants vivent ici.'],
  ['homme','séparé','Marc parle de son fils au téléphone. Visite à son fils • le lundi.', 'Je … et je vois mon fils le lundi.'],
  ['mixte','marié','Les grands-parents de Mila fêtent leur anniversaire de mariage. Durée • cinquante ans.', 'Ils … depuis cinquante ans.'],
  ['elle','en couple','Votre tante change de village. Projet • habiter avec son ami.', 'Elle … et va vivre avec son ami.'],
  ['ils','célibataire','Vous présentez vos frères. Logement commun.', 'Ils … et habitent ensemble.'],
  ['femmes','fiancé','Deux amies préparent deux mariages. Saison des mariages • automne.', 'Nous … et nos mariages sont en automne.'],
  ['il','divorcé','Un père inscrit ses filles à la cantine. Enfants • deux filles.', 'Il … et a deux filles.'],
  ['femme','célibataire','Olga corrige sa fiche de cours. Aucun enfant.', 'Je … et je n’ai pas d’enfants.'],
  ['nous','marié','Vous présentez votre couple à la fête du quartier. Nom de famille • le même.', 'Nous … et portons le même nom.'],
  ['elles','en couple','Vos deux sœurs parlent de leurs amis. Lieu de travail • la poste.', 'Elles … et travaillent à la poste.'],
  ['elle','séparé','Une voisine cherche une place à la crèche. Séparation avec le père de son bébé.', 'Elle … du père de son bébé.'],
  ['homme','fiancé','Un jeune homme annonce ses projets à sa mère. Mariage • en mai.', 'Je … et le mariage est en mai.'],
  ['mixte','divorcé','Vous présentez les parents de Tom. Téléphone • chaque semaine.', 'Ils … et se téléphonent chaque semaine.'],
  ['il','marié','Un nouvel employé se présente. Métier de sa femme • infirmière.', 'Il … avec une infirmière.'],
  ['femmes','célibataire','Deux étudiantes emménagent dans une résidence. Recherche • deux chambres.', 'Nous … et cherchons deux chambres.'],
  ['elle','divorcé','Vous parlez de votre sœur à une amie. Date du divorce • en mars.', 'Elle … depuis le mois de mars.'],
  ['homme','en couple','Samuel raconte son arrivée en Suisse. Sa compagne est une amie de son école.', 'Je … avec une amie de mon école.'],
  ['ils','fiancé','Deux cousins préparent chacun leur mariage. Invités • toute la famille.', 'Ils … et invitent toute la famille.'],
  ['elles','séparé','Vous montrez la photo de vos tantes. Logement • chez mes grands-parents.', 'Elles … et logent chez mes grands-parents.'],
  ['femme','fiancé','Ana écrit une carte à sa meilleure amie. Futur mari • ton cousin.', 'Je … à ton cousin.'],
  ['nous','séparé','Les parents de Léo écrivent à son professeur. Adresses à donner • deux.', 'Nous … et donnons deux adresses.'],
  ['elle','célibataire','Une nouvelle voisine arrive dans le quartier. Prénom • Nadia.', 'Elle … et s’appelle Nadia.'],
  ['mixte','en couple','Un frère présente sa sœur et son ami. Voyage • Italie.', 'Ils … et voyagent en Italie.'],
  ['homme','marié','Un collègue raconte son mariage à la pause. Ville de sa femme • Berne.', 'Je … et ma femme vit à Berne.'],
  ['femmes','divorcé','Deux femmes font connaissance au club. Activité commune • tennis.', 'Nous … et jouons au tennis ensemble.'],
  ['il','séparé','Votre oncle explique son déménagement. Location • un studio près du lac.', 'Il … et loue un studio près du lac.'],
  ['elles','marié','Deux sœurs montrent chacune une alliance. Mariages • au printemps dernier.', 'Elles … depuis le printemps dernier.'],
  ['femme','en couple','Emma se présente à ses voisins. Compagne • la boulangère du village.', 'Je … avec la boulangère du village.'],
  ['ils','divorcé','Vous parlez de deux amis au repas de famille. Enfants • un par personne.', 'Ils … et ont chacun un enfant.'],
  ['nous','fiancé','Un couple donne une bonne nouvelle à ses proches. Préparatifs • une fête au jardin.', 'Nous … et préparons une fête au jardin.'],
  ['elle','marié','Votre amie change de nom. Mariage • il y a une semaine.', 'Elle … depuis une semaine.'],
  ['homme','célibataire','Malik répond à une question sur sa famille. Vit avec sa sœur.', 'Je … et je vis avec ma sœur.'],
  ['mixte','séparé','La mère et le père de Yan écrivent à l’école. Logements • deux villages différents.', 'Ils … et vivent dans deux villages.'],
  ['il','fiancé','Le frère de Lisa présente sa future femme. Prénom de sa future femme • Eva.', 'Il … à une femme qui s’appelle Eva.'],
  ['femme','divorcé','Maya remplit un dossier. Visite de sa fille • le week-end.', 'Je … et ma fille vient le week-end.'],
  ['elles','célibataire','Une élève présente ses cousines. Âge • vingt ans.', 'Elles … et ont vingt ans.'],
  ['nous','divorcé','Deux parents parlent au directeur du collège. Réunions • ensemble.', 'Nous … mais nous venons ensemble aux réunions.'],
  ['il','en couple','Alex parle de son ami. Métier du compagnon • vendeur de vélos.', 'Il … avec un vendeur de vélos.'],
  ['elle','séparé','La mère de Paul répond au secrétariat. Séparation avec son mari • en janvier.', 'Elle … de son mari depuis janvier.'],
  ['ils','marié','Deux amis parlent de leurs épouses. Vacances • avec leurs femmes.', 'Ils … et partent en vacances avec leurs femmes.'],
  ['femme','séparé','Sofia explique un changement à la régie. Elle garde le logement.', 'Je … et je garde notre appartement.'],
  ['mixte','fiancé','Un couple montre des bagues à la famille. Mariage • le premier juin.', 'Ils … et se marient le premier juin.'],
  ['homme','divorcé','Un père ouvre un compte pour son enfant. Signatures • les deux parents.', 'Je … et les deux parents signent.'],
  ['elles','fiancé','Vos amies annoncent leur mariage. Elles choisissent les fleurs ensemble.', 'Elles … et choisissent les fleurs ensemble.'],
  ['elle','marié','Une tante envoie une photo de famille. Mari • le directeur du musée.', 'Elle … avec le directeur du musée.'],
  ['femmes','en couple','Deux femmes présentent leur famille à la classe. Enfant • une petite fille.', 'Nous … et nous avons une petite fille.'],
]

function accord([sujet,mot,question,phrase]:Dossier):ExerciseCase {
  const [pronom,verbe,personnes,fin]=sujets[sujet]
  const pluriel=fin.endsWith('s')
  const adjectif=mot==='en couple' ? mot : mot==='célibataire' ? mot+(pluriel?'s':'') : mot+fin
  const autre=mot==='célibataire' ? mot+(pluriel?'':'s') :
    mot+(fin.startsWith('e')?'':'e')+(pluriel?'s':'')
  const reponse=verbe+' '+adjectif
  const choix=mot==='en couple' ? 'être en couple' : verbe+' '+autre
  const indice=personnes+' • '+mot
  const pourquoi=mot==='en couple'?'« En couple » reste identique.':mot==='célibataire'
    ? '« Célibataire » prend un s uniquement au pluriel.'
    : 'Pour '+personnes+', écrivez « '+adjectif+' ».'
  const voix=pronom==='je' || pronom==='nous' ? 'Que disent ces personnes' : 'Comment les présenter'
  const demande=pluriel ? voix : pronom==='je' ? 'Que dit cette personne' : 'Comment la présenter'
  return [question+' '+demande+' avec « '+pronom+' » et « '+mot+' » ('+personnes+') ?',
    phrase.replace('…','['+reponse+']'), (verbe==='est'?'sont':'est')+' '+adjectif, choix,
    phrase.replace('…','(être • '+mot+')'), 'Conjuguez être et accordez si nécessaire pour '+personnes+'.',
    indice, 'On dit « '+pronom+' '+verbe+' ». '+pourquoi]
}

export const etatCivil=makeBank('etatCivil',
  'Je suis marié ou mariée. Elle est fiancée. Ils sont fiancés. Nous sommes en couple. Le verbe et l’adjectif dépendent du sujet.',
  'Présentez les personnes de la fiche avec être. Utilisez les informations données.',dossiers.map(accord),2)
