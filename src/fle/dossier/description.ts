import type { Lesson } from './debut'
import type { Text } from './ecrits'

export const descriptionLessons:Record<'descriptionLieu'|'caractere',Lesson>={
  descriptionLieu:{
    title:'La description du lieu', heading:'C’est, ce sont ou il y a ?',
    goal:'Je peux présenter une ou plusieurs personnes ou choses et dire ce que je vois dans un lieu.',
    situation:'À la maison, la cage est ouverte. Vous aidez votre amie à retrouver son oiseau.',
    material:'Placer des fruits dans une corbeille. Montrer un fruit, puis deux fruits. Demander ce que l’on voit à côté.',
    rule:'Je présente avec « c’est » au singulier et « ce sont » au pluriel. Je dis ce que je vois dans un lieu avec « il y a ».',
    phrases:[['Je nomme un objet.','C’est une cage.'],['Je présente une personne.','C’est ma sœur.'],['Je présente deux personnes.','Ce sont mes parents.'],['Je décris un lieu.','Il y a un canari à gauche de la cage.']],
    exercises:[['… une cage.', 'C’est','Ce sont'],['… deux oiseaux dans la cage.','Il y a','C’est'],['… mes voisins.','Ce sont','C’est'],['Sous la table, … un sac.','il y a','ce sont'],['… une banane.','C’est','Ce sont'],['… une fontaine à droite du banc.','Il y a','Ce sont']],
    practice:[['… les oiseaux de Sami.','Ce sont les oiseaux de Sami.'],['… un canari entre les deux cages.','Il y a un canari entre les deux cages.']],
    roles:['Vous cherchez votre oiseau. Demandez ce que votre amie voit sous la table.','Vous voyez un oiseau à côté d’un sac. Aidez votre amie à le retrouver.'],
    example:'C’est une cage. Il y a un canari à gauche de la cage.',
    dialogue:['Que vois-tu sous la table ?','Il y a un sac.','Et à droite du sac ?','Il y a un oiseau jaune.','C’est mon canari !'],
    check:['Je choisis entre c’est et ce sont.','Je distingue la gauche et la droite.','Je décris une scène avec il y a.'],
    transfer:'Montrez un objet de la classe. Dites son nom, puis décrivez ce que vous voyez à côté.',
    model:'C’est un bureau. Il y a une chaise devant le bureau.',
  },
  caractere:{
    title:'Le caractère', heading:'Le caractère et l’accord des adjectifs',
    goal:'Je peux décrire le caractère d’une personne.',
    situation:'Vous cherchez un camarade pour travailler à deux. Vous expliquez votre choix.',
    material:'Faire jouer deux façons d’attendre son tour. Partir des actions, sans juger les élèves.',
    rule:'J’accorde l’adjectif avec la personne ou le groupe. Il est patient. Elle est patiente. Elles sont patientes.',
    phrases:[['Comment est Sami ?','Il est calme.'],['Comment est Lina ?','Elle est patiente.'],['Comment sont tes amies ?','Elles sont gentilles.'],['Et toi ?','Je suis timide.']],
    exercises:[['Lina est …','patiente','patient'],['Sami est …','gentil','gentille'],['Les deux filles sont …','calmes','calme'],['Ma sœur est …','joyeuse','joyeux'],['Mes amis sont …','gentils','gentil'],['Nos voisines sont …','polies','polis']],
    practice:[['Il aide ses amis. Il est…','gentil.'],['Elle attend sans se fâcher. Elle est…','patiente.']],
    roles:['Vous cherchez un partenaire pour lire. Expliquez que vous avez besoin de temps.','Présentez une personne patiente. Donnez un exemple de ce qu’elle fait.'],
    example:'Lina est patiente. Elle attend quand je cherche un mot.',
    dialogue:['Avec qui veux-tu lire ?','Avec Lina.','Pourquoi ?','Elle est patiente. Elle me laisse le temps de lire.','Oui, elle est très gentille.'],
    check:['Je nomme une qualité.','J’accorde l’adjectif avec la personne.','Je donne un exemple pour expliquer mon choix.'],
    transfer:'Présentez une personne que vous connaissez. Donnez une qualité et un exemple.',
    model:'Sami est gentil. Il aide les nouveaux élèves. Il est patient.',
  },
}
export const descriptionTexts:Record<keyof typeof descriptionLessons,[Text,Text]>={
  descriptionLieu:[
    ['Un mot de Léa','La cage est sur la table. Il y a des graines dans le sac, à gauche de la cage. Merci de nourrir mon oiseau !',[['Où est la cage ?','Sur la table.'],['Où est le sac ?','À gauche de la cage.'],['Que demande Léa ?','De nourrir son oiseau.']],'Dites à Léa où vous avez posé le sac.','Bonjour Léa, le sac est maintenant sous la table.'],
    ['La clé de la maison','Devant la porte, il y a deux pots. La clé est sous le petit pot, à droite. Après la visite, laisse la clé dans la boîte aux lettres.',[['Combien de pots y a-t-il ?','Deux.'],['Où est la clé au début ?','Sous le petit pot.'],['Où laisser la clé ?','Dans la boîte aux lettres.']],'Indiquez où trouver la clé et où la laisser.','La clé est sous le petit pot. Après la visite, laisse-la dans la boîte aux lettres.'],
  ],
  caractere:[
    ['Un binôme','Je lis avec Sami. Il est patient. Il attend quand je cherche un mot. Il est aussi très gentil. Il me prête ses livres.',[['Qui lit avec moi ?','Sami.'],['Pourquoi est-il patient ?','Il attend.'],['Que prête Sami ?','Ses livres.']],'Présentez un camarade de classe.','Nina est gentille. Elle me prête ses notes.'],
    ['Le groupe de lecture','Lina est timide. Elle préfère lire à deux. Nora a de la patience. Elle aide Lina à lire les mots longs. Ensemble, elles préparent un texte pour la classe.',[['Qui est timide ?','Lina.'],['Comment Nora aide-t-elle Lina ?','Elle aide à lire les mots longs.'],['Que préparent-elles ?','Un texte.']],'Écrivez à Nora pour la remercier. Expliquez pourquoi vous aimez lire avec elle.','Merci Nora. Tu es patiente. Tu me laisses du temps pour lire.'],
  ],
}
