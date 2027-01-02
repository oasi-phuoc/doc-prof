import type { Notion } from './model'

// Une seule fiche par sous-thème. Les identifiants des anciennes fiches sont
// résolus séparément pour les sélections enregistrées.
export const decrire:Record<string,Notion>={
  descriptionLieu:{
    id:'nommer-ou-decrire',title:'C’est, ce sont ou il y a ?',
    image:'/lib/images/grammaire/fle/parcours/a2-mot-banane',alt:'Une banane.',
    scene:['[C’est] une banane.','[Ce sont] des bananes.','[Il y a] une banane à gauche de la pomme.'],
    rule:'Je présente une personne ou une chose avec [c’est]. Au pluriel, je dis [ce sont]. Avec [il y a], je dis ce que je vois dans un lieu.',
    head:['Je présente ou je décris','Mon exemple'],
    rows:[
      ['Je présente une personne.','[C’est] ma sœur.'],
      ['Je présente deux personnes.','[Ce sont] mes parents.'],
      ['Je nomme un objet.','[C’est] un téléphone.'],
      ['Je nomme plusieurs objets.','[Ce sont] des clés.'],
      ['Je décris un lieu.','[Il y a] une pomme sur la table.'],
    ],
    change:'Du singulier au pluriel',
    why:'[C’est] devient [ce sont]. [Il y a] ne change pas.',
    pairs:[
      ['[C’est] une école.','[Ce sont] deux écoles.'],
      ['[Il y a] une chaise ici.','[Il y a] deux chaises ici.'],
    ],
    remember:'Je présente avec [c’est] ou [ce sont]. Je dis ce que je vois avec [il y a]. Pour donner mon avis, je peux dire « [C’est] magnifique ! ».',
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
