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
    id:'accord-physique',title:'La description physique et l’accord des adjectifs',
    image:'/lib/images/grammaire/fle/lexique/modele-12',alt:'Sarah, cheveux longs et blonds, yeux verts.',
    scene:['Comment est Sarah ?','Elle [est grande].','Elle [a les cheveux longs].','Elle [a les yeux verts].'],
    rule:'[Être + adjectif] décrit la personne. Avec [avoir + nom + adjectif], je décris ses cheveux ou ses yeux.',
    head:['Je décris la personne','Je décris ses cheveux ou ses yeux'],
    rows:[
      ['Il est [grand].','Il a les cheveux [courts].'],
      ['Elle est [grande].','Elle a les yeux [bleus].'],
      ['Ils sont [petits].','Ils ont les cheveux [bruns].'],
      ['Elles sont [petites].','Elles ont les yeux [verts].'],
    ],
    change:'Je cherche le mot qui donne l’accord',why:'Au féminin, j’ajoute souvent un e. Au pluriel, j’ajoute souvent un s.',
    pairs:[['Il est grand.','Elle est grand[e].'],['Elle est grande.','Elles sont grande[s].'],['Il a les cheveux longs.','Elle a les cheveux longs.']],
    remember:'[Les cheveux] et [les yeux] sont masculins pluriels, même pour une femme. Sarah a les yeux [verts].',
  },
  caractere:{
    id:'accord-caractere',title:'Le caractère et l’accord des adjectifs',
    image:'/lib/images/grammaire/fle/lexique/gentil',alt:'Un homme aide une dame à porter ses courses.',
    scene:['Comment est ton voisin ?','Il [est gentil]. Il m’aide.','Et ses filles ?','Elles [sont gentilles] aussi.'],
    rule:'Je décris le caractère avec [être + adjectif]. J’accorde l’adjectif avec la personne ou le groupe.',
    head:['Une personne','Plusieurs personnes'],
    rows:[
      ['Il est patient.','Ils sont patient[s].'],
      ['Elle est patient[e].','Elles sont patient[es].'],
      ['Il est timide.','Elles sont timide[s].'],
      ['Il est joyeux.','Ils sont [joyeux].'],
    ],
    change:'Je forme le féminin',why:'Souvent, j’ajoute un e. Certains adjectifs changent de fin.',
    pairs:[['Il est gentil.','Elle est genti[lle].'],['Il est nerveux.','Elle est nerve[use].'],['Il est doux.','Elle est dou[ce].']],
    remember:'[Calme] garde la même forme au féminin. Au pluriel, je dis « elles sont [calmes] ». Un x reste un x dans « ils sont [doux] ».',
  },
}
