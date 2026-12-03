import type { TcfPeQuestionTexte } from '@/tcf/types'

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

export const wellbeingWriting: Readonly<Partial<Record<string, TcfPeQuestionTexte>>> = Object.fromEntries(
  Object.entries(drafts).map(([topic, { title, recipient, subject, prompt, model }]): [string, TcfPeQuestionTexte] => [
    topic, {
      id: `ss-pe-${topic}-b1-01`, scene: title, niveau: 'A2-B1', competence: 'PE',
      type_exercice: 'question_texte', points: 10, questions: [],
      support: {
        consigne: prompt, email: { a: recipient, objet: subject },
        nb_mots: { min: 60, max: 95 }, reponse_modele: model,
      },
    },
  ]),
)
