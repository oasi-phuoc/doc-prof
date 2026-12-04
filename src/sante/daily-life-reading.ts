import type { SanteReadingDraft } from './types'
import { foodHabitsPosters } from './food-habits-reading'
import { hygienePosters } from './hygiene-reading'

export const dailyLifeReadings: Readonly<Partial<Record<string, readonly SanteReadingDraft[]>>> = {
  hygiene: [
    {
      id: 'sante-hygiene-ce-kit-au-centre',
      title: 'Un kit d’hygiène à l’accueil',
      genre: 'a',
      text: 'Le centre met des kits d’hygiène à disposition des élèves pendant les semaines de stage. Chaque kit contient du savon, une brosse à dents et un petit tube de dentifrice. Pour en demander un, passez à l’accueil entre 8 h et 9 h ou entre 15 h et 16 h. Vous pouvez aussi remettre un billet fermé au secrétariat. Indiquez votre prénom et le moment où vous pouvez venir. L’équipe prépare alors le kit dans un sac fermé. Si vous avez seulement besoin d’un objet, précisez lequel sur le billet.',
      questions: [
        ['Quel kit peut recevoir une élève qui n’a plus de dentifrice ni de savon ?', 'Le kit préparé par le centre pendant le stage.', 'Un kit réservé aux personnes qui arrivent après 16 h.', 'Un kit à composer dans le vestiaire.'],
        ['Quand peut-elle retirer le kit après le repas de midi ?', 'Entre 15 h et 16 h.', 'Entre 8 h et 9 h.', 'Entre 12 h et 13 h.'],
        ['Que doit contenir le billet pour que l’équipe prépare la remise ?', 'Le prénom et le moment du passage.', 'Le nom du lieu de stage et le contenu du sac.', 'L’heure de début du stage et le nom de l’enseignant.'],
        ['Que faut-il préciser pour recevoir une brosse à dents seule ?', 'Que la brosse à dents est le seul objet demandé.', 'Que le sac doit contenir trois brosses à dents.', 'Que le savon doit être remplacé par un autre produit.'],
      ],
    },
    {
      id: 'sante-hygiene-ce-chaussons-pretes',
      title: 'Des chaussons en prêt à la salle de sport',
      genre: 'e',
      text: 'Bonjour,\n\nSamedi, le club prête des chaussons aux élèves qui viennent essayer le cours de sport. Les paires propres sont sur la table de l’accueil. Demandez votre taille avant la séance et enfilez les chaussons dans le vestiaire. Après le cours, mettez les deux chaussons dans le même sac en filet. Déposez le sac dans le bac bleu près de la sortie. L’équipe lave les paires ensemble le lundi. Si une paire est abîmée, prévenez l’accueil et posez-la dans le panier jaune.\n\nL’équipe du club',
      questions: [
        ['Que fait une élève qui n’a pas de chaussons avant l’essai ?', 'Elle demande une paire à sa taille à l’arrivée.', 'Elle prend une paire dans le bac de retour.', 'Elle attend le lavage du lundi.'],
        ['Où et quand faut-il mettre les chaussons ?', 'Dans le vestiaire, avant la séance.', 'Près de la sortie, après la séance.', 'À l’accueil, avant de demander sa taille.'],
        ['Pourquoi faut-il mettre les deux chaussons dans le même sac ?', 'Pour rendre la paire ensemble au moment du lavage.', 'Pour montrer sa taille à l’accueil.', 'Pour réserver la paire pour le samedi suivant.'],
        ['Que doit faire un élève si un chausson est déchiré ?', 'Prévenir l’accueil et mettre la paire dans le panier jaune.', 'Mettre la paire avec les autres dans le bac bleu.', 'Remettre la paire sur la table des chaussons propres.'],
      ],
    },
    {
      id: 'sante-hygiene-ce-savon-sans-parfum',
      title: 'Quel savon mettre au lavabo partagé ?',
      genre: 'w',
      text: 'Nina : Il reste une bouteille de savon à la lavande. On peut l’ouvrir pour le lavabo de la salle commune ?\n\nDavid : Zoé nous a demandé de garder un savon sans parfum dans cette salle. Elle utilise le lavabo chaque matin avant son cours. Le flacon sans parfum est presque vide.\n\nNina : Il y a une recharge sans parfum dans l’armoire près de l’accueil. Je peux la chercher et remplir le flacon cet après-midi.\n\nDavid : Merci. Je vais poser la bouteille à la lavande dans la salle de sport. Dans cette salle, il y a déjà un autre flacon sans parfum.',
      questions: [
        ['Pourquoi David veut-il garder un savon sans parfum dans la salle commune ?', 'Zoé l’a demandé et se sert de ce lavabo chaque matin.', 'Le club de sport a besoin du dernier flacon à la lavande.', 'Le lavabo de l’accueil est fermé le matin.'],
        ['Quel objet Nina va-t-elle chercher pour continuer à utiliser le même flacon ?', 'La recharge sans parfum.', 'Une nouvelle bouteille à la lavande.', 'Le flacon de la salle de sport.'],
        ['À quel endroit va aller la bouteille à la lavande ?', 'Dans la salle de sport.', 'Dans l’armoire près de l’accueil.', 'Au lavabo de la salle commune.'],
        ['Dans quelles pièces restera-t-il du savon sans parfum ?', 'Dans la salle commune et dans la salle de sport.', 'À l’accueil et dans la salle commune.', 'À l’accueil et dans la salle de sport.'],
      ],
    },
    {
      id: 'sante-hygiene-ce-coiffure-solidaire',
      title: 'Les préparatifs d’un atelier de coiffure',
      genre: 'a',
      text: 'Le foyer organise un atelier de coiffure jeudi après le cours. Apportez votre peigne si vous en avez un. Léon prépare des peignes propres pour les élèves qui en ont besoin. Il pose les peignes à prêter sur un plateau près du miroir. Après usage, déposez le peigne prêté dans le panier marqué « À nettoyer ». Gardez votre peigne personnel dans votre sac. L’équipe prépare une serviette propre pour chaque personne. Les serviettes utilisées seront lavées après l’atelier. Si vous voulez simplement regarder, vous pouvez vous asseoir près de la porte.',
      questions: [
        ['Que fait une personne qui n’a pas de peigne ?', 'Elle prend un peigne à prêter sur le plateau.', 'Elle utilise le peigne personnel d’un autre élève.', 'Elle prend un peigne dans le panier « À nettoyer ».'],
        ['Quel peigne faut-il garder dans son sac ?', 'Le peigne personnel.', 'Le peigne propre du plateau.', 'Tous les peignes utilisés dans l’atelier.'],
        ['Que devient le matériel qui a servi ?', 'Les peignes prêtés vont au panier et les serviettes sont lavées.', 'Les peignes prêtés et les serviettes retournent au plateau.', 'Les élèves emportent les peignes prêtés et les serviettes.'],
        ['Où peut s’asseoir une personne qui veut observer sans participer ?', 'Près de la porte.', 'Près du miroir, à la place de Léon.', 'Au milieu du passage vers le panier.'],
      ],
    },
    ...hygienePosters,
  ],
  alimentation: [
    {
      id: 'sante-alimentation-ce-invendus-au-centre',
      title: 'Un atelier pour cuisiner les invendus',
      genre: 'a',
      text: 'Jeudi, le boulanger et le maraîcher du quartier offrent du pain et des légumes qu’ils n’ont pas vendus le matin. Le foyer propose un atelier de cuisine à 16 h. Venez à 15 h 45 si vous voulez participer à la préparation. Lina montre comment trier les légumes pour choisir ceux de la soupe. Les élèves qui terminent les cours plus tard peuvent rejoindre le groupe pour le repas à 18 h. Inscrivez-vous avant mercredi au foyer, même si vous venez seulement manger. Les places sont limitées dans la salle.',
      questions: [
        ['Qui fournit les aliments principaux de l’atelier ?', 'Un boulanger et un maraîcher du quartier.', 'Les élèves qui s’inscrivent pour le repas.', 'Lina et les équipes de la cantine.'],
        ['Quelle heure convient à un élève qui veut aider à préparer ?', '15 h 45, avant le début de l’atelier.', '16 h 45, après le tri des légumes.', '18 h, au moment du repas.'],
        ['À quoi va servir le tri proposé par Lina ?', 'À choisir les légumes pour la soupe.', 'À partager le pain avant le repas.', 'À compter les personnes dans la salle.'],
        ['Que doit faire une personne qui peut seulement venir manger ?', 'S’inscrire avant mercredi et venir à 18 h.', 'Apporter des légumes mercredi à 15 h 45.', 'Venir à 18 h sans passer par le foyer.'],
      ],
    },
    {
      id: 'sante-alimentation-ce-petit-dejeuner-deux-formules',
      title: 'Deux formules avant les cours',
      genre: 'e',
      text: 'Bonjour,\n\nLe foyer ouvre sa table du petit-déjeuner du mardi au vendredi. Pour 3 francs, vous pouvez choisir du pain, un fruit et une boisson chaude. Si vous devez reprendre le bus rapidement, demandez le sachet à emporter. Il contient le pain et le fruit, avec une petite bouteille d’eau à la place de la boisson chaude. Les deux formules coûtent le même prix. Le foyer ouvre à 7 h 15. La table ferme à 7 h 50, mais on peut encore prendre les sachets à l’accueil jusqu’à 8 h.\n\nL’équipe du foyer',
      questions: [
        ['Quel jour les deux formules sont-elles proposées ?', 'Le jeudi.', 'Le lundi.', 'Le samedi.'],
        ['Quelle différence y a-t-il entre les deux formules ?', 'La boisson change quand on emporte le repas.', 'Le sachet contient un fruit de plus.', 'Le prix dépend du temps passé au foyer.'],
        ['Que peut prendre une personne qui arrive à 7 h 55 ?', 'Le sachet à l’accueil.', 'Le petit-déjeuner à table.', 'Une boisson chaude dans le sachet.'],
        ['Combien paient deux amis qui choisissent chacun une formule différente ?', '6 francs, car les deux formules ont le même prix.', '3 francs, car le sachet est gratuit.', '9 francs, car la bouteille coûte 3 francs de plus.'],
      ],
    },
    {
      id: 'sante-alimentation-ce-degustation-de-soupes',
      title: 'Donner son avis sur deux soupes',
      genre: 'w',
      text: 'Amir : Notre équipe a préparé une soupe de carottes et une soupe de lentilles pour la fête. Quelle soupe voulez-vous ajouter au menu du foyer ?\n\nMaé : J’ai préféré la soupe de lentilles. Elle est plus épaisse et une petite assiette m’a suffi.\n\nLivia : Celle aux carottes était plus douce. Je vais la proposer avec du pain et du fromage.\n\nAmir : Le foyer cherche un repas complet pour le jour où il ne servira pas de fromage. Je vais proposer les lentilles ce jour-là. Pour les carottes, je vais demander si on peut les servir au prochain goûter salé.',
      questions: [
        ['À quelle occasion les deux soupes ont-elles été préparées ?', 'Pour une fête.', 'Pour un cours de sport.', 'Pour le petit-déjeuner du foyer.'],
        ['Quel détail Maé donne-t-elle pour expliquer sa préférence ?', 'Une petite assiette de lentilles lui a suffi.', 'Le goût des carottes est plus doux.', 'Le fromage accompagne mieux les lentilles.'],
        ['Dans quel repas Livia mettrait-elle la soupe de carottes ?', 'Dans un repas avec du pain et du fromage.', 'Dans un repas qui contient déjà des lentilles.', 'Dans un repas qui ne propose aucun accompagnement.'],
        ['Quelle proposition Amir fait-il pour le jour sans fromage ?', 'Servir la soupe de lentilles.', 'Servir la soupe de carottes seule.', 'Annuler la soupe et garder seulement le pain.'],
      ],
    },
    {
      id: 'sante-alimentation-ce-frigo-du-foyer',
      title: 'Où ranger son repas de midi ?',
      genre: 'a',
      text: 'La salle de pause possède un réfrigérateur pour les repas de midi. L’étagère du haut est réservée aux boîtes personnelles. Écrivez votre prénom et la date sur la boîte. Sur l’étagère du bas, le foyer place les aliments qu’il offre à tous, avec une étiquette verte. Les pains à partager restent dans le panier sur la table. Mercredi, le réfrigérateur sera nettoyé à 16 h. Prenez votre boîte avant de partir en cours l’après-midi si vous quittez le centre plus tard. Demandez à l’accueil où la garder jusqu’à votre départ.',
      questions: [
        ['Une élève apporte sa propre salade dans une boîte. Où doit-elle la poser ?', 'En haut du réfrigérateur, avec son prénom et la date.', 'En bas du réfrigérateur, avec une étiquette verte.', 'Dans le panier avec le pain à partager.'],
        ['Comment reconnaître ce que le foyer offre à partager au réfrigérateur ?', 'L’aliment est en bas et porte une étiquette verte.', 'La boîte est en haut et porte le prénom d’un élève.', 'L’aliment est à côté du panier à pain sur la table.'],
        ['Pourquoi faut-il retirer sa boîte mercredi avant les cours de l’après-midi ?', 'Le réfrigérateur sera nettoyé à 16 h.', 'Le foyer commencera à vendre les repas à 16 h.', 'Les boîtes seront distribuées à d’autres élèves.'],
        ['À qui s’adresse une personne qui a besoin de conserver sa boîte jusqu’à son départ ?', 'À l’accueil.', 'Au groupe qui partage le pain.', 'À la personne dont le prénom est sur l’étagère du haut.'],
      ],
    },
    ...foodHabitsPosters,
  ],
}
