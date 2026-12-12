import { completionBank, type Completion } from './bank'

const services = [
  ['Maya', 'fait', 'réparer son vélo', 'la mécanicienne', 'le livreur'],
  ['Lina', 'fait', 'retoucher sa veste', 'la couturière', 'le coiffeur'],
  ['Sami et Léon', 'font', 'installer une prise', 'l’électricienne', 'la vendeuse'],
  ['Je', 'fais', 'changer les pneus', 'le garagiste', 'la boulangère'],
  ['Tu', 'fais', 'copier une clé', 'le serrurier', 'le chauffeur'],
  ['Vous', 'faites', 'traduire une lettre', 'la traductrice', 'le gardien'],
  ['Nous', 'faisons', 'imprimer des affiches', 'l’imprimeur', 'le pâtissier'],
  ['Amir', 'fait', 'livrer le repas', 'la livreuse', 'le facteur'],
  ['Inès', 'fait', 'réparer la fuite', 'la plombière', 'le jardinier'],
  ['Nora et Jade', 'font', 'relier leur dossier', 'l’employé de l’imprimerie', 'le menuisier'],
  ['Je', 'fais', 'nettoyer mon manteau', 'l’employée du pressing', 'le cordonnier'],
  ['Tu', 'fais', 'laver ta voiture', 'l’employé de la station de lavage', 'la pharmacienne'],
  ['Vous', 'faites', 'numériser les photos', 'l’employée du laboratoire photo', 'le boulanger'],
  ['Nous', 'faisons', 'livrer notre armoire', 'le transporteur', 'le maçon'],
  ['Emma', 'fait', 'remplacer la vitre', 'le vitrier', 'la dessinatrice'],
  ['Élias et Zoé', 'font', 'entretenir les plantes', 'la jardinière', 'le chauffeur'],
  ['Je', 'fais', 'changer la batterie du téléphone', 'le réparateur', 'le serveur'],
  ['Tu', 'fais', 'emballer le cadeau', 'la vendeuse', 'le technicien'],
  ['Vous', 'faites', 'contrôler la chaudière', 'la chauffagiste', 'la couturière'],
  ['Nous', 'faisons', 'installer le nouveau logiciel', 'l’informaticien', 'le décorateur'],
  ['Léa', 'fait', 'réparer son bracelet', 'la bijoutière', 'le facteur'],
  ['Les voisins', 'font', 'peindre le portail', 'le peintre', 'le dépanneur'],
  ['Je', 'fais', 'recoller mes semelles', 'la cordonnière', 'la boulangère'],
  ['Tu', 'fais', 'fabriquer une étagère', 'le menuisier', 'le livreur'],
  ['Vous', 'faites', 'accorder le piano', 'l’accordeuse de pianos', 'la cheffe de salle'],
] as const

export const mobileA2ServiceBank = completionBank({
  subtheme: 'faire-infinitif', topic: 'gram-action', slug: 'demander-un-service', level: 'A2',
  book: 'Mobile A2', pages: '76–79 et 98–99', file: 'mobile-a2',
  label: 'Mobile A2 · Faire réparer, faire livrer, faire installer',
  objective: 'Employer faire suivi d’un infinitif et identifier la personne qui fait le travail.',
}, 'Une personne demande un service. Une autre personne fait le travail.\nExemple\nLe cordonnier répare mes chaussures. → Je fais réparer mes chaussures.\n« Fais » est au présent. « Réparer » reste à l’infinitif.',
services.flatMap(([subject, form, task, professional, distractor]): Completion[] => {
  const otherForms: [string, string] = form === 'fait' ? ['fais', 'font'] : ['fait', 'faire']
  const request = `${subject} ${form} ${task}.`
  return [
    [`C’est ${professional} qui fait le travail.\n${subject} ___ ${task}.`, form,
      `Écrivez « ${form} » avec le sujet « ${subject} ». Le verbe suivant reste à l’infinitif.`, otherForms],
    [`${request}\nQui fait le travail ? ___`, professional,
      `La phrase indique qui demande le service. Dans cette situation, le travail est fait par ${professional}.`,
      [distractor, 'La personne qui demande le service']],
  ]
}))
