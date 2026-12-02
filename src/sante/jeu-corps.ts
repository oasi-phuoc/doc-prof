import { pick, type Rng } from '@/math/rng'
import type { TcfCeAnnonce, TcfQuestion } from '@/tcf/types'
import { anatomyLabel, anatomyVocabulary } from './anatomie'

export const BODY_GAME_TYPE = 'sante-corps-ce-a1'
export const BODY_GAME_QUESTION_COUNT = 8
export type BodyGameLevel = 'A1' | 'A2'
export type BodyGameFormat = 'qcm_texte' | 'qcm_image'

const anatomy = new Map(Object.values(anatomyVocabulary).flat().map((term) => [term.id, term]))

function q(enonce: string, correct: string, other: string, another: string): TcfQuestion {
  return {
    enonce, type_reponse: 'qcm_texte', points: 1, melanger: true,
    choix: [correct, other, another].map((texte, index) => ({ id: String(index + 1), texte, correct: index === 0 })),
    formes: { lignes: { nb_lignes: 1, reponse_modele: correct } },
  }
}

function part(enonce: string, correct: string, other: string, another: string): TcfQuestion {
  const [answer, second, third] = [correct, other, another].map((id) => anatomy.get(id)!)
  const question = q(enonce, anatomyLabel(answer!), anatomyLabel(second!), anatomyLabel(third!))
  question.formes!.qcm_image = {
    melanger: true,
    choix: [answer!, second!, third!].map(({ image }, index) => ({ id: String(index + 1), image, correct: index === 0 })),
  }
  return question
}

function reading(id: string, niveau: TcfCeAnnonce['niveau'], titre: string, texte: string, questions: TcfQuestion[]): TcfCeAnnonce {
  return { id, niveau, competence: 'CE', type_exercice: 'annonce', scene: titre, support: { titre, texte, image: null }, questions }
}

const a1 = (slug: string, title: string, text: string, questions: TcfQuestion[]) =>
  reading(slug === 'jeu-du-corps' ? BODY_GAME_TYPE : 'sante-corps-lecture-' + slug, 'A0-A1', title, text, questions)
const a2 = (slug: string, title: string, text: string, questions: TcfQuestion[]) =>
  reading('sante-corps-lecture-' + slug, 'A1-A2', title, text, questions)

export const bodyGameBank: Record<BodyGameLevel, readonly TcfCeAnnonce[]> = {
  A1: [
    a1('jeu-du-corps', 'Le jeu du corps',
      'Dans la cour, Lina anime un jeu. Sami se place devant le banc. Lina dit « un » et Sami lève la main gauche. Au mot « deux », il touche son nez. Au mot « trois », il plie les genoux. Si Sami se trompe, il refait le geste. À la fin, les élèves changent de rôle et Sami donne les consignes.', [
      q('Où sont les élèves ?', 'Dans la cour', 'Dans la classe', 'À la piscine'),
      q('Qui donne les premières consignes ?', 'Lina', 'Sami', 'Le professeur'),
      q('Où est Sami au début ?', 'Devant le banc', 'Derrière le banc', 'Sur le banc'),
      q('Quelle main lève Sami ?', 'La main gauche', 'La main droite', 'Les deux mains'),
      part('Que touche Sami au mot « deux » ?', 'nez', 'menton', 'front'),
      part('Que plie-t-il au mot « trois » ?', 'genou', 'coude', 'doigt'),
      q('Que fait Sami en cas d’erreur ?', 'Il refait le geste.', 'Il quitte la cour.', 'Il s’assoit.'),
      q('Qui donne les consignes à la fin ?', 'Sami', 'Lina', 'Les deux en même temps'),
    ]),
    a1('chute-velo', 'Une chute à vélo',
      'Dimanche matin, Noé roule à vélo près du parc. Il tombe dans un virage sur le chemin mouillé. Son casque reste sur sa tête. Noé se blesse au genou droit. Il a aussi mal à la main gauche. Il s’assoit sur un banc. Son ami Ali appelle la mère de Noé. Elle arrive en voiture et ramène Noé à la maison.', [
      q('Quand Noé fait-il du vélo ?', 'Dimanche matin', 'Samedi soir', 'Lundi après-midi'),
      q('Où Noé tombe-t-il ?', 'Dans un virage près du parc', 'Dans la cour de l’école', 'Devant sa maison'),
      q('Comment est le chemin ?', 'Mouillé', 'Couvert de neige', 'Sec'),
      part('Où est son casque après la chute ?', 'tete', 'dos', 'main'),
      part('Où Noé se blesse-t-il ?', 'genou', 'ventre', 'coude'),
      q('Quelle main lui fait mal ?', 'La gauche', 'La droite', 'Les deux'),
      q('Qui appelle la mère de Noé ?', 'Ali', 'Noé', 'Un passant'),
      q('Comment Noé rentre-t-il ?', 'En voiture', 'À vélo', 'À pied'),
    ]),
    a1('courriel-prof', 'Un courriel avant le cours',
      'À : Madame Meier\nObjet : Cours de français de mardi\n\nBonjour Madame,\nJe reste à la maison ce matin. J’ai mal à la gorge depuis hier soir. J’ai rendez-vous à 11 h au cabinet près de la gare. Je peux faire les exercices à la maison cet après-midi. Pouvez-vous m’envoyer la page à faire ? Je vous écris demain pour vous donner des nouvelles.\nMerci,\nYasmine', [
      q('Qui écrit ce courriel ?', 'Yasmine', 'Madame Meier', 'Le médecin'),
      q('De quel cours parle l’objet ?', 'Du cours de français', 'Du cours de sport', 'Du cours de sciences'),
      q('Où Yasmine a-t-elle mal ?', 'À la gorge', 'Au ventre', 'À la tête'),
      q('Depuis quand a-t-elle mal ?', 'Depuis hier soir', 'Depuis ce matin', 'Depuis dimanche'),
      q('À quelle heure est le rendez-vous ?', 'À 11 h', 'À 9 h', 'À 15 h'),
      q('Où est le cabinet ?', 'Près de la gare', 'Près de la piscine', 'Dans l’école'),
      q('Que demande Yasmine à sa professeure ?', 'La page à faire', 'Une nouvelle date de rendez-vous', 'Un livre à acheter'),
      q('Quand Yasmine va-t-elle donner des nouvelles ?', 'Demain', 'Aujourd’hui à midi', 'La semaine prochaine'),
    ]),
    a1('fiche-cabinet', 'La fiche du cabinet',
      'Cabinet du Parc — Fiche de rendez-vous\nPrénom : Sara | Nom : Lopes\nDate : jeudi 18 mars | Heure : 14 h 30\nMotif : douleur à l’oreille gauche depuis lundi.\nPraticienne : docteure Ndiaye, salle 3.\n\nCette fiche reste à l’accueil. Sara attend dans la salle bleue. Elle présente sa carte d’assurance à la personne de l’accueil. Son père l’accompagne.', [
      q('Quel est le nom de famille de Sara ?', 'Lopes', 'Ndiaye', 'Parc'),
      q('Quel jour a lieu le rendez-vous ?', 'Jeudi', 'Lundi', 'Mardi'),
      q('À quelle heure est le rendez-vous ?', 'À 14 h 30', 'À 13 h 30', 'À 15 h'),
      q('Quelle oreille lui fait mal ?', 'L’oreille gauche', 'L’oreille droite', 'Les deux oreilles'),
      q('Dans quelle salle travaille la docteure ?', 'Salle 3', 'Salle 1', 'Salle 2'),
      q('Où Sara attend-elle ?', 'Dans la salle bleue', 'Dans la rue', 'Dans la salle verte'),
      q('Quel document Sara présente-t-elle ?', 'Sa carte d’assurance', 'Sa carte du bus', 'Son carnet d’école'),
      q('Qui accompagne Sara ?', 'Son père', 'Sa tante', 'Sa sœur'),
    ]),
    a1('affiche-gymnase', 'Un mot à la porte du gymnase',
      'Cours de danse — groupe du jeudi\n\nAujourd’hui, le cours a lieu dans la petite salle, au premier étage. L’entrée du gymnase est fermée. Rendez-vous à 17 h 15 devant le vestiaire. Prenez une bouteille d’eau. Pendant le premier exercice, posez les mains sur les hanches et pliez les genoux. Pour le dernier exercice, tendez les bras. La séance dure 45 minutes.\nClara, votre professeure', [
      q('À qui s’adresse ce mot ?', 'Au groupe de danse du jeudi', 'Aux visiteurs de la piscine', 'Aux parents du groupe de foot'),
      q('Où est la petite salle ?', 'Au premier étage', 'Au rez-de-chaussée', 'Au deuxième étage'),
      q('Pourquoi le groupe change-t-il de salle ?', 'L’entrée du gymnase est fermée.', 'La professeure est absente.', 'La salle est trop froide.'),
      q('Où le groupe se retrouve-t-il ?', 'Devant le vestiaire', 'Devant la gare', 'Dans la cour'),
      q('À quelle heure est le rendez-vous ?', 'À 17 h 15', 'À 17 h 45', 'À 18 h 15'),
      q('Que faut-il prendre ?', 'Une bouteille d’eau', 'Un carnet', 'Un ballon'),
      part('Que plie-t-on au premier exercice ?', 'genou', 'coude', 'doigt'),
      part('Que tend-on au dernier exercice ?', 'bras', 'jambe', 'main'),
    ]),
    a1('comptoir-pharmacie', 'Au comptoir de la pharmacie',
      '— Bonjour, je cherche des pansements. J’ai une ampoule au talon.\n— Depuis quand ?\n— Depuis ma marche de samedi. Je portais des chaussures neuves.\n— Vous souhaitez une grande ou une petite boîte ?\n— Une petite, s’il vous plaît. Je pars en train cet après-midi.\n— Voici une boîte de cinq pansements. Elle coûte six francs.\n— Merci. Je paie avec ma carte.', [
      q('Que cherche la cliente ?', 'Des pansements', 'Du savon', 'Une brosse à dents'),
      q('Où est l’ampoule ?', 'Au talon', 'Au coude', 'Au bout du doigt'),
      q('Depuis quel jour a-t-elle cette ampoule ?', 'Samedi', 'Mardi', 'Jeudi'),
      q('Que portait-elle pendant la marche ?', 'Des chaussures neuves', 'Des gants neufs', 'Des chaussettes de sport prêtées'),
      q('Quelle boîte choisit-elle ?', 'La petite', 'La grande', 'Un lot de deux boîtes'),
      q('Combien de pansements contient la boîte ?', 'Cinq', 'Six', 'Dix'),
      q('Comment la cliente paie-t-elle ?', 'Avec sa carte', 'En espèces', 'Avec un bon'),
      q('Comment part-elle cet après-midi ?', 'En train', 'En bus', 'En voiture'),
    ]),
    a1('sms-bus', 'Un SMS depuis le bus',
      'Salut Léa ! Je suis dans le bus 4. Je sors de chez le dentiste. Il a regardé ma dent du fond, à gauche. Je rentre chez moi chercher mon sac. Je serai à la bibliothèque à 16 h 20, avec vingt minutes de retard. Tu peux prendre une table près de la fenêtre ? J’apporte le livre de sciences. À tout à l’heure, Rami.', [
      q('À qui est destiné le message ?', 'À Léa', 'À Rami', 'Au dentiste'),
      q('Quel bus Rami prend-il ?', 'Le 4', 'Le 6', 'Le 14'),
      part('Qu’est-ce que le dentiste a examiné ?', 'dents', 'nez', 'oeil'),
      q('De quel côté est la dent examinée ?', 'À gauche', 'À droite', 'Au milieu'),
      q('Pourquoi Rami passe-t-il chez lui ?', 'Pour chercher son sac', 'Pour dîner', 'Pour appeler le dentiste'),
      q('Quand arrive-t-il à la bibliothèque ?', 'À 16 h 20', 'À 16 h', 'À 16 h 40'),
      q('Où Léa doit-elle prendre une table ?', 'Près de la fenêtre', 'Près de l’entrée', 'Dans le jardin'),
      q('Quel livre apporte Rami ?', 'Le livre de sciences', 'Un dictionnaire', 'Un roman'),
    ]),
    a1('piscine', 'Le billet de la piscine',
      'Piscine des Tilleuls — Découverte de la natation\nSamedi, de 10 h à 10 h 45. Entrez par la porte B. Montrez ce billet à Ana, à l’accueil. Mettez un bonnet sur votre tête pour couvrir vos cheveux. Prenez une douche avant d’entrer dans le bassin. Dans l’eau, travaillez d’abord les mouvements des jambes. Des planches sont disponibles au bord du bassin. Après le cours, rapportez votre planche à Ana.', [
      q('Quelle activité propose le billet ?', 'Une découverte de la natation', 'Un spectacle de danse', 'Une visite de la piscine'),
      q('Quel jour a lieu le cours ?', 'Samedi', 'Vendredi', 'Dimanche'),
      q('Par quelle porte faut-il entrer ?', 'La porte B', 'La porte A', 'La porte C'),
      q('À qui faut-il montrer le billet ?', 'À Ana', 'À un autre élève', 'Au maître-nageur dans l’eau'),
      part('Que couvre le bonnet ?', 'cheveux', 'dents', 'pied'),
      q('Que fait-on avant d’entrer dans l’eau ?', 'On prend une douche.', 'On rend sa planche.', 'On s’assoit au bord du bassin.'),
      part('Quelle partie du corps travaille-t-on d’abord ?', 'jambe', 'bras', 'coude'),
      q('Que doit-on rapporter à la fin du cours ?', 'La planche', 'Le billet', 'Le bonnet'),
    ]),
    a1('atelier-argile', 'Un personnage en argile',
      'À l’atelier, Inès fabrique un petit personnage en argile. D’abord, elle fait une grosse boule pour le ventre. Le cou est un petit rouleau entre la tête et le ventre. Elle prépare deux pieds plats pour que le personnage reste debout. À la fin, elle ajoute trois doigts à chaque main. L’animateur pose la figurine sur une planche. L’argile sèche jusqu’à demain, avant la peinture.', [
      q('De quoi Inès fait-elle son personnage ?', 'D’argile', 'De papier', 'De bois'),
      part('Quelle partie est faite avec la grosse boule ?', 'ventre', 'tete', 'genou'),
      q('Quelle forme Inès donne-t-elle au cou ?', 'Un petit rouleau', 'Une grosse boule', 'Un cube'),
      q('Où se trouve le cou du personnage ?', 'Entre la tête et le ventre', 'Entre les deux pieds', 'Entre le bras et la main'),
      part('Qu’est-ce qui aide la figurine à rester debout ?', 'pied', 'doigt', 'coude'),
      q('Combien de doigts Inès met-elle à chaque main ?', 'Trois', 'Deux', 'Cinq'),
      q('Sur quoi l’animateur pose-t-il la figurine ?', 'Une planche', 'Un tapis', 'Une chaise'),
      q('Quand la figurine pourra-t-elle être peinte ?', 'Demain, après le séchage', 'Avant de sécher', 'Pendant que l’argile est mouillée'),
    ]),
    a1('invitation-gout', 'Une invitation à l’atelier du goût',
      'Tu es invité à l’atelier du goût, vendredi à midi à la cantine. Par équipes de trois, vous fermerez les yeux pour goûter un morceau de pomme, une cuillère de yaourt et un morceau de pain. Dites si le goût est sucré, salé ou acide. Notez un mot par aliment sur votre fiche. Si tu as une allergie, parle à Élodie, la responsable, avant de t’inscrire.', [
      q('Qu’est-ce que l’invitation propose ?', 'Un atelier du goût', 'Un cours de cuisine', 'Un pique-nique'),
      q('Où a lieu l’activité ?', 'À la cantine', 'Au marché', 'Dans la cour'),
      q('Quand commence l’atelier ?', 'Vendredi à midi', 'Mardi à midi', 'Vendredi à 17 h'),
      q('Combien de personnes y a-t-il par équipe ?', 'Trois', 'Deux', 'Quatre'),
      part('Que ferme-t-on avant de goûter ?', 'yeux', 'bouche', 'main'),
      q('Quel fruit est proposé ?', 'Une pomme', 'Une orange', 'Une poire'),
      q('Que marque-t-on sur la fiche ?', 'Un mot par aliment', 'Le prix des aliments', 'Le nom de l’équipe seulement'),
      q('Que doit faire une personne allergique avant de s’inscrire ?', 'Parler à Élodie', 'Apporter son propre pain', 'Téléphoner à la cantine après l’atelier'),
    ]),
    a1('reveil', 'Le réveil d’Amine',
      'Le réveil d’Amine sonne à 7 h. Dans la salle de bains, il se lave le visage avec de l’eau. Sa sœur utilise le peigne bleu, alors Amine prend le peigne vert pour se coiffer. Après le petit-déjeuner, il se brosse les dents. Sa brosse est dans le verre près du lavabo. Il prend sa veste à 7 h 40. Son père l’attend devant l’immeuble pour aller à l’école à pied.', [
      q('À quelle heure Amine se réveille-t-il ?', 'À 7 h', 'À 7 h 40', 'À 8 h'),
      part('Quelle partie Amine lave-t-il avec de l’eau ?', 'visage', 'dos', 'ventre'),
      q('Quel peigne prend sa sœur ?', 'Le bleu', 'Le vert', 'Le rouge'),
      q('Quand Amine se brosse-t-il les dents ?', 'Après le petit-déjeuner', 'Avant de se lever', 'Après l’école'),
      q('Où se trouve sa brosse ?', 'Dans le verre', 'Dans la veste', 'Sur le peigne'),
      q('Que prend Amine à 7 h 40 ?', 'Sa veste', 'Ses gants', 'Son petit-déjeuner'),
      q('Qui l’attend devant l’immeuble ?', 'Son père', 'Sa sœur', 'Son professeur'),
      q('Comment vont-ils à l’école ?', 'À pied', 'En bus', 'En voiture'),
    ]),
    a1('objets-trouves', 'Avis du club · Objets trouvés',
      'Après le cours de dessin de mardi, une paire de lunettes a été trouvée sous une chaise. Les lunettes ont une monture ronde et noire. Elles sont dans un étui jaune. Samira garde l’étui au bureau du club jusqu’à vendredi. Le bureau est ouvert de 16 h à 18 h. Si tu viens, donne ton prénom et dis sur quelle table tu as dessiné. Apporte ta carte du club.', [
      q('Quel objet a été trouvé ?', 'Des lunettes', 'Un appareil photo', 'Un téléphone'),
      q('Après quel cours l’objet a-t-il été trouvé ?', 'Le cours de dessin', 'Le cours de danse', 'Le cours de natation'),
      q('Où était l’objet ?', 'Sous une chaise', 'Sur la fenêtre', 'Dans une armoire'),
      q('Comment est la monture ?', 'Ronde et noire', 'Carrée et bleue', 'Ronde et jaune'),
      q('De quelle couleur est l’étui ?', 'Jaune', 'Noir', 'Vert'),
      q('Jusqu’à quel jour Samira garde-t-elle l’étui ?', 'Vendredi', 'Mardi', 'Dimanche'),
      q('À quelle heure le bureau ferme-t-il ?', 'À 18 h', 'À 16 h', 'À 19 h'),
      q('Quel document faut-il apporter ?', 'La carte du club', 'La carte de bibliothèque', 'La carte du bus'),
    ]),
    a1('carte-exposition', 'Une carte de l’exposition',
      'Le cœur bat et fait circuler le sang. Au stand de sciences, mettez deux doigts sur le côté du poignet pour sentir les battements. Comptez-les pendant dix secondes. Zoé le fait d’abord assise. Puis elle monte les escaliers et recommence. Elle sent plus de battements qu’avant. Sur sa fiche, elle écrit ses deux résultats. Elle pose la fiche à côté du modèle du cœur.', [
      part('Quel organe fait circuler le sang ?', 'coeur', 'cerveau', 'estomac'),
      q('Où pose-t-on les doigts ?', 'Sur le côté du poignet', 'Sur le nez', 'Sur le genou'),
      q('Combien de doigts pose-t-on ?', 'Deux', 'Un', 'Cinq'),
      q('Combien de temps compte-t-on les battements ?', 'Dix secondes', 'Trente secondes', 'Une minute'),
      q('Dans quelle position est Zoé au premier essai ?', 'Assise', 'Allongée', 'À genoux'),
      q('Que fait-elle avant le deuxième essai ?', 'Elle monte les escaliers.', 'Elle boit de l’eau.', 'Elle change de place avec une amie.'),
      q('Quel changement sent-elle au deuxième essai ?', 'Plus de battements', 'Moins de battements', 'Le même nombre de battements'),
      q('Qu’est-ce que Zoé écrit sur sa fiche ?', 'Les deux résultats', 'Le nom du stand', 'La date de l’exposition'),
    ]),
  ],
  A2: [
    a2('radio-audition', 'Un rendez-vous à écouter',
      'Ici Radio du Rhône. Samedi, le centre culturel ouvre une exposition sur l’audition. À 10 h, une animatrice explique comment les oreilles reçoivent les sons. Ensuite, un jeu propose de reconnaître trois bruits d’objets sans les voir. L’entrée est gratuite, mais le jeu se fait sur réservation par téléphone. Les visiteurs qui préfèrent un endroit calme auront accès à une pièce à côté de l’accueil. Cette pièce restera ouverte pendant toute l’exposition.', [
      q('Quel média diffuse le message ?', 'Une radio', 'Un journal papier', 'Un SMS'),
      q('Quel est le sujet de l’exposition ?', 'L’audition', 'La digestion', 'Le sommeil'),
      part('Quelle partie du corps est au centre de l’explication ?', 'oreilles', 'yeux', 'bouche'),
      q('Que font les participants pendant le jeu ?', 'Ils reconnaissent des bruits.', 'Ils lisent trois affiches.', 'Ils dessinent trois objets.'),
      q('Pourquoi faut-il téléphoner ?', 'Pour réserver une place au jeu', 'Pour payer l’entrée', 'Pour demander un casque'),
      q('Que coûte l’entrée de l’exposition ?', 'Elle est gratuite.', 'Dix francs.', 'Le prix dépend de l’heure.'),
      q('Où les visiteurs peuvent-ils faire une pause au calme ?', 'À côté de l’accueil', 'Derrière le centre culturel', 'Dans la salle du jeu'),
      q('Quand la pièce calme est-elle ouverte ?', 'Pendant toute l’exposition', 'Seulement avant 10 h', 'Seulement après le jeu'),
    ]),
    a2('atelier-bac', 'Le rapport de l’atelier',
      'Mardi à 9 h 10, une apprentie a reculé pour laisser passer un chariot. Un bac vide, posé derrière elle, a touché sa cheville droite lorsqu’elle l’a déplacé du pied. Elle a signalé une douleur à sa responsable, puis a quitté le poste avec elle. Le passage est resté fermé pendant que l’équipe rangeait les bacs. Dans le rapport, la responsable demande désormais de garder les bacs vides sur l’étagère basse, même pendant une courte pause.', [
      q('Pourquoi l’apprentie a-t-elle reculé ?', 'Pour laisser passer un chariot', 'Pour ouvrir l’armoire', 'Pour fermer la porte de l’atelier'),
      q('Qu’est-ce qui a touché l’apprentie ?', 'Un bac vide', 'Le chariot', 'Une caisse pleine'),
      q('Où l’objet se trouvait-il au départ ?', 'Derrière l’apprentie', 'Sur l’étagère haute', 'Sur le chariot'),
      q('Quelle a été la partie touchée ?', 'La cheville droite', 'La cheville gauche', 'Le poignet droit'),
      q('À qui l’apprentie a-t-elle signalé sa douleur ?', 'À sa responsable', 'À un client', 'Au conducteur du bus'),
      q('Pourquoi le passage est-il resté fermé ?', 'L’équipe rangeait les bacs.', 'Le chariot était en panne.', 'La lumière ne fonctionnait plus.'),
      q('Où faudra-t-il mettre les bacs vides ?', 'Sur l’étagère basse', 'À l’entrée de l’atelier', 'Sous le chariot'),
      q('Quand la nouvelle règle s’applique-t-elle ?', 'Même pendant une courte pause', 'Seulement le soir', 'Uniquement le mardi matin'),
    ]),
    a2('sac-ecole', 'Deux façons de porter un sac',
      'Sur le panneau de l’école, deux photos montrent le même sac. Sur la première, Éva porte le sac sur une seule épaule pour aller jusqu’au banc. Sur la seconde, elle part à pied vers l’arrêt du bus. Elle met les deux bretelles, ajuste leur longueur et place les livres près de son dos. Son frère remarque que les deux bretelles partagent le poids entre les deux épaules. Sous les photos, la classe propose de comparer les deux positions avec un sac vide.', [
      q('Que compare le panneau ?', 'Deux façons de porter le même sac', 'Deux modèles de chaussures', 'Deux chemins vers l’école'),
      part('Où Éva porte-t-elle le sac sur la première photo ?', 'epaule', 'main', 'ventre'),
      q('Où va Éva sur la seconde photo ?', 'Vers l’arrêt du bus', 'Vers le banc', 'Vers la bibliothèque'),
      q('Que règle Éva avant de partir ?', 'La longueur des bretelles', 'La fermeture de la veste', 'La hauteur du banc'),
      part('Contre quelle partie Éva place-t-elle les livres ?', 'dos', 'pied', 'bras'),
      q('Quel changement le frère d’Éva remarque-t-il ?', 'Le poids se partage entre les épaules.', 'Le sac devient plus léger parce qu’il est vide.', 'Les livres passent devant Éva.'),
      q('Avec quoi la classe conseille-t-elle de faire l’essai ?', 'Un sac vide', 'Deux valises pleines', 'Un sac rempli de livres'),
      q('Que doit-on comparer pendant l’essai ?', 'Les deux positions du sac', 'Le poids des deux livres', 'La durée des deux trajets'),
    ]),
    a2('carte-randonnee', 'Une carte postale de la montagne',
      'Chère Salma,\nHier, j’ai marché jusqu’au lac avec ma tante. En haut, le vent soufflait fort. Ma tante m’a prêté son écharpe pour protéger mon cou. Près de l’eau, j’ai vu des traces d’animaux et je me suis mis à genoux pour prendre une photo. J’ai laissé l’appareil dans sa housse pendant la descente parce qu’il pleuvait. La prochaine fois, je voudrais revenir en juin avec toi. Je t’enverrai la photo quand je serai de retour.\nÀ bientôt, Younès', [
      q('À qui la carte est-elle adressée ?', 'À Salma', 'À la tante de Younès', 'À un guide'),
      q('Jusqu’où Younès a-t-il marché ?', 'Jusqu’au lac', 'Jusqu’à la gare', 'Jusqu’au refuge'),
      q('Qui lui a prêté une écharpe ?', 'Sa tante', 'Salma', 'Un autre randonneur'),
      part('Que protège l’écharpe ?', 'cou', 'dos', 'ventre'),
      q('Qu’a-t-il photographié ?', 'Des traces d’animaux', 'Le panneau de départ', 'Le refuge'),
      part('Sur quelle partie s’appuie-t-il pour prendre la photo ?', 'genou', 'coude', 'dos'),
      q('Pourquoi range-t-il l’appareil pendant la descente ?', 'Il pleuvait.', 'La batterie était vide.', 'Sa tante voulait l’utiliser.'),
      q('Quel projet propose Younès ?', 'Revenir en juin avec Salma', 'Revenir seul demain', 'Descendre jusqu’à la gare'),
    ]),
    a2('course-guidee', 'Une course guidée à deux',
      'Dans le journal du quartier, Lina explique comment elle s’entraîne avec Maël, un coureur qui voit peu. Ils tiennent chacun une extrémité d’un petit lien souple. Lina court à côté de Maël, du côté qu’il a choisi. Elle annonce un virage ou un changement de sol avant de l’atteindre. Quand le parcours est droit et libre, elle garde le silence pour que Maël entende les autres coureurs. Après chaque tour, ils se disent ce qui a été utile.', [
      q('Où peut-on lire cette histoire ?', 'Dans le journal du quartier', 'Sur un ticket de bus', 'Sur une fiche médicale'),
      q('Pourquoi Maël court-il avec un guide ?', 'Il voit peu.', 'Il a perdu ses chaussures.', 'Il ne connaît aucune autre personne au club.'),
      q('Que tiennent Lina et Maël ?', 'Les deux extrémités d’un lien', 'Le même appareil photo', 'Deux bouteilles reliées'),
      q('Qui choisit le côté où court Lina ?', 'Maël', 'Le journaliste', 'Les autres coureurs'),
      q('Quand Lina annonce-t-elle un virage ?', 'Avant de l’atteindre', 'Après le virage', 'À la fin du tour'),
      q('Pourquoi Lina se tait-elle quand le chemin est libre ?', 'Pour que Maël entende les autres coureurs', 'Pour qu’il regarde le sol', 'Pour qu’il change de côté'),
      q('Que font-ils après chaque tour ?', 'Ils échangent sur leur façon de courir.', 'Ils raccourcissent le lien.', 'Ils changent obligatoirement de guide.'),
      q('Quel est le sujet principal de l’article ?', 'La coopération entre une guide et un coureur', 'Le classement final de la course', 'La vente de matériel de sport'),
    ]),
    a2('rappel-kine', 'Un rendez-vous déplacé',
      'Message du cabinet de physiothérapie, lundi à 8 h 20. Bonjour Monsieur Yilmaz. Votre rendez-vous de mercredi à 13 h pour le suivi de votre épaule est déplacé à jeudi, à 15 h 30. Vous gardez le même professionnel et la même salle. Apportez le carnet où vous notez les mouvements qui vous gênent. Si la nouvelle heure est impossible pour vous, rappelez l’accueil avant mardi midi. Après ce délai, utilisez le formulaire en ligne pour demander un autre rendez-vous.', [
      q('Quel cabinet envoie le message ?', 'Un cabinet de physiothérapie', 'Un cabinet dentaire', 'Un cabinet d’ophtalmologie'),
      part('Quelle partie du corps fait l’objet du suivi ?', 'epaule', 'genou', 'coude'),
      q('Quel rendez-vous est annulé ?', 'Mercredi à 13 h', 'Jeudi à 13 h', 'Lundi à 8 h 20'),
      q('Quel créneau est proposé ?', 'Jeudi à 15 h 30', 'Mercredi à 15 h 30', 'Jeudi à 13 h'),
      q('Qu’est-ce qui reste identique ?', 'Le professionnel et la salle', 'Le jour et l’heure', 'Le jour seulement'),
      q('À quoi sert le carnet ?', 'À noter les mouvements gênants', 'À noter les noms du personnel', 'À réserver une autre salle'),
      q('Jusqu’à quand peut-on rappeler l’accueil ?', 'Jusqu’à mardi midi', 'Jusqu’à mercredi soir', 'Jusqu’à jeudi midi'),
      q('Quel moyen utilise-t-on après ce délai ?', 'Le formulaire en ligne', 'Un SMS au professionnel', 'Une note dans le carnet'),
    ]),
    a2('trajet-air', 'Le trajet de l’air',
      'Une élève a écrit : « Est-ce que l’air va dans le ventre quand je respire ? » Le musée des sciences répond. L’air entre par le nez ou la bouche. Il passe par la trachée, puis par les bronches, et arrive dans les poumons. Le ventre peut bouger quand on inspire : le diaphragme, un muscle sous les poumons, aide la poitrine à s’agrandir. Au musée, un modèle avec des ballons montre ce mouvement. La démonstration dure cinq minutes.', [
      q('Qui répond à la question de l’élève ?', 'Le musée des sciences', 'Sa famille', 'Le club de sport'),
      q('Par où entre l’air ?', 'Par le nez ou la bouche', 'Par les oreilles', 'Directement par le ventre'),
      q('Par quoi l’air passe-t-il juste après la trachée dans le texte ?', 'Les bronches', 'L’estomac', 'Le diaphragme'),
      part('Où l’air arrive-t-il ?', 'poumons', 'estomac', 'reins'),
      q('Qu’est-ce que le diaphragme ?', 'Un muscle', 'Un os', 'Une dent'),
      q('Où se trouve le diaphragme ?', 'Sous les poumons', 'Au-dessus des poumons', 'Dans les bronches'),
      q('Qu’est-ce qui sert à la démonstration ?', 'Des ballons', 'Des lunettes', 'Des fiches de consultation'),
      q('Combien de temps dure la démonstration ?', 'Cinq minutes', 'Dix minutes', 'Une demi-heure'),
    ]),
    a2('notice-gants', 'Essayage de gants à l’atelier',
      'Avant le cours de travail du bois, le magasin de l’école prête des gants pour porter les planches. La notice demande d’essayer les deux gants. Les doigts doivent pouvoir se plier et le pouce doit bouger librement. Si un gant serre au poignet ou glisse quand on ouvre la main, montrez-le au magasinier pour changer de taille. Après l’exercice, déposez la paire dans le bac « Retour ». Mettez les gants abîmés à part et signalez le problème.', [
      q('À quoi servent les gants dans cette activité ?', 'À porter des planches', 'À écrire sur les planches', 'À nettoyer des vitres'),
      q('Qui prête les gants ?', 'Le magasin de l’école', 'Chaque élève à son voisin', 'Le centre de santé'),
      q('Combien de gants faut-il essayer ?', 'Les deux', 'Celui de la main droite seulement', 'Celui de la main gauche seulement'),
      part('Qu’est-ce qui doit pouvoir se plier ?', 'doigt', 'genou', 'cou'),
      q('Quel autre mouvement faut-il vérifier ?', 'Le pouce doit pouvoir bouger.', 'Le genou doit toucher la table.', 'Le bras doit rester immobile.'),
      q('Que faire si le gant serre ou glisse ?', 'Demander une autre taille au magasinier', 'Couper le gant', 'Le jeter sans prévenir'),
      q('Où rend-on une paire en bon état ?', 'Dans le bac « Retour »', 'Dans son sac', 'Sur la table du voisin'),
      q('Comment rendre les gants abîmés ?', 'Les mettre à part et signaler le problème', 'Les remettre avec les gants propres', 'Les garder pour le lendemain'),
    ]),
    a2('journal-ecran', 'Le journal d’une pause écran',
      'Jeudi, j’ai passé la matinée à faire un montage vidéo. Vers 10 h, mes yeux étaient fatigués. J’ai arrêté la vidéo et je suis allé jusqu’à la fenêtre. J’ai regardé les arbres au loin, puis j’ai bougé doucement les épaules. À mon retour, j’ai éloigné un peu l’écran et j’ai augmenté la taille des lettres. Je noterai vendredi si ces changements me permettent de lire plus facilement. Je veux garder la même place pour comparer les deux jours.', [
      q('À quoi la personne a-t-elle passé la matinée ?', 'À faire un montage vidéo', 'À dessiner sur du papier', 'À faire une visite extérieure'),
      q('À quel moment remarque-t-elle une gêne ?', 'Vers 10 h', 'À midi exactement', 'Le soir'),
      part('Quelle partie du corps est fatiguée ?', 'yeux', 'oreilles', 'bouche'),
      q('Que regarde-t-elle pendant sa pause ?', 'Les arbres au loin', 'La vidéo sur son téléphone', 'Les lettres de près'),
      part('Qu’est-ce qu’elle fait bouger ?', 'epaule', 'genou', 'doigt'),
      q('Comment change-t-elle la position de l’écran ?', 'Elle l’éloigne un peu.', 'Elle le rapproche.', 'Elle le pose par terre.'),
      q('Que prévoit-elle de noter vendredi ?', 'Si elle lit plus facilement', 'Le nom du logiciel', 'La durée exacte de la vidéo'),
      q('Pourquoi veut-elle garder la même place ?', 'Pour comparer les deux jours', 'Pour être près du téléphone', 'Pour prêter son écran'),
    ]),
    a2('theatre-bruitages', 'Des bruitages pour une scène',
      'Le groupe théâtre prépare une scène sans objets sonores. Pour imiter une porte qui grince, Maïa fait un bruit avec sa bouche. Idris tape doucement dans ses mains pour imiter trois gouttes de pluie. Louna frappe le sol avec le pied pour annoncer l’arrivée d’un personnage. À la répétition, le bruit des pas couvre la voix de Maïa. Le groupe décide de faire entrer le personnage juste après le grincement. Chaque élève note le nouvel ordre sur son texte.', [
      q('Quelle contrainte a le groupe ?', 'Créer des bruits sans objets sonores', 'Jouer sans bouger', 'Présenter une scène sans aucun son'),
      part('Avec quoi Maïa produit-elle le grincement ?', 'bouche', 'main', 'pied'),
      q('Quel bruit Idris doit-il imiter ?', 'Des gouttes de pluie', 'Un orage', 'Une sonnette'),
      part('Avec quoi Louna annonce-t-elle l’arrivée du personnage ?', 'pied', 'doigt', 'coude'),
      q('Quel problème apparaît pendant la répétition ?', 'On entend mal Maïa à cause des pas.', 'Idris oublie le texte.', 'La porte reste ouverte.'),
      q('Quel bruit vient désormais en premier ?', 'Le grincement', 'Les pas', 'La voix du personnage qui arrive'),
      q('Quand entre le personnage ?', 'Juste après le grincement', 'Avant le grincement', 'Au prochain cours'),
      q('Qu’est-ce que le groupe note sur le texte ?', 'Le nouvel ordre des sons', 'Les noms des spectateurs', 'Le prix des billets'),
    ]),
    a2('photographier-statue', 'Le carnet du photographe',
      'Pour le catalogue du musée, Alex photographie une statue qui tient un livre. Il prend une photo de face pour montrer le visage. Il passe ensuite sur le côté gauche pour que l’on voie le bras qui soutient le livre. La dernière image montre le détail des doigts posés sur la couverture. Dans la première version, le cadrage coupe le haut de la tête. Alex recule et refait cette première photo. La conservatrice choisit la nouvelle version parce qu’on voit la tête entière.', [
      q('À quoi doivent servir les photos ?', 'Au catalogue du musée', 'À un rapport de sport', 'À un formulaire de santé'),
      q('Que tient la statue ?', 'Un livre', 'Une tablette', 'Une bouteille'),
      part('Que veut montrer Alex sur la photo de face ?', 'visage', 'dos', 'pied'),
      q('Pourquoi passe-t-il sur le côté gauche ?', 'Pour montrer le bras qui soutient le livre', 'Pour cacher le livre', 'Pour prendre la lumière derrière la statue'),
      part('Quel détail montre la dernière image ?', 'doigt', 'oreilles', 'genou'),
      q('Quel défaut Alex voit-il sur la première photo ?', 'Le haut de la tête est coupé.', 'Le livre est fermé.', 'L’image est trop sombre.'),
      q('Que fait-il avant de reprendre la photo ?', 'Il recule.', 'Il se rapproche.', 'Il déplace la statue.'),
      q('Pourquoi la conservatrice choisit-elle la nouvelle version ?', 'On voit toute la tête.', 'On voit seulement les doigts.', 'Il n’y a plus de livre.'),
    ]),
    a2('station-meteo', 'Le carnet de la station météo',
      'À 8 h, le groupe relève la température sur le toit de l’école. Le thermomètre indique deux degrés. Le vent souffle. Ilhan porte un bonnet qui couvre ses oreilles et des gants pour protéger ses mains. Il retire un gant quelques secondes pour écrire les chiffres dans son carnet, puis il le remet. À midi, la classe compare les mesures du toit et de la cour. Au même moment, il fait quatre degrés dans la cour, contre trois sur le toit.', [
      q('Où est le groupe à 8 h ?', 'Sur le toit de l’école', 'Dans la cour', 'Dans le vestiaire'),
      q('Quelle température mesure-t-il à 8 h ?', 'Deux degrés', 'Trois degrés', 'Quatre degrés'),
      part('Que couvre le bonnet d’Ilhan ?', 'oreilles', 'yeux', 'bouche'),
      part('Que protègent ses gants ?', 'main', 'pied', 'coude'),
      q('Pourquoi enlève-t-il un gant ?', 'Pour écrire dans son carnet', 'Pour ouvrir la fenêtre', 'Pour prêter le gant'),
      q('Que fait-il juste après avoir noté les chiffres ?', 'Il remet son gant.', 'Il descend dans la cour.', 'Il enlève son bonnet.'),
      q('Où fait-il plus chaud à midi ?', 'Dans la cour', 'Sur le toit', 'La température est identique.'),
      q('Qu’est-ce que la classe compare à midi ?', 'Des mesures faites au même moment', 'La température du toit sur deux semaines', 'Les vêtements des élèves'),
    ]),
  ],
}

export function drawBodyGame(level: BodyGameLevel, rng: Rng, id?: string): TcfCeAnnonce {
  return [...bodyGameBank.A1, ...bodyGameBank.A2].find((exercise) => exercise.id === id) ?? pick(rng, bodyGameBank[level])
}
