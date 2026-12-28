import { tasksA2, type A2Unit } from './a2'
import { tasks9 } from './a1/9'
import { tasks11 } from './a1/11'
import { tasks10 } from './a1/10'
import { tasks12 } from './a1/12'
import { bodyTasks } from './a1/corps'
import { tasks13 } from './a1/13'
import { tasks14 } from './a1/14'
import { tasks15 } from './a1/15'
import { tasks16 } from './a1/16'
import { tasks17 } from './a1/17'
import { tasks18 } from './a1/18'
import { tasks19 } from './a1/19'
import { tasks20 } from './a1/20'
import type { thematicUnits } from '../vocabulaire/themes'

type PracticeTopic = 'fle-a1-l06' | 'fle-a1-l07' | 'fle-a1-l08'
  | 'fle-a1-l09'
  | 'fle-a1-l11'
  | 'fle-a1-l10'
  | 'fle-a1-l12'
  | 'fle-a1-l23' | 'fle-a1-l13'
  | 'fle-a1-l14'
  | 'fle-a1-l15' | 'fle-a1-l16' | 'fle-a1-l17' | 'fle-a1-l18' | 'fle-a1-l19' | 'fle-a1-l20'
export type PracticeUnit = A2Unit | typeof thematicUnits[PracticeTopic][number] | 'meteo' | 'saisons' | 'monVisage'
export type Task = {
  title: string
  instruction: string
  document?: string[][]
  message?: string
  notice?: string
  signs?: { word: string, place: string, forbidden?: boolean }[]
  plan?: [string, string, string, string]
  questions: [string, string][]
}

// Chaque document demande de choisir une action à partir d’indices concrets.
// Les cartes sont identifiées par le mot, même si la personne a changé leur ordre.
export const tasks: Record<PracticeUnit, Task> = {
  ...tasksA2,
  ...tasks9,
  ...tasks11,
  ...tasks10,
  ...tasks12,
  ...bodyTasks,
  ...tasks13,
  ...tasks14,
  ...tasks15,
  ...tasks16,
  ...tasks17,
  ...tasks18,
  ...tasks19,
  ...tasks20,
  'a1-l06': {
    title: 'Je trouve la bonne entrée',
    instruction: 'Au 8, rue des Alpes, deux portes donnent sur la cour. Lisez le panneau. Les numéros sont ceux des appartements.',
    document: [
      ['Repère', 'Entrée A', 'Entrée B'],
      ['Appartements', '1 à 8', '9 à 16'],
      ['Boîtes aux lettres', 'À gauche de la porte', 'Sous l’escalier'],
      ['Local à vélos', 'Derrière le garage', 'Derrière le garage'],
      ['Pour monter', 'Escalier', 'Ascenseur ou escalier'],
    ],
    questions: [
      ['Mila arrive à vélo. Où doit-elle le ranger ?', 'Dans le local derrière le garage.'],
      ['Elle habite au numéro 12. Quelle porte doit-elle prendre ?', 'La porte B.'],
      ['Où doit-elle chercher sa boîte aux lettres ?', 'Sous l’escalier de l’entrée B.'],
      ['Mila a deux gros sacs. Comment peut-elle monter sans prendre les marches ?', 'Elle peut prendre l’ascenseur de l’entrée B.'],
    ],
  },
  qualites: {
    title: 'Je choisis une réponse polie',
    instruction: 'Lisez chaque échange dans le hall. Pour chaque situation, choisissez la réponse A ou B qui respecte le voisin.',
    document: [
      ['Situation', 'Réponse A', 'Réponse B'],
      ['Je cherche le garage.', 'Venez, je vous montre.', 'Cherchez vous-même !'],
      ['Pardon, je marche lentement.', 'Dépêchez-vous !', 'Prenez votre temps.'],
      ['Votre musique est trop forte.', 'Désolé, je baisse le son.', 'Et alors ?'],
    ],
    questions: [
      ['Un voisin cherche le garage. Quelle réponse est gentille ?', 'A. Venez, je vous montre.'],
      ['Quelle réponse montre que la personne est patiente ?', 'B. Prenez votre temps.'],
      ['Quelle réponse permet de retrouver le calme ?', 'A. Désolé, je baisse le son.'],
      ['La porte est lourde. Que peux-tu proposer à une voisine ?', 'Par exemple, voulez-vous que je tienne la porte ?'],
    ],
  },
  voisinage: {
    title: 'Je réserve la buanderie',
    instruction: 'Vous êtes libre jeudi après 14 h. Il vous faut deux heures de suite pour laver et sécher le linge. Une ligne correspond à une heure.',
    document: [
      ['Jeudi', 'Machine à laver', 'Sèche-linge'],
      ['14 h – 15 h', 'Occupée', 'Libre'],
      ['15 h – 16 h', 'Libre', 'Occupé'],
      ['16 h – 17 h', 'Libre', 'Libre'],
      ['17 h – 18 h', 'Libre', 'En panne'],
    ],
    questions: [
      ['À quelle heure peux-tu commencer le lavage et sécher le linge juste après ?', 'À 15 h.'],
      ['À quelle heure le linge sera-t-il sec ?', 'À 17 h.'],
      ['Pourquoi ne peux-tu pas commencer le lavage à 16 h ?', 'Le sèche-linge est en panne à 17 h.'],
      ['Écrivez un mot pour réserver les deux machines.', 'Je réserve la machine à laver à 15 h et le sèche-linge à 16 h.'],
    ],
  },
  animaux: {
    title: 'Je lis les panneaux de la résidence',
    instruction: 'Un animal dans un cercle barré ne peut pas entrer. Regardez chaque panneau et le lieu indiqué dessous.',
    signs: [
      { word:'le chien', place:'Jardin', forbidden:true },
      { word:'le chat', place:'Buanderie', forbidden:true },
      { word:'le lapin', place:'Potager', forbidden:true },
    ],
    questions: [
      ['Quel animal est interdit dans le jardin ?', 'Le chien.'],
      ['Un chat entre dans la buanderie. Quelle est la règle ?', 'Les chats sont interdits dans la buanderie.'],
      ['Devant quel lieu voit-on le lapin ?', 'Devant le potager.'],
      ['Une amie veut entrer au jardin avec son chien. Que lui dis-tu ?', 'N’entre pas dans le jardin avec ton chien.'],
    ],
  },
  vieClasse: {
    title: 'Je transforme un panneau en consigne',
    instruction: 'Observez les trois images affichées dans la salle. Le cercle barré indique une interdiction. Donnez une consigne pour chaque moment.',
    signs: [
      { word:'le téléphone portable', place:'Pendant le cours', forbidden:true },
      { word:'le livre', place:'Pour lire' },
      { word:'lever la main', place:'Avant de parler' },
    ],
    questions: [
      ['Quelle règle donner au groupe pour le téléphone ?', 'N’utilisez pas vos téléphones pendant le cours.'],
      ['Dites à votre voisin de préparer la lecture de la page 6.', 'Ouvre ton livre à la page 6.'],
      ['Une camarade veut répondre. Que doit-elle faire ?', 'Elle doit lever la main.'],
      ['Donnez la même consigne à toute la classe.', 'Levez la main avant de parler.'],
    ],
  },
  'a1-l07': {
    title: 'Je lis mon emploi du temps',
    instruction: 'Les lettres indiquent les bâtiments. Les chiffres indiquent les salles. Cherchez la bonne case pour chaque question.',
    document: [
      ['Heure', 'Lundi', 'Mardi', 'Mercredi'],
      ['8 h – 9 h', 'Français · A2', 'Sport · B1', 'Libre'],
      ['9 h – 10 h', 'Calcul · A2', 'Français · A3', 'Dessin · B2'],
      ['10 h – 10 h 30', 'Pause', 'Pause', 'Pause'],
      ['10 h 30 – 12 h', 'Dessin · B2', 'Calcul · A2', 'Français · A3'],
    ],
    questions: [
      ['Quel cours commence mardi à 8 h ?', 'Le sport.'],
      ['Quel jour peux-tu arriver à 9 h pour le premier cours ?', 'Le mercredi.'],
      ['Dans quelle salle as-tu français mercredi après la pause ?', 'En salle A3.'],
      ['Tu vois un ami en salle A2 lundi à 9 h. Quel cours va commencer ?', 'Le calcul.'],
    ],
  },
  campus: {
    title: 'Je complète le plan du campus',
    instruction: 'Vous entrez par le bas du plan. Observez les images. Notez le nom des lieux A, B et C, puis indiquez le chemin à un camarade.',
    plan: ['la cantine', 'la bibliothèque', 'la salle de classe', 'le gymnase'],
    questions: [
      ['Quel est le lieu A ? Que peux-tu y faire à midi ?', 'La cantine. Je peux y manger.'],
      ['Les élèves ont français en B. Quel est ce lieu ?', 'La salle de classe.'],
      ['En C, on fait du sport. Quel est ce lieu ?', 'Le gymnase.'],
      ['À partir de l’entrée, où tourner dans le couloir pour aller en A ?', 'Tourne à gauche. La cantine est au fond du couloir.'],
    ],
  },
  materiel: {
    title: 'Je prépare ma trousse',
    instruction: 'Vous avez un crayon et une gomme dans votre trousse et un classeur dans votre sac. Lisez les trois consignes. Comparez ce que vous avez avec ce qu’il faut.',
    document: [
      ['Étape', 'Consigne', 'Matériel à utiliser'],
      ['1', 'Dessinez une carte.', 'Un crayon et une feuille'],
      ['2', 'Écrivez votre nom.', 'Un stylo noir'],
      ['3', 'Rangez la carte.', 'Un classeur'],
    ],
    questions: [
      ['Quel objet te manque pour commencer ?', 'Une feuille.'],
      ['Que faut-il emprunter pour écrire ton nom ?', 'Un stylo noir.'],
      ['Quel objet de ta trousse ne figure pas dans les consignes ?', 'La gomme.'],
      ['Demandez à un camarade les deux objets qui vous manquent.', 'Tu peux me donner une feuille et me prêter un stylo noir ?'],
    ],
  },
  devoirs: {
    title: 'Je vérifie ce qui reste à faire',
    instruction: 'Nous sommes mardi soir. Comparez les consignes du professeur et les notes de Jo. Le devoir de français est à rendre en premier.',
    document: [
      ['Pour', 'Travail demandé', 'Notes de Jo'],
      ['Mercredi', 'Lire les pages 6 et 7', 'Page 6 lue'],
      ['Jeudi', 'Écrire cinq phrases', 'Trois phrases écrites'],
      ['Vendredi', 'Examen de calcul', 'Réviser avec Luc jeudi à 16 h'],
    ],
    questions: [
      ['Quelle page Jo doit-il encore lire ce soir ?', 'La page 7.'],
      ['Combien de phrases reste-t-il à écrire ?', 'Deux phrases.'],
      ['Quand Jo retrouve-t-il Luc et pourquoi ?', 'Jeudi à 16 h pour préparer l’examen de calcul.'],
      ['Luc est libre plus tard. Propose un autre rendez-vous avant l’examen.', 'Par exemple, on se voit jeudi à 18 h ?'],
    ],
  },
  inscription: {
    title: 'Je complète une demande de carte',
    instruction: 'Lisez le message et complétez la demande pour cette personne. Utilisez uniquement les informations du message.',
    message: 'Bonjour, je m’appelle Hana Alves. Je suis inscrite au cours de français du soir à Sion. Mon adresse est hana.alves@example.org. Je peux venir retirer ma carte jeudi à 14 h ou vendredi à 10 h.',
    notice: 'Retrait des cartes uniquement le matin, de 9 h à 11 h.',
    questions: [
      ['Nom de famille et prénom', 'Alves, Hana.'],
      ['Cours et moment de la journée', 'Français, le soir.'],
      ['Adresse de courriel', 'hana.alves@example.org'],
      ['Jour et heure de retrait possibles', 'Vendredi à 10 h.'],
    ],
  },
  tempsJournee: {
    title: 'Je trouve une heure en commun',
    instruction: 'Linh et Adam veulent étudier ensemble pendant une heure. Ils restent à l’école. Comparez leurs journées.',
    document: [
      ['Heure', 'Linh', 'Adam'],
      ['9 h à 10 h', 'Cours', 'Libre'],
      ['12 h à 13 h', 'Repas en famille', 'Cours'],
      ['14 h à 15 h', 'Libre', 'Libre'],
      ['16 h à 17 h', 'Libre', 'Travail'],
    ],
    questions: [
      ['Qui est libre le matin à 9 h ?', 'Adam.'],
      ['Pourquoi midi ne convient-il pas ?', 'Linh mange en famille et Adam a cours.'],
      ['À quel moment de la journée sont-ils libres ensemble ?', 'L’après-midi, de 14 h à 15 h.'],
      ['Écrivez un message pour proposer le rendez-vous.', 'On se voit à l’école de 14 h à 15 h ?'],
    ],
  },
  rituels: {
    title: 'Je remets les gestes dans l’ordre',
    instruction: 'Lisez les notes de Jo. Les lignes sont mélangées. Commencez par le premier geste du matin.',
    document: [
      ['Lettre', 'Heure', 'Activité'],
      ['A', '21 h 30', 'Je me couche.'],
      ['B', '7 h 15', 'Je me brosse les dents.'],
      ['C', '6 h 45', 'Je me lève.'],
      ['D', '21 h', 'Je mets mon pyjama.'],
      ['E', '7 h', 'Je prends mon petit déjeuner.'],
    ],
    questions: [
      ['Écrivez les cinq lettres dans l’ordre de la journée.', 'C → E → B → D → A.'],
      ['Que fait Jo juste après le petit déjeuner ?', 'Jo se brosse les dents.'],
      ['Quels gestes fait Jo le soir ?', 'Jo met son pyjama et se couche.'],
      ['Demain, Jo doit partir à 7 h. Quel conseil peux-tu donner ?', 'Tu peux te lever plus tôt, par exemple à 6 h 15.'],
    ],
  },
  'a1-l08': {
    title: 'Je vérifie mon sac de sport',
    instruction: 'Lisez la liste de Lina. Comparez ce qu’elle doit faire et les objets déjà dans son sac.',
    message: 'Après le sport, je me douche, je me sèche et je me coiffe. Puis je mets une chemise propre. Dans mon sac, il y a déjà du gel douche et une chemise.',
    notice: 'Le vestiaire a des douches et des miroirs. Il ne prête aucun objet.',
    questions: [
      ['Quels objets sont déjà dans le sac ?', 'Le gel douche et la chemise.'],
      ['Que manque-t-il pour se sécher ?', 'Une serviette.'],
      ['Que faut-il ajouter pour se coiffer ?', 'Un peigne ou une brosse à cheveux.'],
      ['Tu es Lina. Dis ce que tu fais après la douche avec « je » et « me ».', 'Je me sèche et je me coiffe.'],
    ],
  },
  troisRepas: {
    title: 'Je lis deux menus',
    instruction: 'Un restaurant à Sion et un autre à Lyon proposent le même menu. Observez les heures et les noms des repas.',
    document: [
      ['Heure', 'À Sion', 'À Lyon', 'Menu'],
      ['7 h', 'Déjeuner', 'Petit déjeuner', 'Tartines et lait'],
      ['12 h', 'Dîner', 'Déjeuner', 'Poisson et riz'],
      ['19 h', 'Souper', 'Dîner', 'Soupe et pain'],
    ],
    questions: [
      ['Dans ces deux menus, à quelle heure sert-on le poisson ?', 'À midi.'],
      ['À Sion, comment s’appelle le repas avec la soupe ?', 'Le souper.'],
      ['Le dîner a-t-il lieu à la même heure dans ces deux restaurants ?', 'Non. À 12 h à Sion et à 19 h à Lyon.'],
      ['Un ami propose un dîner sans préciser l’heure. Quelle question poses-tu ?', 'Tu veux dire à midi ou le soir ?'],
    ],
  },
  quotidien: {
    title: 'Nous partageons les tâches',
    instruction: 'Les invités arrivent à 19 h. Les trois tâches doivent être terminées avant leur arrivée. Utilisez les disponibilités indiquées.',
    message: 'Marta rentre à 17 h et repart à 18 h. Otis rentre à 18 h. Il prépare le repas. Le linge est prêt à plier à 17 h. Le sol est sec à 17 h 30.',
    notice: 'Plier le linge, passer l’aspirateur et cuisiner, dans cet ordre.',
    questions: [
      ['Qui peut plier le linge à 17 h ?', 'Marta.'],
      ['Qui peut passer l’aspirateur à 17 h 30 ?', 'Marta.'],
      ['À quelle heure Otis peut-il commencer à cuisiner ?', 'À 18 h.'],
      ['Tu es Marta. Récapitule tes deux tâches dans l’ordre.', 'D’abord, je plie le linge. Ensuite, je passe l’aspirateur.'],
    ],
  },
}

export function isTask(unit: string): unit is PracticeUnit {
  return Object.hasOwn(tasks, unit)
}
