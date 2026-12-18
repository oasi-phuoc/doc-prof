type Context = {
  x: string; y: string; goal: string; problem: string; solution: string
  name: string; index: number; step: number; id: string
}

const days = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi']
const contacts = ['Lina', 'Karim', 'Alex', 'Sara', 'Lou']
const channels = ['par SMS', 'par téléphone', 'par courriel', 'par message vocal', 'en personne']
const places = ['devant la gare', 'au café du Parc', 'à la bibliothèque', 'près de la poste', 'à la maison de quartier']
const meetingPlaces = [
  'au magasin', 'devant l’arrêt du tram', 'devant le bâtiment B', 'au bureau des permis',
  'au marché', 'près du pont', 'au centre du quartier', 'à la salle des fêtes',
  'dans la cour de l’école', 'au dépôt', 'au restaurant', 'à l’atelier de poterie',
  'à la maison', 'au bord du lac', 'devant le cabinet', 'à l’entrée du parc',
  'au marché', 'devant la maison', 'dans la salle de cours', 'au centre d’orientation',
  'devant la boulangerie', 'à la bibliothèque', 'devant la boutique', 'à l’accueil du dépôt',
]
const upper = (word: string) => word[0].toUpperCase() + word.slice(1)

export function correspondence({ x, goal, problem, solution, name, index, step, id }: Context) {
  const lesson = Number(id.slice(4, 6))
  const i = (index + step + lesson) % days.length
  const day = days[i]
  const other = contacts[(i + 2) % 5]
  const person = other === name ? 'Alex' : other
  const via = channels[(index * 3 + step + lesson) % 5]
  const place = index === 0 && step === 0 ? meetingPlaces[lesson - 1] : places[(i + index) % 5]
  const hour = 9 + (index * 3 + step + lesson) % 8
  const time = hour + ' h'
  const next = (hour + 1) + ' h'
  const subject = upper(x)
  const issue = upper(problem)
  const action = upper(solution)
  const request = `Je voudrais ${goal}.`
  const advice = `Vous pouvez ${solution}.`
  const why = ['Quel est le problème ?', issue + '.']
  const plan = ['Que veut faire ' + name + ' ?', upper(goal) + '.']
  const help = ['Quelle solution est proposée ?', action + '.']
  const when = ['Quel jour est prévu ?', upper(day) + '.']
  const where = ['Où les deux personnes vont-elles se retrouver ?', upper(place) + '.']
  const how = ['Comment faut-il répondre ?', upper(via) + '.']
  const at = ['À quelle heure est le rendez-vous ?', 'À ' + time + '.']
  const from = ['Qui écrit ce message ?', name + '.']
  const destination = ['À qui le message est-il adressé ?', person + '.']
  const later = ['Quelle est la nouvelle heure ?', 'À ' + next + '.']
  const stages = [
    {
      genre: 'Message à un proche', title: 'Une demande',
      text: `Bonjour ${person}, ${request} Est-ce que tu peux m’aider ? On se retrouve ${day} à ${time}, ${place}. Donne-moi ta réponse ${via}. Merci ! ${name}`,
      written: [from, plan, when, at, where],
      voice: `Salut ${name}, ici ${person}. Pour ${goal}, il y a un souci. ${issue}. Je te propose une solution. On peut ${solution}. Rappelle-moi avant ${next}.`,
      heard: [['Qui appelle ?', person + '.'], why, help, ['Avant quelle heure faut-il rappeler ?', 'Avant ' + next + '.']],
      dialogue: [`Quel est votre projet concernant ${x} ?`, request, `Il est ${time}.`, `Je viens ${day}.`],
      roleA: 'Annoncez votre projet et demandez de l’aide.', roleB: 'Expliquez la difficulté et proposez une solution.',
      exchange: `${request} Pouvez-vous m’aider ? — Oui, mais ${problem}. ${advice}`,
      task: 'Demandez de l’aide à un proche. Précisez votre projet, le jour, l’heure et le lieu.',
      model: `Bonjour ${person}, ${request} Peux-tu venir ${day} à ${time} ${place} pour m’aider ? Merci, ${name}.`,
    },
    {
      genre: 'Courriel de conseil', title: 'Un imprévu',
      text: `Bonjour ${name}, vous souhaitez ${goal}. Vous m’avez signalé une difficulté. ${issue}. Voici mon conseil. ${advice} Pour en parler, je suis disponible ${day} à ${time}. Merci de répondre ${via}. ${person}`,
      written: [plan, why, help, when, how],
      voice: `Bonjour ${person}, c’est ${name}. Pour ${goal}, merci pour votre conseil. Je ne suis pas libre à ${time}. Je peux venir une heure plus tard, à ${next}. Retrouvons-nous ${place}. J’apporte mes notes.`,
      heard: [['Qui laisse ce message ?', name + '.'], later, where, ['Que va apporter cette personne ?', 'Ses notes.']],
      dialogue: [`Quel souci avez-vous avec ${x} ?`, issue + '.', `Je préfère ${day}.`, 'Merci pour votre aide.'],
      roleA: 'Signalez la difficulté et proposez une nouvelle heure.', roleB: 'Donnez un conseil et vérifiez le lieu.',
      exchange: `${issue}. Est-ce possible à ${next} ? — Oui, ${place}. ${advice}`,
      task: 'Répondez au conseil. Expliquez le problème et proposez une autre heure.',
      model: `Bonjour ${person}, ${problem}. Merci pour votre conseil. Je peux venir ${day} à ${next} au lieu de ${time}. Est-ce possible ? ${name}.`,
    },
    {
      genre: 'Note dans un agenda', title: 'Un changement',
      text: `${upper(day)}, rendez-vous avec ${person} ${place} pour ${goal}. Ancienne heure prévue, ${time}. Nouvelle heure, ${next}. Difficulté à expliquer sur place → ${problem}. Prévenir le groupe avant de partir.`,
      written: [when, ['Avec qui a lieu le rendez-vous ?', person + '.'], where, later, why],
      voice: `C’est ${person}. Je confirme le changement pour ${day}. Pour ${goal}, j’ai une idée. On pourrait ${solution}. Préviens aussi ${name} ${via}, s’il te plaît.`,
      heard: [when, help, ['Qui faut-il prévenir ?', name + '.'], ['Comment faut-il prévenir cette personne ?', upper(via) + '.']],
      dialogue: [`Pour ${goal}, on garde ${time} ou on décale ?`, `On décale à ${next}.`, 'Je viens à pied.', 'Le groupe est complet.'],
      roleA: 'Expliquez le changement au groupe. Rappelez les deux horaires.', roleB: 'Vérifiez le lieu et proposez une solution au problème.',
      exchange: `On se voit à ${next} au lieu de ${time}. — Toujours ${place} ? On pourrait ${solution}.`,
      task: 'Prévenez le groupe. Indiquez le projet, le lieu et le changement d’heure.',
      model: `Bonjour, pour ${goal}, retrouvons-nous ${place} à ${next}, et non à ${time}. Merci de confirmer.`,
    },
    {
      genre: 'Réponse à une proposition', title: 'Un choix',
      text: `${person}, tu proposes de ${solution}. Je suis d’accord, car ${problem}. Je préfère en parler ${place} plutôt que par téléphone. Viens ${day} à ${time} si tu peux. À bientôt ! ${name}`.replace(/\bde ([aeiouéèê])/, 'd’$1'),
      written: [from, destination, help, where, at],
      voice: `Bonjour, ici ${name}. Mon but est de ${goal}. ${issue}. J’ai reçu deux idées. Je vais suivre le conseil de ${person}. Je vous donne des nouvelles ${day} soir.`.replace(/\bde ([aeiouéèê])/, 'd’$1'),
      heard: [plan, why, ['Combien d’idées cette personne a-t-elle reçues ?', 'Deux.'], ['Quand donnera-t-elle des nouvelles ?', upper(day) + ' soir.']],
      dialogue: [`${issue}. Que me conseillez-vous ?`, advice, `À ${next} précises.`, 'C’était hier soir.'],
      roleA: 'Expliquez votre choix et justifiez-le.', roleB: 'Demandez quand vous aurez des nouvelles.',
      exchange: `Je préfère ${solution}, car ${problem}. — Quand aurez-vous des nouvelles ? — ${upper(day)} soir.`,
      task: 'Acceptez la proposition et expliquez pourquoi. Précisez quand vous donnerez des nouvelles.',
      model: `Merci ${person} ! Je vais ${solution}, car ${problem}. Je te donne des nouvelles ${day} soir.`,
    },
    {
      genre: 'Compte rendu du groupe', title: 'La suite',
      text: `${name} souhaite ${goal}. Mais ${problem}. Pendant la réunion, ${person} propose une solution. Il faut ${solution}. Le groupe accepte. Prochaine rencontre ${day} à ${time}, ${place}.`,
      written: [plan, why, ['Qui propose une solution ?', person + '.'], help, where],
      voice: `Salut, c’est ${person}. Après la réunion, je dois encore ${solution}. ${name} va m’aider. Envoyez-moi vos remarques ${via} avant ${time}. Je préparerai un résumé pour le groupe.`,
      heard: [['Que doit encore faire ' + person + ' ?', action + '.'], ['Qui va aider ?', name + '.'], ['Comment envoyer les remarques ?', upper(via) + '.'], ['Que va préparer ' + person + ' ?', 'Un résumé.']],
      dialogue: [`Pour ${solution}, qui peut vous aider ?`, `${name} peut venir.`, `Vers ${time}.`, 'La semaine passée.'],
      roleA: 'Résumez la décision et demandez qui peut participer.', roleB: 'Proposez votre aide et rappelez le prochain rendez-vous.',
      exchange: `Il faut ${solution}. Qui peut aider ? — Moi ! On se retrouve ${day} à ${time} ${place}.`,
      task: 'Résumez la difficulté et la solution pour le groupe. Rappelez le prochain rendez-vous.',
      model: `Bonjour, ${problem}. Nous allons ${solution}. Rendez-vous ${day} à ${time} ${place}.`,
    },
  ]
  const s = stages[step]
  const title = subject + ' · ' + s.title
  return {
    reading: { id, title, genre: s.genre, text: s.text, questions: s.written },
    message: { id, title, text: s.voice, questions: s.heard },
    dialogue: s.dialogue,
    role: {
      intro: `${name} souhaite ${goal}. ${person} propose son aide.${step === 1 ? " " + issue + "." : ""}`,
      roleA: s.roleA, roleB: s.roleB, oralModel: s.exchange, writing: s.task, writtenModel: s.model,
    },
  }
}
