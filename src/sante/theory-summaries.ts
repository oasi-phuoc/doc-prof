import type { GrammarTheoryBlock } from '@/francais/grammar-theory'

const summaries: Partial<Record<string, string>> = {
  'Blessures et douleurs': 'Je commence par « J’ai mal ». J’ajoute la partie du corps avec au, à la, à l’ ou aux.',
  'Raconter une chute': 'Je dis ce qui s’est passé. Je précise le lieu et l’heure, puis la partie du corps et le côté qui me font mal.',
  'Préciser depuis quand j’ai mal': 'Après la partie du corps et le côté, j’utilise « depuis » avec un moment ou une durée pour dire quand la douleur a commencé.',
  'Prendre rendez-vous': 'J’explique pourquoi j’appelle. Je propose ou je choisis un créneau, puis je répète le jour et l’heure pour les confirmer.',
  'Chez le dentiste': 'Je montre la dent douloureuse. Je décris la douleur et je dis depuis quand elle dure.',
  'Comprendre les mots d’une ordonnance': 'Je repère le nom du médicament et les indications de prise. Si une indication est difficile, je demande au pharmacien de me l’expliquer.',
  'Les gestes d’hygiène': 'Je décris un geste d’hygiène dans l’ordre. Pour parler de moi, je dis « je me lave ». Pour parler de Lila, je dis « elle se lave ».',
  'Je prépare mon sac de piscine': 'Avant la piscine, je prépare les affaires dont j’ai besoin. Après, je me sèche avec une serviette.',
  'La serviette': 'Une serviette sert à se sécher. Je peux dire « Je me sèche avec ma serviette ».',
  'Parler de ses repas': 'Je situe le repas et je nomme ce que je mange. J’utilise « avec » pour indiquer l’accompagnement.',
  'Je choisis un plat à la cantine': 'Je lis le menu et je choisis un plat. Pour demander mon plat, je dis « Je voudrais » et son nom.',
  'L’omelette': 'L’omelette est un plat préparé avec des œufs. À la cantine, je peux la demander avec « Je voudrais l’omelette ».',
  'Le riz': 'Le riz peut accompagner un plat. Je peux dire « Je prends le poisson avec du riz ».',
  'Parler de santé mentale': 'Je peux expliquer ce que je ressens et comment cela change mon quotidien. Je peux demander où parler et trouver de l’aide.',
  'Je demande un moment pour parler': 'Je dis que j’aimerais parler, puis je demande un moment précis. Je confirme l’heure et le lieu proposés.',
  'Décrire le bien-être et le mal-être': 'Je nomme ce qui me fait du bien ou me gêne. Quand je propose une solution, j’écoute aussi l’avis de l’autre personne.',
  'Je dis ce dont j’ai besoin': 'Je dis « J’ai besoin de » et je précise ce qui m’aiderait, par exemple du calme ou une pause.',
  'Exprimer et gérer le stress': 'Je décris ce qui me stresse. Je compare des solutions et j’explique pourquoi j’en choisis une.',
  'Je demande un essai avant un oral': 'Je peux demander un essai avant de passer à l’oral. Répéter mon exposé me permet de préparer ce que je vais dire.',
  'Les parties du visage': 'Je me sers de la position pour nommer une partie du visage. Le nez est entre les yeux et le menton est sous la bouche.',
  'Le visage en action': 'Je relie les parties du visage à leurs rôles. Les yeux servent à voir, les oreilles à écouter et le nez à sentir.',
  'Le cœur et le sang': 'Le cœur est un organe. Son tissu musculaire se contracte et fait circuler le sang dans les vaisseaux.',
  'Les poumons et la respiration': 'À l’inspiration, l’air arrive aux poumons. L’oxygène passe en partie dans le sang. À l’expiration, l’air ressort avec du dioxyde de carbone.',
}

export function santeTheorySummary(title: string): string | undefined {
  return summaries[title]
}

const applications: Partial<Record<string, readonly [string, string]>> = {
  'Blessures et douleurs': ['Tu montres tes dents. Comment dis-tu où tu as mal ?', 'J’ai mal aux dents.'],
  'Raconter une chute': ['Tu as glissé devant le gymnase à midi. Raconte ce qui est arrivé et indique que ton poignet gauche te fait mal.', 'À midi, j’ai glissé devant le gymnase. J’ai mal au poignet gauche.'],
  'Préciser depuis quand j’ai mal': ['Tu as mal au genou droit. La douleur est là depuis hier. Formule une phrase.', 'J’ai mal au genou droit depuis hier.'],
  'Prendre rendez-vous': ['Le cabinet te donne rendez-vous vendredi à 9 h. Répète le jour et l’heure pour confirmer.', 'D’accord, vendredi à 9 h. Merci.'],
  'Chez le dentiste': ['Une dent du bas te fait mal depuis hier. Explique ce qui te gêne.', 'J’ai mal à une dent du bas depuis hier.'],
  'Comprendre les mots d’une ordonnance': ['Tu ne comprends pas une indication sur l’ordonnance. Que demandes-tu au comptoir ?', 'Pouvez-vous m’expliquer cette indication, s’il vous plaît ?'],
  'Les gestes d’hygiène': ['Tu parles de toi, puis de Lina. Complète « Je ___ lave les mains. Lina ___ lave les mains. »', 'Je me lave les mains. Lina se lave les mains.'],
  'Je prépare mon sac de piscine': ['Quel objet prends-tu pour te sécher après la piscine ? Réponds par une phrase.', 'Je prends une serviette pour me sécher.'],
  'Parler de ses repas': ['Au repas du soir, tu prends de la soupe et du pain. Présente ce repas avec « avec ».', 'Le soir, je mange de la soupe avec du pain.'],
  'Je choisis un plat à la cantine': ['Au comptoir de la cantine, demande le plat de riz avec une formule polie.', 'Je voudrais le riz, s’il vous plaît.'],
  'Parler de santé mentale': ['Tu aimerais parler de ce que tu ressens. Demande où trouver une personne à qui parler.', 'J’aimerais parler de ce que je ressens. Où puis-je trouver de l’aide ?'],
  'Je demande un moment pour parler': ['Une personne propose un rendez-vous demain. Demande l’heure.', 'À quelle heure pouvons-nous nous voir demain ?'],
  'Décrire le bien-être et le mal-être': ['Le bruit te gêne et tu aimerais faire une pause ailleurs. Explique ce qui pourrait t’aider.', 'Le bruit me gêne. Une pause dans un endroit calme m’aiderait.'],
  'Je dis ce dont j’ai besoin': ['Tu as besoin de parler dans un endroit calme. Utilise « J’ai besoin de ».', 'J’ai besoin de parler dans un endroit calme.'],
  'Exprimer et gérer le stress': ['Avant l’oral, tu peux répéter seul ou devant une amie. Choisis une option et donne une raison.', 'Je préfère répéter devant une amie. Elle peut me dire si mon introduction est claire.'],
  'Je demande un essai avant un oral': ['Demande à une camarade si tu peux faire un essai devant elle.', 'Est-ce que je peux répéter mon exposé devant toi ?'],
}

export function santeTheoryPractice(title: string): Extract<GrammarTheoryBlock, { kind: 'practice' }> | undefined {
  const application = applications[title]
  if (!application) return undefined
  const [prompt, answer] = application
  return { kind: 'practice', instruction: '', items: [{ prompt, answer, explanation: '' }] }
}
