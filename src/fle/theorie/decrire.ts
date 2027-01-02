import type { Notion } from './model'

// Une seule fiche par sous-thème. Les identifiants des anciennes fiches sont
// résolus séparément pour les sélections enregistrées.
export const decrire:Record<string,Notion>={
  descriptionLieu:{
    id:'nommer-ou-decrire',title:'C’est ou il y a ?',
    image:'/lib/images/maths/reperage/positions/gauche',alt:'Un canari à gauche de la cage.',
    scene:['Qu’est-ce que c’est ?','[C’est] une cage.','Que vois-tu à gauche de la cage ?','[Il y a] un canari.'],
    rule:'Je dis [c’est] pour donner un nom. Je dis [il y a] pour dire ce que je vois dans un lieu.',
    head:['La question','Ma réponse'],
    rows:[
      ['Qu’est-ce que c’est ?','[C’est] une pomme.'],
      ['Qui est-ce ?','[C’est] ma voisine.'],
      ['Que vois-tu sur la table ?','[Il y a] une assiette.'],
      ['Que vois-tu dans le panier ?','[Il y a] deux poires.'],
    ],
    change:'Je décris la même scène',why:'Pour montrer un objet, je le nomme. Pour décrire la scène, je précise le lieu.',
    pairs:[['[C’est] une banane.','[Il y a] une banane à gauche de la pomme.'],['[C’est] un sac.','[Il y a] un sac sous le banc.']],
    remember:'Un ou plusieurs objets, [il y a] ne change pas. Dans la boîte, [il y a] trois clés.',
  },
  portrait:{
    id:'accord-physique',title:'L’accord de l’adjectif avec être et avoir',
    image:'/lib/images/grammaire/fle/physique/boucles',alt:'Lina a les cheveux bouclés.',
    scene:['[Lina] est [grande].','Elle a les [cheveux] [bouclés].'],
    rule:'Avec [être], l’adjectif décrit le [sujet]. Il prend son genre et son nombre.',
    head:['Être + adjectif','Accord avec le sujet'],
    rows:[
      ['[Il] est grand.','masculin singulier'],
      ['[Elle] est grand[e].','féminin singulier'],
      ['[Ils] sont grand[s].','masculin pluriel'],
      ['[Elles] sont grand[es].','féminin pluriel'],
    ],
    change:'Avec avoir, je regarde le nom',
    why:'Avec [avoir], j’accorde l’adjectif avec le [nom] qu’il décrit.',
    pairs:[
      ['Elle a les [cheveux] long[s].','Elles ont les [cheveux] long[s].'],
      ['Il a une [barbe] court[e].','Ils ont une [barbe] court[e].'],
      ['Il a les [yeux] clair[s].','Elle a les [yeux] clair[s].'],
    ],
    remember:'[Elle] est grand[e]. Elle a les [cheveux] long[s]. Le sujet est féminin singulier et le nom « cheveux » est masculin pluriel.',
  },
  caractere:{
    id:'accord-caractere',title:'Le caractère et l’accord des adjectifs',
    image:'/lib/images/grammaire/fle/lexique/gentil',alt:'Un homme aide une dame à porter ses courses.',
    scene:['Comment est ton voisin ?','Il m’aide souvent. Il [est gentil].','Et ses filles ?','Elles [sont gentilles] aussi.'],
    rule:'Avec [être], j’accorde l’adjectif avec le sujet.',
    head:['Une personne','Plusieurs personnes'],
    rows:[
      ['Il est patient.','Ils sont patient[s].'],
      ['Elle est patient[e].','Elles sont patient[es].'],
      ['Elle est calme.','Elles sont calme[s].'],
      ['Il est joyeux.','Ils sont [joyeux].'],
    ],
    change:'Je forme le féminin',why:'Souvent, j’ajoute un e. Certains adjectifs changent de fin.',
    pairs:[['Il est gentil.','Elle est genti[lle].'],['Il est nerveux.','Elle est nerve[use].'],['Il est doux.','Elle est dou[ce].']],
    remember:'Elle est [calme]. Elles sont [calmes]. Il est [doux]. Ils sont [doux].',
  },
}
