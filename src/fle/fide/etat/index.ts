import type { Twist } from '../imprevus'
import type { Workshop } from '../workshop'
import { commune } from './commune'
import { assurance } from './assurance'
import { profils } from './profils'
import { foyer } from './foyer'

export const etat = { commune, assurance, profils, foyer }

function initial(label:string, {twistFor='B',twist,outcome}:Workshop):Twist {
  return {label,twistFor,twist,outcome}
}

export const etatTwists:Record<keyof typeof etat,[Twist,Twist,Twist]> = {
  commune:[
    initial('Huit ou dix-huit ans ?',commune),
    {
      label:'Plus de fiches en papier', twistFor:'B',
      twist:'Vous n’avez plus de fiches en papier. Proposez de remplir la fiche sur votre écran avec Lina. Relisez les réponses ensemble.',
      outcome:'Oui, merci. Vous avez bien noté « divorcée » et un enfant de huit ans ?',
    },
    {
      label:'Une autre adulte à la maison', twistFor:'A',
      twist:'Votre sœur vient aussi habiter chez vous. Elle a 25 ans. Demandez si elle peut figurer sur la même fiche que votre fils.',
      outcome:'Votre sœur est adulte. Il lui faut sa propre fiche. Votre fils reste sur la vôtre.',
    },
  ],
  assurance:[
    initial('Espace client fermé',assurance),
    {
      label:'Numéro inversé', twistFor:'B',
      twist:'Vous avez noté le contrat 24. Relisez ce numéro à Hugo. Vérifiez chaque chiffre avant de confirmer.',
      outcome:'C’est le 42. D’abord le quatre, puis le deux. — Le 42, merci.',
    },
    {
      label:'Un seul ordinateur', twistFor:'A',
      twist:'L’ordinateur est pris. Vous devez écrire ce matin. Vous avez trouvé un timbre. Demandez une autre solution.',
      outcome:'Vous pouvez envoyer une lettre ce matin. Indiquez le contrat 42 et votre mariage du 12 mai.',
    },
  ],
  profils:[
    initial('Une enfant malade',profils),
    {
      label:'Un fils ou deux ?', twistFor:'B',
      twist:'Vous entendez mal Maya. Demandez si Rémi vient avec un seul fils ou avec les deux. Faites confirmer le nombre de places.',
      outcome:'Ses deux fils viennent. Ça fait trois places pour eux. — D’accord, cinq en tout.',
    },
    {
      label:'Quatre places samedi', twistFor:'B',
      twist:'Il ne reste que quatre places samedi et cinq dimanche. Les familles veulent skier ensemble. Proposez un jour à Maya.',
      outcome:'Samedi, il manque une place. On essaie dimanche ? — Je demande aux familles avant de réserver.',
    },
  ],
  foyer:[
    initial('Plus de petits paniers',foyer),
    {
      label:'Qui vient en visite ?', twistFor:'B',
      twist:'Vous pensez que les deux enfants vivent chez Sami. Proposez un panier pour trois. Vérifiez qui habite chez lui.',
      outcome:'Mon fils habite chez sa mère. Il vient en visite. — D’accord. Un petit panier pour deux.',
    },
    {
      label:'Un voisin vient chercher le panier', twistFor:'A',
      twist:'Vous devez partir avec votre fille. Votre voisin peut prendre le panier pour vous. Dites à Rose quoi lui donner et pour combien de personnes.',
      outcome:'Un petit panier pour ma fille et moi, s’il vous plaît. Mon voisin vient le chercher pour nous deux.',
    },
  ],
}
