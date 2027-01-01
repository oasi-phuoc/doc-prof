import type { Situation } from '../model'

// Trois destinataires ou supports par leçon. Le critère dépend de la notion,
// pas d'une correspondance mot à mot avec la réponse modèle.
const supports: Record<string, string[]> = {
  'b1-l01': ['Message à un proche', 'Légende pour un album', 'Témoignage pour la classe'],
  'b1-l02': ['Journal de stage', 'Entretien avec la formatrice', 'Message à la classe'],
  'b1-l03': ['Message de voyage', 'Appel au groupe', 'Note pour le trajet'],
  'b1-l04': ['Guide de visite', 'Légende de photo', 'Présentation à la classe'],
  'b1-l05': ['Au comptoir', 'Au téléphone', 'Message au magasin'],
  'b1-l06': ['À la pause', 'Entretien professionnel', 'Compte rendu de travail'],
  'b1-l07': ['Discussion entre voisins', 'Avis sur le logement', 'Message à la régie'],
  'b1-l08': ['Réunion de projet', 'Courriel au comité', 'Consigne pour le groupe'],
  'b1-l09': ['Appel à un proche', 'Note pour le cabinet', 'Message à un collègue'],
  'b1-l10': ['Discussion entre amis', 'Carnet de santé', 'Atelier de bien-être'],
  'b1-l11': ['À la cantine', 'Message au groupe', 'Discussion en cuisine'],
  'b1-l12': ['Notice technique', 'Visite de l’atelier', 'Article sur une invention'],
  'b1-l13': ['Journal local', 'Message aux lecteurs', 'Bulletin radio'],
  'b1-l14': ['Réunion de quartier', 'Message aux bénévoles', 'Courrier des lecteurs'],
  'b1-l15': ['Avis à la commune', 'Conversation avec un voisin', 'Message aux voyageurs'],
}
// Une question de justification pour la transformation. Elle doit permettre
// d’expliquer la décision de l’élève sans dévoiler la forme attendue.
const questions: Record<string,string> = {
  'b1-l01-1':'Quel temps marque l’action la plus ancienne ?',
  'b1-l01-2':'Où se trouve le complément direct ? Quel effet a sa place sur l’accord ?',
  'b1-l02-1':'Quelle préposition demande le premier verbe ?',
  'b1-l02-2':'Le verbe a-t-il un complément direct ? Quel auxiliaire convient ?',
  'b1-l03-1':'Quelle étape est déjà terminée ? Comment le verbe l’indique-t-il ?',
  'b1-l03-2':'Quels temps expriment l’hypothèse et son résultat ?',
  'b1-l04-1':'Quel groupe de mots le pronom remplace-t-il ?',
  'b1-l04-2':'Quel nom le pronom reprend-il ? Quels sont son genre et son nombre ?',
  'b1-l05-1':'Quel effet produit le conditionnel dans cette situation ?',
  'b1-l05-2':'Que reprend chaque pronom ? Dans quel ordre les placez-vous ?',
  'b1-l06-1':'Qui fait chaque action ? Quel effet cela a-t-il sur le second verbe ?',
  'b1-l07-1':'Quelle relation unit les deux faits ? Quel élément suit le mot de liaison ?',
  'b1-l08-1':'Quelle expression détermine le mode du second verbe ?',
  'b1-l09-1':'Quel type de parole rapportez-vous ? Quel mot sert à l’introduire ?',
  'b1-l10-1':'Qui fait les deux actions ? Comment formez-vous le gérondif ?',
  'b1-l10-2':'Comment la forme du verbe exprime-t-elle le regret ?',
  'b1-l11-1':'Quel rapport le mot de liaison établit-il entre les deux faits ?',
  'b1-l12-1':'Quel est le nouveau sujet ? Comment commande-t-il l’accord ?',
  'b1-l13-1':'Quel indice de certitude ou de doute justifie le mode choisi ?',
  'b1-l13-2':'Quelle est la fonction du groupe mis en valeur ?',
  'b1-l14-1':'Quel fait est terminé ? Comment le temps choisi le montre-t-il ?',
  'b1-l15-1':'Quelle forme suit le mot de liaison ? Pourquoi convient-elle ?',
}

const criteria: Record<string, string> = {
  'b1-l01-1': 'Le fait le plus ancien est au plus-que-parfait.',
  'b1-l01-2': 'L’accord tient compte de la place du complément direct.',
  'b1-l02-1': 'La préposition va avec le premier verbe.',
  'b1-l02-2': 'L’auxiliaire convient au sens du verbe.',
  'b1-l03-1': 'L’étape déjà finie est au futur antérieur.',
  'b1-l03-2': 'Si est suivi de l’imparfait. Le résultat est au conditionnel.',
  'b1-l04-1': 'Dont reprend le complément avec de, sans le répéter.',
  'b1-l04-2': 'La préposition est gardée et le pronom est accordé.',
  'b1-l05-1': 'Le conditionnel correspond au ton demandé.',
  'b1-l05-2': 'Le pronom de la chose vient avant celui du destinataire.',
  'b1-l06-1': 'Le lien est choisi selon la personne qui fait chaque action.',
  'b1-l07-1': 'Les deux faits sont en opposition.',
  'b1-l08-1': 'Le deuxième verbe est au subjonctif.',
  'b1-l09-1': 'Le message garde son sens et la bonne personne parle.',
  'b1-l10-1': 'Les deux actions ont le même sujet. Le gérondif commence par en.',
  'b1-l10-2': 'Le regret est au conditionnel passé et la conséquence est claire.',
  'b1-l11-1': 'Le mot de liaison exprime le lien demandé.',
  'b1-l12-1': 'L’objet devient sujet. Le participe s’accorde avec lui.',
  'b1-l13-1': 'Le mode du verbe correspond au degré de certitude.',
  'b1-l13-2': 'Le pronom convient au rôle du groupe repris.',
  'b1-l14-1': 'Le fait terminé est au subjonctif passé.',
  'b1-l15-1': 'Le résultat surprend. Le lien convient au nom ou au mode du verbe.',
}

export function reuse(item: Situation) {
  const [unit, revision, position] = item.id.split('/')
  if (unit==='b1-l10-2' && revision==='2') return {
    question: 'Que montre le choix entre devoir et pouvoir au conditionnel passé ?',
    criterion: 'Le regret ou la possibilité non réalisée reste distinct du fait réel.',
    support: supports['b1-l10'][(Number(position)-1)%3],
  }
  const criterion = unit==='b1-l03-2' && revision==='2'
    ? 'La condition est au présent après si. La conséquence est au futur.'
    : criteria[unit]
  return { question: questions[unit], support: supports[unit.slice(0, -2)][(Number(position) - 1) % 3], criterion }
}
