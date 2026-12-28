import { lines } from '../a1/support'

// Pour remplacer un complément par y ou en, on part d’un nom.
// Chaque ligne conserve aussi les précisions qui restent dans la réponse.
export const reprises = lines(`
La formatrice réfléchit/à une sortie de classe/avec ses collègues|Tu profites/du cours de français/pour préparer ton entretien|Le délégué tient/à ce débat/depuis septembre|La candidate parle/de son expérience/devant le jury|La classe participe/au concours cantonal/en équipe
Les apprentis rêvent/d’un séjour linguistique/depuis la rentrée|Le directeur répond/à cette réclamation/par écrit|Notre groupe dispose/de deux heures/pour le montage|On renonce/au manuel papier/faute de place|Ma tutrice doute/de ma disponibilité/le vendredi
Le candidat pense/à sa reconversion/dans le train|Nous discutons/du stage pratique/à la pause|La cheffe veille/à la sécurité/dans tout le dépôt|Tu as besoin/d’un certificat/pour la bourse|Les élèves jouent/aux échecs/pendant la récréation
Elle bénéficie/d’un tarif réduit/jusqu’en juin|On assiste/à la remise des prix/en famille|Mon frère manque/de pratique/en allemand|Vous tenez/à la photo de groupe/pour votre album|Les stagiaires parlent/des règles de conduite/avec le moniteur
Nous contribuons/au fonds de solidarité/chaque trimestre|Ils profitent/du congé/pour visiter une école|Le sportif renonce/à la compétition/après sa blessure|La stagiaire rêve/de son premier salaire/chaque soir|Mon collègue réfléchit/au choix du logiciel/avant la rentrée
Les familles discutent/du transport scolaire/au conseil|La secrétaire répond/aux demandes de dispense/le lundi|Le financement dépend/des inscriptions/cette année|Tu participes/à la collecte de livres/pour la bibliothèque|La chanteuse dispose/d’une salle de répétition/après les cours
La bibliothécaire réfléchit/au prêt de tablettes/pour les vacances|Le groupe a besoin/de casques/pour le chantier|Nous croyons/à ce projet/malgré les obstacles|Il doute/de son orientation/après le stage|Les jeunes pensent/au permis de conduire/dès la première année
La troupe profite/de la scène/pour répéter le final|Vous veillez/au respect du silence/pendant le test|On manque/de chaises/à la réunion|Le club renonce/à la sortie à ski/faute de neige|La conseillère parle/des débouchés/pendant l’entretien
Le technicien réfléchit/à la panne/avec son apprenti|La réussite dépend/de la motivation/avant tout|Tu réponds/au sondage/depuis ton téléphone|Les artistes disposent/d’un vestiaire/derrière la scène|La classe assiste/à la démonstration/au laboratoire
Nous rêvons/d’un espace de lecture/depuis longtemps|On tient/aux cours du soir/dans cette vallée|Les bénévoles manquent/de matériel/pour la fête|Vous participez/à la séance d’accueil/avec votre enfant|Elle discute/de sa note/avec le maître
`).map((row) => {
  const [start, group, end] = row.split('/')
  const pronoun = /^(à |au |aux )/.test(group) ? 'y' : 'en'
  const split = start.lastIndexOf(' ')
  const pivot = / (a besoin|as besoin)$/.test(start) ? start.lastIndexOf(' ', split - 1) : split
  return {
    prompt: start + ' ' + group + ' ' + end + '.',
    answer: start.slice(0, pivot) + ' ' + pronoun + start.slice(pivot) + ' ' + end + '.',
    explanation:
      '« ' +
      group +
      ' » commence par une forme de « ' +
      (pronoun === 'y' ? 'à' : 'de') +
      ' ». Placez « ' +
      pronoun +
      ' » avant le verbe.',
  }
})
