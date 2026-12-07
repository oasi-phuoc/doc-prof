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

const applications: Partial<Record<string, readonly [string, string, string]>> = {
  'Blessures et douleurs': ['Je montre mes dents.', 'J’ai mal aux dents.', 'Je dis « aux » avec le pluriel « dents ».'],
  'Raconter une chute': ['Je raconte ma chute devant le gymnase.', 'À midi, j’ai glissé devant le gymnase. J’ai mal au poignet gauche.', 'Je dis où et quand je suis tombé. Je précise où j’ai mal.'],
  'Préciser depuis quand j’ai mal': ['La douleur au genou a commencé hier.', 'J’ai mal au genou droit depuis hier.', '« Depuis hier » indique quand la douleur a commencé.'],
  'Prendre rendez-vous': ['Le cabinet propose un rendez-vous vendredi à 9 h.', 'D’accord, vendredi à 9 h. Merci.', 'Je répète le jour et l’heure pour confirmer le rendez-vous.'],
  'Chez le dentiste': ['Une dent du bas me fait mal.', 'J’ai mal à une dent du bas depuis hier.', 'Je situe la dent et je dis depuis quand j’ai mal.'],
  'Comprendre les mots d’une ordonnance': ['Une indication sur mon ordonnance est difficile à comprendre.', 'Pouvez-vous m’expliquer cette indication, s’il vous plaît ?', 'Je montre l’indication à la personne qui me répond.'],
  'Les gestes d’hygiène': ['Je parle de moi, puis de Lina.', 'Je me lave les mains. Lina se lave les mains.', 'Je dis « me » avec « je » et « se » avec « Lina ».'],
  'Je prépare mon sac de piscine': ['Je prépare mon sac avant d’aller à la piscine.', 'Je prends une serviette pour me sécher.', '« Pour me sécher » explique à quoi sert la serviette.'],
  'Parler de ses repas': ['Je parle de mon repas du soir.', 'Le soir, je mange de la soupe avec du pain.', '« Avec » introduit ce qui accompagne la soupe.'],
  'Je choisis un plat à la cantine': ['Au comptoir de la cantine, je choisis le riz.', 'Je voudrais le riz, s’il vous plaît.', '« Je voudrais » permet de demander le plat poliment.'],
  'Parler de santé mentale': ['Je cherche quelqu’un à qui parler.', 'J’aimerais parler de ce que je ressens. Où puis-je trouver de l’aide ?', 'Je dis que je veux en parler et je demande où trouver de l’aide.'],
  'Je demande un moment pour parler': ['Une personne propose un rendez-vous demain.', 'À quelle heure pouvons-nous nous voir demain ?', 'Je demande l’heure pour préciser le rendez-vous.'],
  'Décrire le bien-être et le mal-être': ['Je décris ce qui me gêne et je propose une solution.', 'Le bruit me gêne. Une pause dans un endroit calme m’aiderait.', 'Je nomme la gêne avant de proposer une solution.'],
  'Je dis ce dont j’ai besoin': ['Je précise ce qui m’aiderait.', 'J’ai besoin de parler dans un endroit calme.', '« J’ai besoin de » annonce ce qui peut m’aider.'],
  'Exprimer et gérer le stress': ['Avant un oral, je choisis de répéter devant une amie.', 'Je préfère répéter devant une amie. Elle peut me dire si mon introduction est claire.', 'La deuxième phrase explique mon choix.'],
  'Je demande un essai avant un oral': ['Je veux m’entraîner avant un exposé.', 'Est-ce que je peux répéter mon exposé devant toi ?', '« Est-ce que je peux » introduit ma demande.'],
}

export function santeTheoryPractice(title: string): Extract<GrammarTheoryBlock, { kind: 'practice' }> | undefined {
  const application = applications[title]
  if (!application) return undefined
  const [prompt, answer, explanation] = application
  return { kind: 'practice', instruction: '', items: [{ prompt, answer, explanation }] }
}
