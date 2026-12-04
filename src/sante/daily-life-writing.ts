import type { TcfPeExercise } from '@/tcf/types'
import { authoredWriting, type SanteWritingDraft } from './authored-writing'
import { hygieneWritingDrafts } from './hygiene-writing'
import { foodHabitsWritingDrafts } from './food-habits-writing'

const drafts: Readonly<Record<string, readonly (SanteWritingDraft & { slug: string })[]>> = {
  hygiene: [
    {
      slug: 'demander-un-casier',
      title: 'Demander un casier près du vestiaire',
      email: { a: 'Accueil du centre de formation', objet: 'Casier pour mes affaires de toilette' },
      prompt: 'Vous venez au centre en tenue de travail et vous vous changez avant les cours. Écrivez à l’accueil. Expliquez où vous rangez vos affaires pour le moment. Demandez un casier et précisez vos jours de présence.',
      model: 'Bonjour,\n\nJe me change avant les cours. Je garde ma serviette, mon savon et mes vêtements dans mon sac sous la table. Est-ce que je peux avoir un casier près du vestiaire ? Je suis au centre le lundi et le jeudi.\n\nMerci,\nLou',
    },
    {
      slug: 'noter-un-probleme-de-vestiaire',
      title: 'Laisser une note après le lavage',
      prompt: 'Vous avez lavé les serviettes du vestiaire avec un collègue. Une des deux étagères est humide. Laissez une note à l’équipe suivante. Dites où se trouvent les serviettes propres, ce que vous avez déplacé et ce qu’il faut vérifier avant de ranger le linge.',
      model: 'Bonjour à l’équipe,\n\nLes serviettes propres sont sur la table près de la porte. J’ai déplacé le panier du bas, car il y avait de l’eau sur son étagère. Vérifiez que l’étagère est sèche avant de ranger le linge. Le panier vide est près du lavabo.',
    },
    {
      slug: 'preparer-le-linge-des-invites',
      title: 'Préparer le linge pour un groupe',
      message: { expediteur: 'Sami, accueil du foyer', sms_recu: 'Trois jeunes arrivent au foyer cet après-midi. Tu peux préparer les affaires de toilette pour les chambres ? Il manque une serviette dans l’armoire.' },
      prompt: 'Répondez à Sami. Indiquez ce que vous pouvez mettre dans chaque chambre et où vous trouverez la serviette qui manque. Posez une question sur l’heure de l’arrivée.',
      model: 'Salut Sami, je mets un savon neuf et une serviette dans chaque chambre. Il reste deux serviettes dans l’armoire du couloir. Je prends la troisième dans la réserve. Est-ce que le groupe arrive avant 16 h ? Je peux préparer les chambres après le repas.',
    },
    {
      slug: 'point-eau-a-la-fete',
      title: 'Indiquer le point d’eau pendant la fête',
      prompt: 'Votre groupe organise une fête dans la cour. Rédigez une courte affiche pour indiquer où se laver les mains. Donnez le chemin, précisez le matériel disponible et dites à qui signaler un manque de savon.',
      model: 'Pour vous laver les mains, traversez la cour et suivez les flèches devant la porte bleue. Le lavabo se trouve à gauche dans le couloir. Il y a du savon et du papier pour les mains. Si le flacon est vide, prévenez une personne à l’accueil de la fête.',
    },
    ...hygieneWritingDrafts,
  ],
  alimentation: [
    {
      slug: 'faire-rechauffer-son-repas',
      title: 'Demander à utiliser le micro-ondes',
      email: { a: 'Responsable de la salle de pause', objet: 'Réchauffer mon repas le mardi' },
      prompt: 'Vous mangez au centre le mardi et vous apportez votre repas. Écrivez à la personne qui gère la salle de pause. Expliquez pourquoi vous avez besoin du micro-ondes. Demandez à quelle heure il est libre et où vous pouvez manger.',
      model: 'Bonjour,\n\nJ’apporte une soupe et du pain pour ma pause du mardi. J’aimerais utiliser le micro-ondes pour réchauffer la soupe. Ma pause commence à 12 h 15. Est-ce que le micro-ondes est libre à cette heure ? Où est-ce que je peux manger ensuite ?\n\nMerci,\nMila',
    },
    {
      slug: 'partager-le-pain-et-les-fruits',
      title: 'Partager les achats entre deux groupes',
      message: { expediteur: 'Jade', sms_recu: 'Nous avons acheté six petits pains et deux sachets de fruits pour demain. Le groupe de l’atelier vient le matin. Le groupe de la salle 4 arrive l’après-midi.' },
      prompt: 'Répondez à Jade. Proposez une répartition des aliments entre les deux groupes. Indiquez où seront les parts et demandez le nombre de personnes dans un groupe.',
      model: 'Salut Jade, je propose trois petits pains et un sachet de fruits par groupe. Je pose la part du matin sur la table de l’atelier. Je garde celle de l’après-midi dans la salle 4. Tu sais combien de personnes viennent à l’atelier ? On peut adapter les quantités.',
    },
    {
      slug: 'bilan-des-portions',
      title: 'Faire le bilan d’un repas au foyer',
      prompt: 'Vous avez aidé à servir le repas du foyer. Écrivez une note pour la réunion suivante. Dites quel plat a été bien accueilli et ce qui est resté. Proposez un changement de quantité ou de service et expliquez votre choix.',
      model: 'Les élèves ont aimé le riz aux légumes. Il est resté deux grands plats de salade, car plusieurs personnes ont pris seulement du riz. La prochaine fois, nous pouvons préparer un seul grand plat de salade et servir de petites portions. Les personnes qui ont encore faim pourront se resservir.',
    },
    {
      slug: 'demander-une-option-au-stand',
      title: 'Demander une deuxième option au stand',
      email: { a: 'Équipe du stand de la fête', objet: 'Une autre option pour le repas' },
      prompt: 'Le stand prépare une seule formule pour la fête. Écrivez à l’équipe. Proposez une deuxième formule et expliquez pourquoi elle peut convenir à d’autres personnes. Demandez le prix prévu et la date pour confirmer la commande.',
      model: 'Bonjour,\n\nLe stand propose un sandwich au jambon. Est-ce qu’on peut aussi proposer un sandwich au fromage et aux crudités ? Plusieurs élèves mangent sans viande. Quel prix prévoyez-vous pour cette formule avec un fruit ? Dites-moi jusqu’à quel jour on peut confirmer le nombre de repas.\n\nMerci,\nNoé',
    },
    ...foodHabitsWritingDrafts,
  ],
}

export const dailyLifeWriting: Readonly<Partial<Record<string, readonly TcfPeExercise[]>>> = Object.fromEntries(
  Object.entries(drafts).map(([topic, subjects]) => [
    topic, subjects.map((draft) => authoredWriting(`sante-${topic}-pe-${draft.slug}`, 'A1-A2', draft)),
  ]),
)
