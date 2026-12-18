import type { FicheQuestion } from '@/francais/fiches-communication'
import type { GrammarCoStatement } from '@/grammaire/exercises/co-true-false'

type ListeningGuide = {
  title: string
  questions: FicheQuestion[]
  statements: Omit<GrammarCoStatement, 'id'>[]
}

// L’enregistrement et sa transcription restent ceux du support B1.
// Les questions A2 portent sur des informations concrètes, dans l’ordre d’écoute.
export const listeningGuides: Record<string, ListeningGuide> = {
  'examens-1': {
    title: 'L’examen de portugais',
    questions: [
      { prompt: 'À quelle heure a lieu l’examen ?', answer: 'À 10 h', options: ['À 8 h', 'À 10 h', 'À 12 h'] },
      { prompt: 'Dans quelle salle a lieu l’examen ?', answer: 'La salle 112', options: ['La salle 12', 'La salle 102', 'La salle 112'] },
      { prompt: 'Où Thomas propose-t-il de réviser ?', answer: 'Au café', options: ['Au café', 'À la bibliothèque', 'Chez lui'] },
    ],
    statements: [
      { text: 'L’examen commence à 8 h.', correct: false, evidence: 'L’examen est à 10 h. Le rendez-vous pour réviser est à 8 h.' },
      { text: 'La salle est au deuxième étage.', correct: true, evidence: 'Thomas dit « la salle numéro 112, au deuxième étage ».' },
      { text: 'Thomas demande un SMS.', correct: true, evidence: 'Thomas dit « Envoie-moi un SMS pour confirmer ».' },
    ],
  },
  'respect-1': {
    title: 'Qui parle au conseil de classe ?',
    questions: [
      { prompt: 'Qui parle en premier ?', answer: 'Le professeur principal', options: ['Le professeur principal', 'Les élèves', 'Les parents'] },
      { prompt: 'Que font les délégués des élèves ?', answer: 'Ils donnent leur avis', options: ['Ils donnent leur avis', 'Ils distribuent les notes', 'Ils quittent la salle'] },
      { prompt: 'Quel document regarde-t-on à la fin ?', answer: 'Le bulletin', options: ['Le règlement', 'Le bulletin', 'Le calendrier'] },
    ],
    statements: [
      { text: 'Les parents parlent en premier.', correct: false, evidence: 'Le professeur principal parle en premier.' },
      { text: 'Les délégués des élèves posent des questions.', correct: true, evidence: 'Ils donnent leur avis et posent des questions.' },
      { text: 'Les élèves reçoivent le bulletin avant le conseil.', correct: false, evidence: 'Chaque élève reçoit son bulletin après le conseil.' },
    ],
  },
  'sortie-1': {
    title: 'Le départ au ski',
    questions: [
      { prompt: 'À quelle heure le bus part-il ?', answer: 'À 7 h', options: ['À 7 h', 'À 10 h', 'À 16 h'] },
      { prompt: 'Où le bus attend-il les élèves ?', answer: 'Sur le parking de l’école', options: ['Devant la gare', 'Sur le parking de l’école', 'Devant la piscine'] },
      { prompt: 'Que faut-il prévoir pour le repas ?', answer: 'Un pique-nique', options: ['Un pique-nique', 'Un ticket de cantine', 'De l’argent pour le restaurant'] },
    ],
    statements: [
      { text: 'Le départ est prévu mercredi.', correct: true, evidence: 'Le message annonce la sortie de ski de mercredi.' },
      { text: 'Le repas est fourni sur place.', correct: false, evidence: 'Les élèves doivent apporter leur repas.' },
      { text: 'Les parents viennent à 16 h.', correct: false, evidence: 'Le ski se termine à 16 h. Les parents viennent à 19 h.' },
    ],
  },
  'tcf-ss-b1-s5-co-2': {
    title: 'Deux façons de vivre',
    questions: [
      { prompt: 'Qui vit sur une île ?', answer: 'Eddy', options: ['Eddy', 'Béa', 'Les deux jeunes'] },
      { prompt: 'Où habite Béa ?', answer: 'À Lille', options: ['À Lille', 'À Paris', 'Sur une île'] },
      { prompt: 'Comment Eddy trouve-t-il la vie sur son île ?', answer: 'Calme', options: ['Calme', 'Bruyante', 'Stressante'] },
    ],
    statements: [
      { text: 'Eddy a 13 ans.', correct: true, evidence: 'L’animateur présente Eddy, 13 ans.' },
      { text: 'Béa habite une petite île.', correct: false, evidence: 'Béa vit dans une grande ville, à Lille.' },
      { text: 'Eddy trouve la vie sur son île calme.', correct: true, evidence: 'Eddy dit « calme et sérénité ».' },
    ],
  },
}
