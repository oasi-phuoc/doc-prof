import { cap, lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// Le point de départ nomme les deux personnes. Le sujet du second verbe
// ne disparaît que si la même personne accomplit les deux actions.
const jobs = lines(`
Je consulte les annonces/je souhaite trouver un emploi à temps partiel/trouver un emploi à temps partiel
Nous entrons dans la bibliothèque/nous voulons déposer nos dossiers/déposer nos dossiers
La candidate téléphone/elle souhaite connaître les horaires du samedi/connaître les horaires du samedi
Vous louez un ordinateur/vous voulez préparer votre dossier/préparer votre dossier
Je m’inscris au cours du soir/je veux mieux accueillir les lecteurs/mieux accueillir les lecteurs
Tu relis ton courriel/tu cherches à corriger les fautes/corriger les fautes
Les apprenties prennent des notes/elles veulent mémoriser les étapes de l’inscription/mémoriser les étapes de l’inscription
On aménage le bureau/on souhaite recevoir les candidats au calme/recevoir les candidats au calme
Je viens tôt/je veux ranger les livres avant l’ouverture/ranger les livres avant l’ouverture
Le candidat montre un exemple de son travail/il souhaite prouver ses compétences/prouver ses compétences
Nous préparons une fiche simple/nous voulons éviter les longues explications/éviter les longues explications
Vous mettez à jour votre CV/vous souhaitez y ajouter votre dernier stage/y ajouter votre dernier stage
Je me renseigne sur les bus/je veux arriver à l’heure à mon entretien/arriver à l’heure à mon entretien
La responsable garde les candidatures/elle veut remplacer une collègue en congé/remplacer une collègue en congé
Tu répètes la présentation/tu souhaites parler sans lire tes notes/parler sans lire tes notes
Les bénévoles se réunissent/ils veulent répartir les permanences du soir/répartir les permanences du soir
Je demande un certificat/je souhaite faire reconnaître mon expérience/faire reconnaître mon expérience
Nous fermons la salle de lecture/nous voulons installer les nouvelles tables/installer les nouvelles tables
L’apprenti écoute sa tutrice/il veut apprendre à classer les revues/apprendre à classer les revues
Le bibliothécaire utilise un chariot/il cherche à transporter les encyclopédies/transporter les encyclopédies
Je garde une copie du contrat/je souhaite vérifier mon salaire/vérifier mon salaire
Le directeur organise une journée d’essai/il veut observer les candidats à l’accueil/observer les candidats à l’accueil
La nouvelle employée demande son badge/elle souhaite accéder au bâtiment/accéder au bâtiment
Vous ouvrez votre agenda/vous cherchez à fixer votre premier jour de travail/fixer votre premier jour de travail
Nous partageons le bureau/nous voulons réduire les frais de location/réduire les frais de location
Je parle lentement/chaque visiteur/comprenne la consigne/comprendre la consigne
La direction avance l’entretien/vous/puissiez prendre le dernier bus/prendre le dernier bus
Nous indiquons les horaires/chaque candidat/sache quand se présenter/savoir quand se présenter
Vous laissez un message/la secrétaire/vous rappelle demain/vous rappeler demain
Tu expliques le classement/les lecteurs/trouvent les romans/trouver les romans
Je trace un exemple sur papier/la lectrice/refasse la démarche seule/refaire la démarche seule
Le responsable propose une formation/nous/apprenions à utiliser le logiciel/apprendre à utiliser le logiciel
La collègue me prête son ordinateur/je/puisse envoyer ma candidature/envoyer ma candidature
Je joins les coordonnées de mon ancien employeur/vous/vérifiiez mes références/vérifier mes références
Nous laissons la porte ouverte/le public/entre sans sonner/entrer sans sonner
La bibliothécaire réserve une table/les élèves/puissent étudier en groupe/étudier en groupe
Je range les fichiers par date/mon remplaçant/retrouve le dernier rapport/retrouver le dernier rapport
Le recruteur décrit le poste/la candidate/connaisse ses futures tâches/connaître ses futures tâches
Les collègues modifient le planning/tu/aies ton samedi libre/avoir ton samedi libre
J’envoie une lettre de motivation/la directrice/comprenne mon projet/comprendre mon projet
L’entreprise aménage un bureau/les apprentis/fassent leurs exercices sur place/faire leurs exercices sur place
Nous montrons le plan des rayons/la nouvelle collègue/se repère dans la bibliothèque/se repérer dans la bibliothèque
Vous expliquez le formulaire/les familles/sachent où signer/savoir où signer
Le comité affiche le salaire/les personnes intéressées/soient informées avant l’entretien/être informées avant l’entretien
Le directeur m’écrit/je/vienne au bureau lundi/venir au bureau lundi
Je propose deux créneaux/le candidat/choisisse son heure de passage/choisir son heure de passage
Ma collègue ferme la fenêtre/nous/entendions mieux les visiteurs/entendre mieux les visiteurs
Le service envoie un rappel/vous/preniez votre carte au premier rendez-vous/prendre votre carte au premier rendez-vous
Tu prépares une démonstration/le jury/voie comment tu aides un lecteur/voir comment tu aides un lecteur
J’explique la recherche en ligne/les nouveaux inscrits/puissent réserver un livre à distance/réserver un livre à distance
`).map((line,i):ExerciseCase=>{
  const [action,second,target,infinitive]=line.split('/')
  if(i<25) {
    const source=action+'. '+cap(second)+'.'
    return ['« '+source+' » Dans quel but ?',
      action+' [pour '+target+'].', 'pour que '+target, 'de '+target, source,
      'Reliez les deux idées avec « pour ». Gardez un seul sujet.', undefined,
      'Le sujet ne change pas. Utilisez « pour » et l’infinitif.']
  }
  const agent=second==='je' && /^[aeioué]/.test(target) ? 'j’' : second+' '
  const aim=agent+target
  const support=action+'. Objectif · '+second+' / '+infinitive+'.'
  return ['« '+action+'. » Qui réalise la seconde action ?',
    action+' [pour que '+aim+'].', 'pour '+aim, 'pour que '+second+' '+infinitive,
    support,'Reliez les idées avec « pour que ». Faites agir « '+second+' » dans la seconde partie.',
    infinitive,'La seconde action revient à « '+second+' ». Après « pour que », employez « '+target+' » au subjonctif.']
})

const candidates = makeBank('b1-l06-1',
  'Avec le même sujet, utilisez pour et un infinitif. Si le sujet change, utilisez pour que et le subjonctif.',
  'Reliez les actions pour indiquer le but.', jobs, 2)

export const emploi = {
  ...candidates,
  cases: candidates.cases.map(c=>({
    ...c,
    production: c.source+' Expliquez le but en une phrase à la personne qui recrute.',
  })),
}
