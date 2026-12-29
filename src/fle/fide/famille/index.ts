import type { Twist } from '../imprevus'
import type { Workshop } from '../workshop'
import { voisin } from './voisin'
import { sortie } from './sortie'
import { album } from './album'
import { affaires } from './affaires'
import { accueilfrere } from './accueilfrere'

export const famille = {voisin, sortie, album, affaires, accueilfrere}

// L’imprévu initial reste celui du plan de la deuxième séance.
function initial(label:string, {twistFor='B',twist,outcome}:Workshop):Twist {
  return {label,twistFor,twist,outcome}
}

export const familleTwists:Record<keyof typeof famille,[Twist,Twist,Twist]> = {
  voisin:[
    initial('Le goûter change de lieu',voisin),
    {
      label:'Un lien mal compris',twistFor:'B',
      twist:'Vous pensez que Mina est la sœur d’Inès. Vérifiez le lien avant de la saluer.',
      outcome:'Mina, c’est votre sœur ? — Non, c’est ma mère. — Enchanté, Mina !',
    },
    {
      label:'Un seul parent au goûter',twistFor:'A',
      twist:'Votre père doit repartir à 16 h 15. Votre mère reste jusqu’à 17 h. Dites à Marc qui il peut rencontrer à 16 h 30.',
      outcome:'Mon père part plus tôt. À 16 h 30, je vous présente ma mère Mina.',
    },
  ],
  sortie:[
    initial('Un quart ou une demie',sortie),
    {
      label:'Eva est en retard',twistFor:'A',
      twist:'Eva peut venir seulement à 16 h 45. Vérifiez cette heure avec Luc. Faites corriger le formulaire avant de le signer.',
      outcome:'Ma sœur vient à 16 h 45. C’est possible ? — Oui. Notez 16 h 45 avant de signer.',
    },
    {
      label:'La porte verte est fermée',twistFor:'B',
      twist:'La sortie se fait par la porte bleue. Demandez à Nora de prévenir sa sœur et de répéter le lieu.',
      outcome:'La porte bleue à 16 h 15, c’est bien ça ? Je préviens ma sœur.',
    },
  ],
  album:[
    initial('Une seule ligne',album),
    {
      label:'Une date mal lue',twistFor:'B',
      twist:'Vous pensez avoir entendu 2002. Proposez la photo A. Vérifiez l’année avant de sortir la colle.',
      outcome:'Non, la photo du lac en 2012. — Alors, c’est la photo C.',
    },
    {
      label:'Les prénoms restent privés',twistFor:'A',
      twist:'Vos parents préfèrent une légende sans leurs prénoms. Dites-le à Paul. Gardez les liens, les positions, le lieu et l’année.',
      outcome:'Ma mère à gauche et mon père à droite. Au lac en 2012.',
    },
  ],
  affaires:[
    initial('Deux prénoms proches',affaires),
    {
      label:'La poche est cachée',twistFor:'A',
      twist:'Vous ne voyez pas la poche du sac. Demandez à Zoé de tourner le sac. Attendez de voir le dessin avant de répondre.',
      outcome:'Pouvez-vous tourner le sac ? — Voici la poche. — Oui, je vois l’étoile ! C’est le sac de ma sœur.',
    },
    {
      label:'Un seul objet disponible',twistFor:'B',
      twist:'Le sac C est ici. La casquette B sera au guichet demain à 9 h. Dites à Malik ce qu’il peut prendre maintenant et faites confirmer le retour.',
      outcome:'Je prends le sac de ma sœur. Je reviens demain à 9 h pour la casquette de mon frère.',
    },
  ],
  accueilfrere:[
    initial('Le train est en retard',accueilfrere),
    {
      label:'Changement de vêtement',twistFor:'A',
      twist:'Tom a rangé sa veste. Il porte un pull rouge et garde sa valise bleue. Prévenez Claire et faites répéter les deux indices.',
      outcome:'Mon frère a un pull rouge. — Un pull rouge et une valise bleue, c’est bien ça ?',
    },
    {
      label:'Deux horloges',twistFor:'B',
      twist:'Il y a deux grandes horloges dans la gare. Proposez celle du hall, près du kiosque. Demandez à Lina de préciser le lieu à Tom.',
      outcome:'Tu l’attends dans le hall, près du kiosque. Je le dis à mon frère.',
    },
  ],
}
