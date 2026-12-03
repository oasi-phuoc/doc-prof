import type { SanteReadingDraft } from './types'

export const mentalHealthReading: SanteReadingDraft = {
  id: 'sante-sante-mentale-ce-soutenir-un-camarade',
  title: 'Aider un camarade à trouver du soutien',
  genre: 'a',
  text: 'Depuis quelques jours, Yanis quitte la salle dès que la pause commence et revient souvent en retard. Inès, sa camarade, choisit un moment calme pour lui parler. Elle lui dit qu’elle a remarqué son absence et lui demande comment il va. Yanis explique qu’il aimerait parler à un adulte du centre, mais qu’il hésite à s’y rendre seul. Inès lui propose de l’accompagner jusqu’à l’accueil. Elle attendra ensuite dehors, sauf si Yanis lui demande de rester. Avant d’écrire au centre, elle lui montre le message pour qu’il puisse choisir les informations à transmettre. Le lendemain, Yanis envoie lui-même la demande.',
  questions: [
    ['Pourquoi Yanis hésite-t-il à aller à l’accueil ?', 'Il ne veut pas y aller seul.', 'Il ne sait pas où se trouve l’accueil.', 'Il a déjà raté un rendez-vous.'],
    ['Quelle aide Inès lui propose-t-elle ?', 'De l’accompagner jusqu’à l’accueil.', 'De parler seule à l’adulte à sa place.', 'De prévenir toute leur classe.'],
    ['Pourquoi Inès montre-t-elle le message à Yanis ?', 'Pour qu’il décide quelles informations partager.', 'Pour qu’il apprenne le nom de l’adulte.', 'Pour qu’il change l’heure de la pause.'],
    ['Qui prend finalement contact avec le centre ?', 'Yanis, en envoyant lui-même la demande.', 'Inès, après avoir demandé la permission.', 'L’adulte, en appelant Yanis le soir.'],
  ],
}

export const wellbeingReading: SanteReadingDraft = {
  id: 'sante-bien-etre-ce-pause-dehors',
  title: 'Un essai de pause dehors au centre',
  genre: 'e',
  text: 'Bonjour à toutes et à tous,\n\nPendant deux semaines, nous vous proposons une pause dehors de quinze minutes, le mardi et le jeudi après le repas. Le départ se fait devant l’accueil à 13 h 10. Deux parcours sont possibles : une boucle jusqu’au jardin ou un trajet plus court sur le chemin plat, avec des bancs. Vous pouvez aussi garder votre pause habituelle. En cas de forte pluie, la pause se fera dans la salle commune. Après chaque essai, un tableau à l’entrée vous permettra d’indiquer si la durée et le trajet vous conviennent. Nous utiliserons vos réponses pour décider si cette activité sera proposée toute l’année.\n\nL’équipe du centre',
  questions: [
    ['Quel est le but de ce courriel ?', 'Inviter les élèves à tester une nouvelle activité pendant la pause.', 'Imposer une promenade tous les jours de cours.', 'Informer les élèves que le jardin sera fermé.'],
    ['Que peut choisir une personne qui préfère marcher moins longtemps ?', 'Le chemin plat avec des bancs.', 'La boucle jusqu’au jardin.', 'Un départ après la fin des cours.'],
    ['Où se passe la pause s’il pleut beaucoup ?', 'Dans la salle commune.', 'Sous l’entrée du jardin.', 'Dans la salle de classe.'],
    ['À quoi serviront les réponses inscrites sur le tableau ?', 'À décider si l’activité sera maintenue toute l’année.', 'À savoir quels élèves étaient absents.', 'À répartir les élèves dans des groupes de marche.'],
  ],
}

export const stressReading: SanteReadingDraft = {
  id: 'sante-stress-ce-deux-travaux',
  title: 'Deux travaux à rendre le même jour',
  genre: 'w',
  text: 'Léa : Je viens de voir que la fiche de sciences et le rapport de stage sont à rendre vendredi. J’essaie d’avancer sur les deux à la fois et je perds le fil.\n\nMalo : Qu’est-ce qu’il te reste à faire ?\n\nLéa : Relire la fiche, puis écrire la conclusion du rapport. Je n’ai pas encore reçu les chiffres du stage, donc je ne peux pas terminer la conclusion.\n\nMalo : Tu pourrais relire la fiche ce soir. Demain, explique à ta formatrice ce qui manque et demande si tu peux lui envoyer la conclusion lundi.\n\nLéa : Oui, j’enverrai aussi le reste du rapport vendredi pour qu’elle puisse voir mon travail. Ça me paraît plus facile à organiser.',
  questions: [
    ['Qu’est-ce qui rend le travail difficile pour Léa au début ?', 'Elle passe sans arrêt d’un travail à l’autre.', 'Elle a effacé sa fiche de sciences.', 'Elle ne connaît pas la date de remise.'],
    ['Pourquoi Léa ne peut-elle pas terminer sa conclusion ?', 'Il lui manque des chiffres.', 'Elle doit encore choisir son lieu de stage.', 'Elle attend la correction de sa fiche de sciences.'],
    ['Quelle tâche Malo conseille-t-il de faire en premier ?', 'Relire la fiche de sciences.', 'Rédiger la conclusion du rapport.', 'Appeler son lieu de stage.'],
    ['Pourquoi Léa prévoit-elle d’envoyer le reste du rapport vendredi ?', 'Pour que sa formatrice voie ce qu’elle a déjà fait.', 'Pour montrer que sa conclusion est terminée.', 'Pour remplacer sa fiche de sciences.'],
  ],
}
