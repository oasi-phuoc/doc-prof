import type { Twist } from '../imprevus'
import type { Workshop } from '../workshop'
import { grandsparents } from './grandsparents'
import { arbre } from './arbre'
import { mariage } from './mariage'
import { urgence } from './urgence'
import { souvenir } from './souvenir'

export const parente = {grandsparents, arbre, mariage, urgence, souvenir}

function initial(label:string, {twistFor='B',twist,outcome}:Workshop):Twist {
  return {label,twistFor,twist,outcome}
}

export const parenteTwists:Record<keyof typeof parente,[Twist,Twist,Twist]> = {
  grandsparents:[
    initial('Papi arrive plus tard',grandsparents),
    {
      label:'Départ ou arrivée ?',twistFor:'B',
      twist:'Vous pensez que le train part à 14 h. Demandez à Nora de vérifier avec vous. Redites les deux heures.',
      outcome:'À 14 h, on arrive. On part à 13 h 45. — D’accord, départ à 13 h 45 et arrivée à 14 h.',
    },
    {
      label:'Deux sorties à la gare',twistFor:'A',
      twist:'Il y a deux sorties. Papi attend près du parc. Sami pense sortir côté lac. Précisez la sortie et vérifiez l’heure.',
      outcome:'On sort côté parc, à 14 h. C’est bien là que Papi nous attend ?',
    },
  ],
  arbre:[
    initial('Sœur ou mère ?',arbre),
    {
      label:'Un portrait manque',twistFor:'A',
      twist:'La photo d’Eva manque. Demandez à Ali comment garder une place pour elle et quoi écrire.',
      outcome:'On laisse une place sous Emma, à côté d’Ali. On écrit « Eva ».',
    },
    {
      label:'Deux enfants, une case',twistFor:'B',
      twist:'Il reste une seule case sous Emma pour les deux enfants. Proposez une façon de garder les deux prénoms au bon endroit.',
      outcome:'On partage la case en deux. On écrit Ali et Eva sous Emma.',
    },
  ],
  mariage:[
    initial('Un cousin ou un oncle ?',mariage),
    {
      label:'Le jardin est fermé',twistFor:'B',
      twist:'Les photos ont lieu dans la salle, aux mêmes heures. Demandez à Eva de rappeler les deux premiers invités.',
      outcome:'Jeanne, Omar, venez dans la salle pour la photo de 15 h avec les mariés !',
    },
    {
      label:'Un cousin part tôt aussi',twistFor:'A',
      twist:'Hugo part avec Jeanne et Omar. La première photo est pour deux invités. Demandez une photo de plus à 15 h 05.',
      outcome:'On garde Jeanne et Omar à 15 h. On peut faire la photo des cousins à 15 h 05 ? — Oui, avant le bus.',
    },
  ],
  urgence:[
    initial('Tom pour les deux enfants ?',urgence),
    {
      label:'Emma travaille ce mercredi',twistFor:'A',
      twist:'Emma ne peut pas répondre ce mercredi. Demandez à Paul qui reste sur la fiche de Noé après vous. Confirmez ce choix.',
      outcome:'Il reste Rose, sa grand-mère. — Oui, si je ne réponds pas, appelez Rose pour Noé.',
    },
    {
      label:'Deux groupes changent d’heure',twistFor:'B',
      twist:'Prévoyez le cas où les deux groupes terminent plus tôt. Si Lina et Tom ne répondent pas, qui appeler pour Léa ? Et pour Noé ?',
      outcome:'Pour Léa, après Tom, appelez Rose. Pour Noé, après moi, appelez Emma.',
    },
  ],
  souvenir:[
    initial('Nyon ou Lyon ?',souvenir),
    {
      label:'Le téléphone ne marche plus',twistFor:'A',
      twist:'Vous ne pouvez pas enregistrer maintenant. Dites la légende à André. Demandez-lui de la redire pour vérifier les prénoms.',
      outcome:'Tu peux redire les deux prénoms ? — À gauche, Anne, et à droite, Rose. On enregistrera plus tard.',
    },
    {
      label:'Une seule phrase',twistFor:'B',
      twist:'La fin du message manque. Proposez à Inès de tout dire en une phrase. Gardez la saison, la ville et les deux personnes.',
      outcome:'À Nyon en été, voici ma mère Anne à gauche et ma tante Rose à droite.',
    },
  ],
}
