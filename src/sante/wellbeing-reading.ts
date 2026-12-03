import type { SanteReadingDraft } from './types'

const mentalHealthReading: SanteReadingDraft = {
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

const wellbeingReading: SanteReadingDraft = {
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

const stressReading: SanteReadingDraft = {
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

export const wellbeingReadings: Readonly<Partial<Record<string, readonly SanteReadingDraft[]>>> = {
  'sante-mentale': [
    mentalHealthReading,
    {
      id: 'sante-sante-mentale-ce-conseils-en-ligne',
      title: 'Un conseil en ligne à vérifier',
      genre: 'w',
      text: 'Salomé : J’ai vu une vidéo qui promet qu’une application peut dire pourquoi on se sent mal. Il faut répondre à dix questions et donner son adresse. Le commentaire épinglé dit que des milliers de personnes l’utilisent.\n\nRayan : Est-ce que tu trouves le nom de la personne qui explique le test ou le nom de l’association qui l’a préparé ?\n\nSalomé : Il y a seulement un bouton pour acheter la version complète. Je pensais partager le lien dans le groupe de classe, mais je vais attendre.\n\nRayan : Au centre, la bibliothécaire nous a donné une liste de sites dont les auteurs sont indiqués. On peut la revoir ensemble demain. Si tu cherches quelqu’un à qui parler, on peut aussi demander à la bibliothécaire où trouver les horaires du point d’écoute.\n\nSalomé : Ça m’aiderait. On se voit à midi ?',
      questions: [
        ['Qu’est-ce qui a d’abord attiré l’attention de Salomé ?', 'La promesse d’une explication rapide.', 'Le nom d’une association connue.', 'La liste des sites de la bibliothèque.'],
        ['Que cherche Rayan en demandant le nom de l’auteur ?', 'Une indication sur l’origine du test.', 'Le tarif de la version complète.', 'Une confirmation du nombre d’utilisateurs.'],
        ['Qu’est-ce que Salomé décide de reporter ?', 'Le partage du lien avec la classe.', 'La rencontre avec Rayan.', 'La visite à la bibliothèque.'],
        ['En quoi les sites de la liste se distinguent-ils du lien envoyé ?', 'On peut identifier leurs auteurs.', 'Ils proposent tous exactement le même questionnaire.', 'Ils donnent directement accès à un entretien.'],
      ],
    },
    {
      id: 'sante-sante-mentale-ce-atelier-droit-de-passer',
      title: 'Le droit de passer son tour',
      genre: 'a',
      text: 'Le groupe de théâtre du centre propose un atelier sur les émotions. Pendant la première partie, les participants tirent une carte et jouent une petite situation inventée. Ils peuvent lire la carte à voix haute, l’échanger ou simplement regarder le groupe. L’animatrice explique ces possibilités avant le début.\n\nL’an dernier, plusieurs jeunes pensaient qu’il fallait raconter un souvenir personnel pour participer. Certains n’étaient donc jamais revenus après la première séance. Cette année, toutes les scènes se passent entre des personnages fictifs. À la fin, on peut dire quels mots ont aidé à comprendre les personnages. Le groupe peut aussi proposer une autre façon de jouer la scène.\n\nL’atelier est gratuit le jeudi à 16 h. On peut s’inscrire à l’accueil jusqu’au mercredi ou venir voir la première séance sans s’engager pour la suite.',
      questions: [
        ['Pourquoi l’animatrice explique-t-elle les possibilités dès le début ?', 'Pour que chacun sache comment participer selon son choix.', 'Pour que les participants apprennent les cartes par cœur.', 'Pour que le groupe élise un personnage.'],
        ['Qu’est-ce qui avait découragé certains jeunes l’an dernier ?', 'L’idée qu’ils devaient parler de leur vie.', 'Le prix de l’inscription.', 'La difficulté de lire le texte d’une pièce complète.'],
        ['Sur quoi porte la discussion de fin de séance ?', 'Sur la manière de comprendre et de jouer les personnages.', 'Sur les problèmes personnels racontés par chacun.', 'Sur l’organisation du prochain spectacle.'],
        ['Comment découvrir l’atelier quand on hésite à s’inscrire pour la suite ?', 'On peut venir observer la première séance.', 'On doit préparer seul une scène chez soi.', 'On envoie la carte choisie à l’animatrice.'],
      ],
    },
    {
      id: 'sante-sante-mentale-ce-ecoute-entre-eleves',
      title: 'Une permanence tenue par des élèves',
      genre: 'e',
      text: 'Bonjour,\n\nVous avez proposé d’organiser une permanence entre élèves. Pendant la première semaine, deux volontaires seront présents à chaque pause de midi. Leur rôle sera d’accueillir, d’écouter et d’aider à trouver la bonne personne au centre. La référente viendra expliquer comment réagir lorsqu’une demande dépasse ce que le groupe peut faire.\n\nNous proposons de tenir la permanence dans la petite salle à côté du secrétariat. Elle est moins visible depuis le couloir, et on peut demander un entretien sans passer devant les élèves qui déjeunent. Les personnes qui préfèrent écrire pourront envoyer un message à l’adresse du centre. Nous utiliserons le registre pour noter le nombre de visites et améliorer les horaires. Il ne contiendra ni noms ni récits.\n\nPour préparer les permanences de la semaine suivante, indiquez avant vendredi quels jours vous pouvez tenir la salle avec un autre élève.\n\nLe conseil des élèves',
      questions: [
        ['Jusqu’où va le rôle des volontaires ?', 'Écouter et orienter vers une personne du centre.', 'Décider seuls du suivi de chaque personne.', 'Assurer les entretiens à la place de la référente.'],
        ['Pourquoi le groupe privilégie-t-il la petite salle ?', 'On peut s’y rendre avec davantage de discrétion.', 'Elle permet de manger pendant les échanges.', 'On peut y recevoir plus d’élèves en même temps.'],
        ['Que cherche à savoir le groupe grâce au registre ?', 'Quels horaires sont les plus utiles.', 'Quel élève est venu plusieurs fois.', 'Quels sujets les personnes ont abordés.'],
        ['Quelle réponse le conseil attend-il avant vendredi ?', 'Des disponibilités pour assurer une permanence en binôme.', 'Un compte rendu des premières visites.', 'Une inscription au cahier des visiteurs.'],
      ],
    },
  ],
  'bien-etre': [
    wellbeingReading,
    {
      id: 'sante-bien-etre-ce-carnet-de-rythme',
      title: 'Un carnet pour observer son rythme',
      genre: 'e',
      text: 'Bonjour Gisèle,\n\nMerci pour ton carnet. Tu notes que le lundi et le mercredi, tu rentres tard après l’atelier et tu prépares encore ton sac le soir. Le mardi, tes affaires sont prêtes dès que tu rentres. Tu as l’impression d’avoir davantage de temps pour toi ce jour-là, même si tu termines les cours à la même heure.\n\nPour la semaine suivante, je te propose d’essayer une seule modification. Prépare ton sac avant le dîner du mercredi. Ensuite, regarde si tu as pu garder le temps de lire que tu voulais. Tu n’as pas besoin de compter les minutes. Écris simplement ce qui a rendu l’essai facile ou difficile. Si tu as un imprévu, note-le aussi.\n\nLorsqu’on se reverra vendredi, on regardera ton carnet ensemble et tu décideras si cette habitude te convient.\n\nAmina, animatrice de l’atelier',
      questions: [
        ['Quel lien Gisèle a-t-elle remarqué en comparant ses soirées ?', 'Un sac prêt plus tôt lui laisse plus de temps pour elle.', 'Une fin de cours plus tardive lui permet de lire davantage.', 'Les jours d’atelier, elle finit toujours par dîner plus tôt.'],
        ['Pourquoi Amina propose-t-elle un seul changement ?', 'Pour pouvoir observer le résultat de cet essai.', 'Pour laisser Gisèle choisir un nouveau cours.', 'Pour que toutes les soirées deviennent identiques.'],
        ['Que doit noter Gisèle les jours où l’essai est difficile ?', 'Ce qui a gêné le déroulement prévu.', 'Le temps exact de chaque activité.', 'Le nombre de pages du livre.'],
        ['Qui décidera de garder cette habitude ?', 'Gisèle, après avoir examiné son essai avec Amina.', 'Amina, à partir des horaires du centre.', 'L’équipe de l’atelier, lors d’un vote.'],
      ],
    },
    {
      id: 'sante-bien-etre-ce-chorale-sans-audition',
      title: 'Une chorale où chacun trouve sa place',
      genre: 'a',
      text: 'Le centre ouvre une chorale qui accueille les débutants le mercredi à 17 h. Aucune audition n’est demandée. Les personnes qui souhaitent essayer peuvent écouter une répétition avant de décider. Des feuilles avec les paroles seront disponibles à l’entrée de la salle.\n\nAu départ, l’animatrice pensait que tout le monde voudrait chanter devant un public. Après une discussion avec les inscrits, elle a ajouté une deuxième possibilité. Une partie du groupe prépare deux chansons pour la fête de juin. Les autres peuvent chanter uniquement pendant les répétitions et aider à choisir les morceaux. Les deux groupes apprennent les mêmes chansons.\n\nLe centre prêtera la salle pendant six semaines. Si le groupe souhaite poursuivre, il fera le point sur les horaires, le coût et les attentes des participants. La décision sera prise ensemble à la dernière répétition.',
      questions: [
        ['Comment une personne peut-elle découvrir la chorale avant de s’engager ?', 'En écoutant une répétition.', 'En envoyant un enregistrement pour l’audition.', 'En chantant seule lors de la fête.'],
        ['Pourquoi l’animatrice a-t-elle changé le projet initial ?', 'Certains veulent chanter sans monter sur scène.', 'Le public a demandé plus de morceaux.', 'Les débutants ne peuvent pas apprendre les mêmes chansons.'],
        ['Quelle activité reste commune aux deux groupes ?', 'Apprendre les chansons pendant les répétitions.', 'Monter sur scène à la fête.', 'Payer la location de la salle chaque semaine.'],
        ['Que décidera le groupe à la fin des six semaines ?', 'S’il veut poursuivre l’activité et sous quelles conditions.', 'Quelles personnes ont réussi l’audition.', 'Quelles chansons seront interdites au centre.'],
      ],
    },
    {
      id: 'sante-bien-etre-ce-benevolat-en-equipe',
      title: 'Un engagement à partager',
      genre: 'w',
      text: 'Mina : Avec la maison de quartier, on prépare une collecte de livres sur quatre samedis. J’aimerais aider, mais je garde parfois mon petit frère. Je me demande si je peux m’engager sans promettre tous mes samedis.\n\nHugo : J’en ai parlé à l’organisatrice. Il faut deux personnes chaque semaine. On peut aussi mettre des étiquettes sur les livres en dehors des heures de collecte. Ça lui serait utile.\n\nMina : Je peux venir les deux premiers samedis et étiqueter des livres le mercredi suivant. Tu préfères garder la table ou t’occuper du tri ?\n\nHugo : Le tri me plairait davantage. Je peux venir les trois dernières semaines. On peut faire équipe le deuxième samedi et expliquer à l’organisatrice quels créneaux restent libres. Comme ça, elle pourra chercher d’autres personnes avant le lancement.\n\nMina : Envoie-lui notre proposition. Je vérifierai mes horaires avec ma famille ce soir.',
      questions: [
        ['Pourquoi Mina cherche-t-elle une autre façon de participer ?', 'Elle ne peut pas garantir sa présence chaque samedi.', 'Elle trouve les livres trop difficiles à classer.', 'Elle veut organiser la collecte sans les autres.'],
        ['Comment peut-on aider en dehors des heures de collecte ?', 'En mettant des étiquettes sur les livres.', 'En gardant seul la table un autre jour.', 'En avançant la date de la collecte.'],
        ['Quel samedi Mina et Hugo peuvent-ils travailler ensemble ?', 'Le deuxième samedi.', 'Le premier samedi.', 'Le dernier samedi.'],
        ['Pourquoi Hugo veut-il signaler rapidement les créneaux libres ?', 'Pour laisser du temps à l’organisatrice pour compléter l’équipe.', 'Pour demander à Mina de venir aux quatre dates.', 'Pour supprimer le tri des livres.'],
      ],
    },
  ],
  stress: [
    stressReading,
    {
      id: 'sante-stress-ce-file-au-comptoir',
      title: 'Quand plusieurs personnes attendent au comptoir',
      genre: 'a',
      text: 'Pendant son premier jour de stage, Jules devait accueillir les visiteurs du centre sportif. Une équipe est arrivée alors qu’il aidait une personne à retrouver sa réservation. Il a essayé de répondre à tout le monde en même temps. Deux visiteurs sont repartis sans avoir compris où se trouvait le vestiaire.\n\nAu moment du bilan, sa tutrice lui a montré le tableau des arrivées. Lorsqu’un groupe annoncé arrive, Jules peut lui indiquer de patienter près du panneau pendant qu’il termine avec la première personne. Pour une question courte, comme le numéro du vestiaire, un collègue peut prendre le relais.\n\nLe lendemain, Jules a expliqué l’attente aux personnes dans la file. Il a demandé l’aide de son collègue avant que le groupe devienne trop nombreux. À la fin de son service, les deux ont noté qu’il restait une consigne à ajouter sur le panneau.',
      questions: [
        ['Quelle réaction a compliqué le premier accueil ?', 'Jules a voulu traiter plusieurs demandes à la fois.', 'Jules a oublié qu’une réservation existait.', 'Jules a pris trop de temps pour lire le panneau.'],
        ['Comment la tutrice conseille-t-elle à Jules de gérer l’arrivée d’un groupe ?', 'Lui indiquer où attendre et terminer la demande en cours.', 'Quitter le comptoir pour accompagner le groupe.', 'Envoyer tout le monde au vestiaire immédiatement.'],
        ['Quel changement Jules met-il en place dès le lendemain ?', 'Il explique l’attente et sollicite son collègue plus tôt.', 'Il prend toutes les réservations par écrit après son service.', 'Il demande que les groupes arrivent à un autre moment.'],
        ['À quoi devrait servir la consigne supplémentaire sur le panneau ?', 'À donner plus facilement une information aux visiteurs.', 'À réserver la salle pour les stagiaires.', 'À changer l’ordre des arrivées annoncées.'],
      ],
    },
    {
      id: 'sante-stress-ce-rappels-automatiques',
      title: 'Un rappel qui arrive trop tôt',
      genre: 'e',
      text: 'Bonjour Zoé,\n\nJ’ai lu ton message sur les trois rappels reçus hier. Sur la plateforme, ils sont envoyés automatiquement dès qu’un dossier apparaît comme incomplet. Ta photo de l’attestation est bien arrivée mardi. Je dois encore la valider, donc la plateforme continue d’afficher un rappel. Les documents déposés avant vendredi à 18 h sont traités la semaine suivante.\n\nSi ton écran indique « fichier reçu », tu peux laisser le document en place. Un nouvel envoi créerait une deuxième entrée et pourrait ralentir la vérification. S’il manque une page, je t’écrirai moi-même.\n\nTu peux aussi désactiver les rappels automatiques pour ce dossier et consulter le statut lundi après 14 h. Les messages du secrétariat resteront visibles dans ta boîte. Je vais proposer à l’équipe de préciser la différence entre un fichier reçu et un fichier validé dans le prochain courriel aux élèves.\n\nM. Rey, secrétariat',
      questions: [
        ['Pourquoi Zoé reçoit-elle encore des rappels ?', 'Son document est arrivé et attend sa validation.', 'Le secrétariat a rejeté sa photo.', 'La date limite est déjà passée.'],
        ['Pourquoi M. Rey lui conseille-t-il de garder le document en place ?', 'Un nouvel envoi pourrait compliquer la vérification.', 'Un deuxième envoi supprimerait tous les messages.', 'La plateforme accepte une seule connexion par jour.'],
        ['Comment Zoé saura-t-elle qu’il manque une page ?', 'M. Rey lui écrira directement.', 'Le premier rappel changera de couleur.', 'La plateforme effacera son fichier.'],
        ['Quel changement M. Rey souhaite-t-il pour les prochains élèves ?', 'Expliquer la différence entre la réception et la validation.', 'Traiter tous les documents le jour de leur envoi.', 'Supprimer la boîte de messages du secrétariat.'],
      ],
    },
    {
      id: 'sante-stress-ce-bilan-tournoi',
      title: 'Faire le bilan après un tournoi',
      genre: 'w',
      text: 'Nino : Le tournoi s’est terminé en retard. J’ai annoncé le premier match alors que l’équipe de la table n’avait pas encore reçu les feuilles. J’ai cru que c’était à moi de tout régler tout de suite.\n\nAya : De mon côté, j’attendais que quelqu’un me confirme les changements. Puis deux personnes m’ont demandé de déplacer la même équipe vers des terrains différents.\n\nNino : On peut noter ce qui a bloqué avant de chercher une solution. Pour moi, il faut choisir une seule personne qui confirme les changements et donner les feuilles avant l’arrivée des équipes.\n\nAya : D’accord. On pourrait faire un essai sur un match mercredi pour voir si la nouvelle consigne est claire. J’aimerais aussi garder l’annonce des résultats à la fin. Ce moment a bien marché.\n\nNino : Je propose ces trois points au club demain. On demandera aux équipes ce qu’elles en pensent après l’essai.',
      questions: [
        ['Quel problème Aya a-t-elle rencontré ?', 'Elle a reçu deux consignes incompatibles.', 'Elle a oublié d’annoncer les résultats.', 'Elle n’a pas trouvé le premier terrain.'],
        ['Quelle solution réduirait ce problème selon Nino ?', 'Faire confirmer les changements par une seule personne.', 'Envoyer toutes les équipes au même endroit.', 'Changer la personne qui annonce les résultats.'],
        ['Pourquoi Aya propose-t-elle un essai sur un seul match ?', 'Pour vérifier la consigne avant de l’appliquer à tout le tournoi.', 'Pour sélectionner les équipes du prochain tournoi.', 'Pour tester un autre système de calcul des résultats.'],
        ['Quel aspect de l’organisation Aya souhaite-t-elle conserver ?', 'L’annonce finale des résultats.', 'L’envoi des consignes par plusieurs personnes.', 'La remise des feuilles après le début du match.'],
      ],
    },
  ],
}
