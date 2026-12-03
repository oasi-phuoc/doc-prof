import type { TcfPeExercise } from '@/tcf/types'

const drafts: Readonly<Record<string, { title: string; recipient: string; subject: string; prompt: string; model: string }>> = {
  'sante-mentale': {
    title: 'Demander un premier rendez-vous confidentiel',
    recipient: 'Référente du centre de formation',
    subject: 'Premier échange au point d’écoute',
    prompt: 'Vous aimeriez parler à la référente du centre. Écrivez-lui un courriel. Expliquez brièvement votre demande, proposez deux moments pour la rencontrer et posez une question sur la confidentialité. Demandez où vous pouvez attendre avec la personne qui vous accompagne.',
    model: 'Bonjour Madame,\n\nJ’aimerais prendre rendez-vous car je traverse une période difficile et je voudrais en parler avec quelqu’un. Je suis disponible le mardi entre 12 h et 13 h ou le jeudi après 16 h. Pourriez-vous me dire qui pourra avoir accès aux informations que je vous donnerai ? Un ami viendra avec moi. Où pouvons-nous attendre avant le rendez-vous ?\n\nMerci pour votre aide.\nLou',
  },
  'bien-etre': {
    title: 'Proposer une courte pause sans téléphone',
    recipient: 'Déléguée de classe',
    subject: 'Une idée pour la pause',
    prompt: 'Vous souhaitez tester une courte pause sans téléphone avec votre classe. Écrivez à la déléguée. Expliquez votre idée et son intérêt, proposez un horaire et une activité. Précisez comment participer librement et comment tenir compte des personnes qui ont besoin de leur téléphone.',
    model: 'Salut Nora,\n\nJe te propose d’essayer une pause de dix minutes sans téléphone mardi à 10 h. On pourrait se retrouver autour d’une table pour discuter ou jouer aux cartes. Cela nous ferait changer d’activité et chacun pourrait venir s’il le souhaite. Les personnes qui attendent un appel important ou qui utilisent une application d’aide garderaient leur téléphone. Est-ce que tu pourrais en parler à la classe ?\n\nÀ bientôt,\nRobin',
  },
  stress: {
    title: 'Réorganiser une répétition en groupe',
    recipient: 'Votre groupe de préparation',
    subject: 'Nouvelle organisation pour la répétition',
    prompt: 'Votre groupe doit présenter un exposé jeudi. Le rendez-vous prévu pour répéter ne convient plus à deux personnes. Écrivez au groupe. Expliquez les deux contraintes, proposez une nouvelle organisation et indiquez ce que chacun peut préparer avant la répétition. Demandez au groupe de confirmer le nouveau plan.',
    model: 'Bonjour tout le monde,\n\nMercredi, j’ai un rendez-vous à 16 h et Yara doit prendre son bus à 16 h 15. Je propose de répéter jeudi à 8 h, quinze minutes avant le cours. D’ici mercredi soir, chacun pourrait envoyer sa première phrase et un exemple dans le document partagé. Comme ça, jeudi, on pourra se concentrer sur les transitions. Pouvez-vous confirmer ce soir que l’horaire vous convient ?\n\nMerci,\nSami',
  },
}

type WritingDraft = {
  title: string
  prompt: string
  model: string
  email?: { a: string; objet: string }
  message?: { expediteur: string; sms_recu: string }
}

const newDrafts: Readonly<Record<string, readonly WritingDraft[]>> = {
  'sante-mentale': [
    {
      title: 'Soutenir un camarade en respectant son choix',
      message: { expediteur: 'Léo', sms_recu: 'Merci d’avoir pris de mes nouvelles. À midi, j’aimerais discuter avec toi, mais il y a toujours du monde dans le hall.' },
      prompt: 'Répondez à Léo. Proposez deux lieux ou moments pour parler. Expliquez comment vous respecterez son choix. Indiquez ce que vous pourriez faire s’il préfère parler à un adulte.',
      model: 'Salut Léo, on peut se retrouver à midi près des bancs derrière le bâtiment. Si tu préfères, je peux aussi attendre après le cours devant la bibliothèque. C’est toi qui choisis le lieu et ce que tu veux me raconter. Si tu veux plutôt parler à un adulte, je peux chercher avec toi le nom d’une personne de confiance ou t’accompagner jusqu’à son bureau. Dis-moi ce qui te convient.',
    },
    {
      title: 'Rédiger une annonce pour un groupe d’entraide',
      prompt: 'Le journal des élèves présente le nouveau groupe d’entraide. Rédigez une annonce. Expliquez à qui le groupe s’adresse, donnez un exemple d’aide et indiquez deux règles qui permettront de respecter chaque personne. Précisez comment venir pour la première fois.',
      model: 'Le groupe d’entraide est ouvert à tous les élèves du centre. Par exemple, on peut aider une personne qui vient d’arriver à trouver quelqu’un à qui poser ses questions. Chacun parle s’il le souhaite et on demande l’accord de la personne avant de partager son histoire. Le groupe se réunit le mardi à 12 h 30, salle 4. Pour la première rencontre, vous pouvez venir avec un camarade.',
    },
    {
      title: 'Demander une modification du travail en groupe',
      email: { a: 'Responsable de l’atelier', objet: 'Une proposition pour le prochain atelier' },
      prompt: 'Dans un atelier, les élèves sont invités à raconter un souvenir personnel. Vous préférez travailler avec une situation inventée. Écrivez à la responsable. Expliquez votre choix, proposez une activité qui poursuit le même objectif et demandez si le groupe peut choisir entre les deux options.',
      model: 'Bonjour Madame,\n\nLors du prochain atelier, je préférerais parler à partir d’une situation inventée. Je me sentirais plus à l’aise pour prendre la parole. On pourrait distribuer des cartes avec des personnages qui découvrent un nouveau lieu. Ensuite, chacun expliquerait ce que son personnage ressent et ce qui pourrait l’aider. Pourrions-nous choisir entre ce jeu de rôle et le récit d’un souvenir ? Les deux activités permettraient de travailler les mêmes mots.\n\nMerci,\nMaya',
    },
  ],
  'bien-etre': [
    {
      title: 'Répondre à une invitation après une semaine chargée',
      message: { expediteur: 'Nora', sms_recu: 'On organise une sortie du matin jusqu’au soir, samedi. Tu viens ? On aimerait réserver aujourd’hui.' },
      prompt: 'Vous voulez voir vos amis et garder un moment de repos. Répondez à Nora. Expliquez votre choix, proposez un aménagement précis de la sortie et demandez ce que vous devez prévoir.',
      model: 'Salut Nora, j’aimerais vous retrouver samedi. Ma semaine a été chargée, alors je voudrais garder la matinée pour me reposer. Est-ce que je peux vous rejoindre à midi au restaurant et faire la promenade avec vous ensuite ? Si vous réservez, tu peux me compter pour le repas. Dis-moi à quelle heure vous arriverez et si je dois prendre des chaussures pour marcher sur un chemin. Je me réjouis de vous voir !',
    },
    {
      title: 'Présenter une activité qui fait du bien',
      prompt: 'Le journal du centre demande un témoignage court sur une activité que l’on peut commencer sans matériel coûteux. Décrivez une activité réelle ou fictive. Expliquez quand vous la pratiquez et ce qu’elle change dans votre journée. Donnez deux conseils concrets à une personne qui veut essayer.',
      model: 'Le jeudi, je dessine des objets du quartier pendant vingt minutes. Je prends un carnet et je choisis quelque chose près de l’arrêt de bus. Cela me permet de regarder un endroit familier avec attention avant de rentrer. Pour commencer, prenez une feuille et un crayon. Choisissez un objet aux formes simples, comme un banc. Fixez-vous un temps court pour avoir envie de recommencer la semaine suivante.',
    },
    {
      title: 'Proposer un aménagement de la cour',
      email: { a: 'Commission des élèves', objet: 'Deux idées pour rendre la cour plus agréable' },
      prompt: 'La commission a un petit budget pour améliorer la cour. Comparez deux changements possibles. Expliquez qui pourrait en profiter et recommandez celui à réaliser en premier. Proposez un moyen de recueillir l’avis des autres élèves.',
      model: 'Bonjour,\n\nJe propose soit deux bancs à l’ombre, soit des rangements pour les jeux de la cour. Les rangements éviteraient de transporter les ballons depuis le bâtiment. Les bancs seraient utiles aux personnes qui attendent le bus ou qui veulent discuter au calme. Je commencerais par les bancs, car on pourrait les utiliser toute la journée. Pour vérifier cette préférence, on pourrait afficher les deux propositions à l’entrée et recueillir les avis pendant une semaine.\n\nNoé',
    },
  ],
  stress: [
    {
      title: 'Réagir à un changement de dernière minute',
      message: { expediteur: 'Ilyes', sms_recu: 'Le bus est supprimé. Je suis à l’arrêt et je vais arriver après le début de la remise des attestations. C’est moi qui ai la liste.' },
      prompt: 'Vous organisez l’accueil avec Ilyes. Répondez-lui. Expliquez ce que vous pouvez préparer avant son arrivée, demandez l’information nécessaire et proposez ce que vous ferez si le retard se prolonge.',
      model: 'Salut Ilyes, je peux installer les tables et accueillir les premiers élèves pendant que tu cherches un autre bus. Peux-tu m’envoyer la liste des personnes inscrites dans le groupe privé de l’équipe ? Je pourrai vérifier les noms dès l’ouverture. Si tu arrives après 15 h, je demanderai à Ana de remettre les attestations pendant que je note les présences. Préviens-nous quand tu connaîtras ton heure d’arrivée. On pourra adapter le plan ensemble.',
    },
    {
      title: 'Expliquer comment se préparer à une première journée',
      prompt: 'Le bulletin du centre prépare un dossier sur le premier jour de stage. Écrivez un court témoignage fictif. Décrivez ce qui vous inquiétait avant le départ, expliquez comment vous avez vérifié les informations et dites ce que vous feriez autrement pour une autre première journée.',
      model: 'Avant mon premier jour de stage, je craignais d’entrer par la mauvaise porte. J’ai écrit à la tutrice pour lui demander où je devais attendre. Elle m’a précisé l’heure et m’a envoyé une photo de l’entrée. Le matin, j’ai retrouvé le bon bâtiment. Pour un prochain stage, je ferais le trajet une fois avant le départ. Ainsi, je pourrais prévoir un autre moyen de transport si mon bus avait du retard.',
    },
    {
      title: 'Demander un retour précis après une évaluation',
      email: { a: 'Enseignant référent', objet: 'Retour sur la présentation de mardi' },
      prompt: 'Vous avez perdu le fil pendant une évaluation orale. Écrivez à votre enseignant. Dites à quel moment cela s’est produit et indiquez ce que vous avez déjà tenté. Demandez un conseil précis et proposez un moment pour en discuter.',
      model: 'Bonjour Monsieur,\n\nMardi, j’ai perdu le fil au moment de passer de mon exemple à la conclusion. J’avais préparé toutes mes phrases et j’ai cherché la suivante dans mes notes. Depuis, j’ai réécrit mon plan avec trois mots par partie. Pourriez-vous me dire si mes phrases de transition étaient assez claires et m’indiquer une façon de les travailler ? Je peux venir mardi après le cours ou jeudi pendant la pause de midi.\n\nMerci,\nAdèle',
    },
  ],
}

function writingExercise(topic: string, number: number, draft: WritingDraft): TcfPeExercise {
  const base = {
    id: `ss-pe-${topic}-b1-${String(number).padStart(2, '0')}`,
    scene: draft.title, niveau: 'A2-B1' as const, competence: 'PE' as const, points: 10, questions: [],
  }
  const support = { consigne: draft.prompt, nb_mots: { min: 60, max: 95 }, reponse_modele: draft.model }
  return draft.message
    ? { ...base, type_exercice: 'sms_reponse', support: { ...support, ...draft.message } }
    : { ...base, type_exercice: 'question_texte', support: { ...support, email: draft.email } }
}

export const wellbeingWriting: Readonly<Partial<Record<string, readonly TcfPeExercise[]>>> = Object.fromEntries(
  Object.entries(drafts).map(([topic, { title, recipient, subject, prompt, model }]) => [
    topic, [
      writingExercise(topic, 1, { title, prompt, model, email: { a: recipient, objet: subject } }),
      ...newDrafts[topic]!.map((draft, index) => writingExercise(topic, index + 2, draft)),
    ],
  ]),
)
