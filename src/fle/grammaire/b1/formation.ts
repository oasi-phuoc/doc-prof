import { makeBank, type ExerciseCase } from '../model'
import { lines } from '../a1/support'

// L’annonce précise le document ou le service concerné. Le groupe après le
// verbe varie aussi en genre et en nombre pour travailler les contractions.
const projets = lines(`
Quel cours vous attire ?/Je m’intéresse/à/cette formation en logistique/s’intéresser
Comment utiliserez-vous le temps accordé ?/Je profiterai/du/délai pour réunir les documents/profiter
Quel événement vous intéresse ?/Nous souhaitons participer/au/salon des métiers de Fribourg/participer
Quel document faut-il pour le dossier ?/Mila a besoin/de/son attestation de stage/avoir besoin
Quel élément du dossier vous préoccupe ?/Je pense/à/mon entretien de septembre/penser
Quel accompagnement est prévu après le diplôme ?/Les diplômés bénéficient/d’/un suivi individuel/bénéficier
De quoi dépend le délai de votre inscription ?/Le délai dépend/du/calendrier des examens/dépendre
Quel atelier attire votre classe ?/Les élèves s’intéressent/aux/ateliers de mécanique/s’intéresser
De quoi parlent les stagiaires à la pause ?/Ils discutent/des/horaires du cours du soir/discuter
Quel changement annonce la responsable des cours ?/Elle renonce/à/la séance du samedi/renoncer
Pourquoi relisez-vous le formulaire ?/Je doute/de/la date de rentrée/douter
Quelle réunion voulez-vous suivre ?/J’aimerais assister/à/l’entretien avec le conseiller/assister
Quel avantage facilite votre formation ?/Je bénéficie/du/remboursement des transports/bénéficier
Comment les apprenties aident-elles à la cérémonie ?/Elles participent/à/la remise des prix/participer
Que présente le directeur lors de la visite ?/Il parle/des/prérequis pour entrer dans cette école/parler
Pourquoi demandez-vous une copie du règlement ?/Je tiens/à/une confirmation écrite/tenir
Quel projet envisagez-vous après votre stage ?/Je réfléchis/à/une formation de nuit/réfléchir
Quel document devez-vous utiliser pour la demande ?/Vous vous servez/du/formulaire bleu de la mairie/se servir
À quelle annonce répond votre collègue ?/Elle répond/à/une offre de stage rémunéré/répondre
Que demande la conseillère avant l’entretien ?/Elle a besoin/des/coordonnées de mon employeur/avoir besoin
À quelle épreuve vous préparez-vous ?/Je me prépare/au/test de français/se préparer
Qui vérifie les attestations ?/Le secrétariat s’occupe/des/attestations de présence/s’occuper
Quel document le formateur attend-il ?/Il s’attend/à/un rapport de stage complet/s’attendre
Comment les stagiaires consultent-ils le calendrier ?/Ils se servent/de/l’application du centre/se servir
Que propose la bibliothèque pour réviser ?/Les étudiants ont accès/aux/anciens examens/avoir accès
Quel secteur intéresse votre frère ?/Il rêve/d’/une carrière en cuisine/rêver
Que fait le jury pendant votre entretien ?/Le jury s’intéresse/à/mon expérience en vente/s’intéresser
À quoi votre employeur contribue-t-il ?/Il contribue/au/financement de mon diplôme/contribuer
Qu’est-ce qui préoccupe les familles ?/Les familles se soucient/des/frais de formation/se soucier
Pourquoi inscrivez-vous un rappel sur votre téléphone ?/Je pense/au/délai pour envoyer le dossier/penser
Quel aspect du stage préférez-vous ?/Je profite/des/visites en entreprise pour poser mes questions/profiter
Comment nommez-vous vos compétences dans la lettre ?/Je fais référence/aux/critères de l’annonce/faire référence
Quel poste vous attire après cette formation ?/Je rêve/de/ce poste de responsable/rêver
À quoi correspond ce stage pratique ?/Mon stage correspond/à/une journée de travail à Berne/correspondre
Quelle démarche accomplissez-vous à la rentrée ?/Nous procédons/à/l’inscription en ligne/procéder
De combien de temps disposez-vous pour l’exposé ?/Nous disposons/de/dix minutes par groupe/disposer
Quel résultat espère la candidate ?/Elle s’attend/à/une réponse positive/s’attendre
Que souhaite vérifier votre employeur ?/Il parle/du/délai avec le secrétariat/parler
Comment révisez-vous l’oral ?/Je participe/aux/simulations d’entretien chaque jeudi/participer
Pourquoi devez-vous refaire votre carte ?/La date du diplôme diffère/de/la date inscrite sur ma carte/différer
Quel souvenir gardez-vous de la formation ?/Je me souviens/des/débats en classe/se souvenir
Comment la formatrice accueille-t-elle vos remarques ?/Elle répond/aux/questions sur les prérequis/répondre
Quel aspect du métier avez-vous choisi d’étudier ?/Je m’intéresse/au/stockage des produits fragiles/s’intéresser
Quel élément manque dans le dossier de Nora ?/Le secrétariat a besoin/d’/une copie de son diplôme/avoir besoin
Qu’est-ce qui ralentit votre recherche de stage ?/Je me heurte/à/un problème de transport/se heurter
Comment s’organise la nouvelle promotion ?/Notre délégué veille/au/respect du calendrier/veiller
Que doit faire votre équipe avant la remise des diplômes ?/Notre équipe se charge/de/la réservation du local/se charger
Quelle démarche avez-vous abandonnée ?/Je renonce/au/changement de filière/renoncer
Comment vérifiez-vous les étapes de l’inscription ?/Je me sers/des/indications au dos du formulaire/se servir
À quelle difficulté pensez-vous avant de choisir ce cours ?/On réfléchit/aux/possibilités de garde des enfants/réfléchir
`).map((row): ExerciseCase => {
  const [cue, first, link, next, verb] = row.split('/')
  const prep = ['à','au','aux'].includes(link) ? 'à' : 'de'
  const alternatives: Record<string, [string,string]> = {
    'à':['de','au'], 'au':['du','aux'], 'aux':['des','au'],
    'de':['à','du'], 'du':['au','des'], 'des':['aux','du'], 'd’':['à','du'],
  }
  const contraction: Record<string,string> = {
    au:'à + le', aux:'à + les', du:'de + le', des:'de + les', 'd’':'de devant une voyelle',
  }
  const [wrong,other] = alternatives[link]
  const article = ({au:'le ', aux:'les ', du:'le ', des:'les '} as Record<string,string>)[link] ?? ''
  return ['« ' + verb + ' » · ' + cue, first + ' [' + link + ']' + (link === 'd’' ? '' : ' ') + next + '.',
    wrong, other, first + ' / ' + article + next, 'Reliez le verbe et son complément. Faites les contractions.',
    undefined, 'On dit « ' + verb + ' ' + prep + ' ». ' + (contraction[link]
      ? 'Écrivez « ' + link + ' » pour « ' + contraction[link] + ' ».' : 'La préposition reste telle quelle.')]
})

// Deux souvenirs d’un même parcours font varier la construction du verbe.
// La présence d’un complément direct impose avoir, y compris avec un sujet féminin.
const parcours = `
Léa/passe/passé/par la cour pour son entretien/son examen oral en juin
Le candidat/sort/sorti/du bus devant le centre/son attestation du sac
La stagiaire/monte/monté/au bureau des inscriptions/un dossier de candidature
Le formateur/descend/descendu/au sous-sol avant le cours/les chaises du cours dans la cour
Inès/retourne/retourné/chez son maître de stage/le formulaire signé par courrier
Le concierge/rentre/rentré/chez lui après la cérémonie/les bancs de la remise des prix
Notre déléguée/sort/sorti/de la séance avant le vote/la liste des absents
Le jeune cuisinier/passe/passé/par l’école hôtelière avant son stage/une année en cuisine
La photographe/monte/monté/sur une chaise pour la photo des diplômés/une exposition sur les métiers
Le chef de classe/retourne/retourné/en cours après la pause/la feuille du calendrier
Ma collègue/descend/descendu/du train à Fribourg/les cartons de manuels au garage
Le moniteur/rentre/rentré/de formation avec un brevet/la voiture de l’auto-école avant la neige
L’apprentie pâtissière/retourne/retourné/à son poste après le contrôle/la crêpe devant le jury
Le secrétaire/sort/sorti/d’un entretien avec la directrice/les diplômes du coffre
La formatrice/passe/passé/par la réception prendre les badges/un appel au tuteur
L’animateur/monte/monté/dans le car des étudiants/un film sur la vie du campus
La gardienne/rentre/rentré/à la loge pour la pause/les vélos après le cours
Le mécanicien/descend/descendu/dans la fosse du garage/le moteur avec un palan
La diplômée/passe/passé/au secrétariat chercher son reçu/la matinée avec sa promotion
Le responsable/retourne/retourné/au laboratoire après le repas/le sablier pour lancer le test
L’assistante/sort/sorti/de l’amphithéâtre à midi/son ordinateur pour la présentation
Le boursier/rentre/rentré/de son semestre en Italie/les données du stage dans le logiciel
La représentante/monte/monté/sur scène pour recevoir le prix/un projet de tutorat
Le professeur/descend/descendu/du car avec ses élèves/la maquette à la cave
L’étudiante/passe/passé/devant le stand des métiers du bois/une semaine en menuiserie
`.trim().split('\n').flatMap(line => {
  const [who,verb,part,where,object] = line.split('/')
  return [where,object].map((complement,i): ExerciseCase => {
    const direct = i === 1
    const feminine = !/^(Le |L’animateur)/.test(who)
    const move = 'est ' + part + (feminine ? 'e' : '')
    const action = 'a ' + part
    const source = who + ' ' + verb + ' ' + complement + '.'
    const answer = direct ? action : move
    const other = feminine ? (direct ? action + 'e' : 'est ' + part) : 'ont ' + part
    return [source + ' Et hier ?', who + ' [' + answer + '] ' + complement + '.',
      direct ? move : action, other, source, 'Racontez au passé composé.', verb + ' au passé composé',
      direct ? '« ' + verb + ' » a un complément direct. On emploie avoir. Le complément vient après le verbe.'
        : 'Déplacement sans complément direct. Avec être, le participe s’accorde avec « ' + who + ' ».']
  })
})

export const formation = [
  makeBank('b1-l02-1', 'Apprenez la préposition avec le verbe. À et de se combinent avec le et les pour former au, aux, du et des.',
    'Utilisez le verbe proposé avec son complément.', projets, 2),
  makeBank('b1-l02-2', 'Avec ces verbes, cherchez le complément direct avant de choisir l’auxiliaire.',
    'Passez au passé composé. Vérifiez l’auxiliaire et l’accord.', parcours, 2),
]
