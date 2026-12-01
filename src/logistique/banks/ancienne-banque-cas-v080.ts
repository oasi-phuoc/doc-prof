import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'
import { deuxDiplomes } from './ancienne-banque-formats-v080'

const fournisseur = 'En stage au service des achats, vous appelez le fournisseur pour suivre une commande en attente. La discussion passe de la date d’arrivée à la décision sur les mesures à prendre.'

function echange(normal: string, falc: string, points: number, answer: string): LogistiqueDocumentQuestion {
  return { prompt: normal, wording: { normal, falc }, points, answer }
}

export const ancienneBanqueAppel: LogistiqueUnit = {
  id: 'log-206-cas-appel-fournisseur-pdf-2091-v080', module: '206', revision: 'ancienne-banque-v080',
  kind: 'situation', approvedFor: deuxDiplomes,
  prompt: fournisseur, wording: { normal: fournisseur, falc: 'Vous êtes en stage. Vous attendez une commande. Vous appelez le fournisseur pour savoir quand elle va arriver.' },
  answer: '',
  table: {
    presentation: 'cas-mixte', title: 'Suivre une commande au téléphone', supportOnce: true,
    headers: ['Votre rôle', 'But de l’appel'],
    rows: [['Employé au service des achats', 'Obtenir une date de livraison confirmée']],
    questions: [
      echange('Ouvrez l’appel en posant une question fermée sur l’expédition de la commande.',
        'Au début de l’appel, posez une question sur l’envoi. Le fournisseur doit pouvoir répondre par oui ou par non.',
        1, 'Par exemple : « Avez-vous déjà expédié notre commande ? »'),
      echange('Analysez la phrase « Quand la marchandise promise arrivera-t-elle enfin ? » selon les quatre faces du message : contenu factuel, expression de soi, relation et appel.',
        'Vous dites : « Quand la marchandise promise arrivera-t-elle enfin ? » Trouvez quatre choses dans ce message : l’information demandée, votre besoin, ce que votre ton peut faire sentir au fournisseur et l’action que vous attendez.',
        4, 'Fait : vous demandez une date d’arrivée. Expression de soi : vous avez besoin de la marchandise rapidement. Relation : le mot « enfin » peut être perçu comme un reproche. Appel : vous attendez une réponse ou une livraison rapide.'),
      echange('Que signifie une information implicite ? Relevez un exemple possible dans votre phrase.',
        'Dans votre phrase, une idée peut être comprise même si vous ne la dites pas directement. Quel mot décrit cette idée ? Donnez un exemple.',
        2, 'C’est une idée sous-entendue. Avec « enfin », le fournisseur peut comprendre que vous estimez l’attente trop longue.'),
      {
        ...echange('Le fournisseur hésite. Quel est l’effet de votre proposition « Pouvez-vous décider tout de suite ? Sinon la marchandise ne sera peut-être plus disponible demain. »',
          'Le fournisseur hésite. Vous demandez une réponse immédiate en disant qu’il pourrait ne plus y avoir de marchandise demain. Quel effet cette phrase peut-elle avoir ?',
          1, 'Elle crée une pression en faisant craindre une perte de disponibilité.'),
        kind: 'choix',
        options: ['Elle donne une date exacte.', 'Elle crée une pression en faisant craindre une perte de disponibilité.', 'Elle demande simplement de répéter un numéro.'],
      },
      echange('Avant de conclure, citez quatre paramètres de la voix qui peuvent influencer la compréhension ou la relation au téléphone.',
        'Avant de finir l’appel, pensez à votre voix. Donnez quatre choses qui peuvent changer la façon dont le fournisseur vous entend.',
        2, 'Le volume, le débit, l’intonation et la tonalité de la voix.'),
    ],
  },
}
