import { tasks15 } from './a1/15'
import { tasks16 } from './a1/16'
import { tasks17 } from './a1/17'
import type { thematicUnits } from '../vocabulaire/themes'

type PracticeTopic = 'fle-a1-l06' | 'fle-a1-l07' | 'fle-a1-l15' | 'fle-a1-l16' | 'fle-a1-l17'
export type PracticeUnit = typeof thematicUnits[PracticeTopic][number]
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
  ...tasks17,
  ...tasks16,
  ...tasks15,
  'a1-l06': {
    title: 'Je trouve la bonne entrée',
    instruction: 'Au 8, rue des Alpes, deux portes donnent sur la cour. Lis le panneau. Les numéros sont ceux des appartements.',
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
    instruction: 'Lis chaque échange dans le hall. Pour chaque situation, choisis la réponse A ou B qui respecte le voisin.',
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
    instruction: 'Tu es libre jeudi après 14 h. Il te faut deux heures de suite pour laver et sécher le linge. Une ligne correspond à une heure.',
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
      ['Écris un mot pour réserver les deux machines.', 'Je réserve la machine à laver à 15 h et le sèche-linge à 16 h.'],
    ],
  },
  animaux: {
    title: 'Je lis les panneaux de la résidence',
    instruction: 'Un animal dans un cercle barré ne peut pas entrer. Regarde chaque panneau et le lieu indiqué dessous.',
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
    instruction: 'Observe les trois images affichées dans la salle. Le cercle barré indique une interdiction. Donne une consigne pour chaque moment.',
    signs: [
      { word:'le téléphone portable', place:'Pendant le cours', forbidden:true },
      { word:'le livre', place:'Pour lire' },
      { word:'lever la main', place:'Avant de parler' },
    ],
    questions: [
      ['Quelle règle donner au groupe pour le téléphone ?', 'N’utilisez pas vos téléphones pendant le cours.'],
      ['Dis à ton voisin de préparer la lecture de la page 6.', 'Ouvre ton livre à la page 6.'],
      ['Une camarade veut répondre. Que doit-elle faire ?', 'Elle doit lever la main.'],
      ['Donne la même consigne à toute la classe.', 'Levez la main avant de parler.'],
    ],
  },
  'a1-l07': {
    title: 'Je lis mon emploi du temps',
    instruction: 'Les lettres indiquent les bâtiments. Les chiffres indiquent les salles. Cherche la bonne case pour chaque question.',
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
    instruction: 'Tu entres par le bas du plan. Observe les images. Note le nom des lieux A, B et C, puis indique le chemin à un camarade.',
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
    instruction: 'Tu as un crayon et une gomme dans ta trousse et un classeur dans ton sac. Lis les trois consignes. Compare ce que tu as avec ce qu’il faut.',
    document: [
      ['Étape', 'Consigne', 'Matériel à utiliser'],
      ['1', 'Dessine une carte.', 'Un crayon et une feuille'],
      ['2', 'Écris ton nom.', 'Un stylo noir'],
      ['3', 'Range la carte.', 'Un classeur'],
    ],
    questions: [
      ['Quel objet te manque pour commencer ?', 'Une feuille.'],
      ['Que faut-il emprunter pour écrire ton nom ?', 'Un stylo noir.'],
      ['Quel objet de ta trousse ne figure pas dans les consignes ?', 'La gomme.'],
      ['Demande à un camarade les deux objets qui te manquent.', 'Tu peux me donner une feuille et me prêter un stylo noir ?'],
    ],
  },
  devoirs: {
    title: 'Je vérifie ce qui reste à faire',
    instruction: 'Nous sommes mardi soir. Compare les consignes du professeur et les notes de Jo. Le devoir de français est à rendre en premier.',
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
    instruction: 'Lis le message et complète la demande pour cette personne. Utilise uniquement les informations du message.',
    message: 'Bonjour, je m’appelle Hana Alves. Je suis inscrite au cours de français du soir à Sion. Mon adresse est hana.alves@example.org. Je peux venir retirer ma carte jeudi à 14 h ou vendredi à 10 h.',
    notice: 'Retrait des cartes uniquement le matin, de 9 h à 11 h.',
    questions: [
      ['Nom de famille et prénom', 'Alves, Hana.'],
      ['Cours et moment de la journée', 'Français, le soir.'],
      ['Adresse de courriel', 'hana.alves@example.org'],
      ['Jour et heure de retrait possibles', 'Vendredi à 10 h.'],
    ],
  },
}

export function isTask(unit: string): unit is PracticeUnit {
  return Object.hasOwn(tasks, unit)
}
