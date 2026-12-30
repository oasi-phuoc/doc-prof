import {makeBank, type ExerciseCase} from '../model'

// Un mot isolé ne suffit pas pour reconstituer le portrait. Le détail
// demandé indique s’il faut dessiner une ou deux parties du visage.
const formes = {
  oeil:['l’œil','le œil','les œil','œil','singulier'],
  yeux:['les yeux','les œils','les œil','œil','pluriel'],
  oreille:['l’oreille','la oreille','les oreille','oreille','singulier'],
  oreilles:['les oreilles','les oreille','l’oreilles','oreille','pluriel'],
  nez:['le nez','la nez','l’nez','nez','masculin singulier'],
  bouche:['la bouche','le bouche','l’bouche','bouche','féminin singulier'],
  menton:['le menton','la menton','les menton','menton','masculin singulier'],
  joue:['la joue','le joue','l’joue','joue','féminin singulier'],
  joues:['les joues','les joue','la joues','joue','pluriel'],
  cheveux:['les cheveux','les cheveus','le cheveux','cheveu','pluriel'],
  moustache:['la moustache','le moustache','les moustache','moustache','féminin singulier'],
  barbe:['la barbe','le barbe','les barbe','barbe','féminin singulier'],
  chignon:['le chignon','la chignon','les chignon','chignon','masculin singulier'],
}
const details:[keyof typeof formes,string,string][]=[
  ['yeux','Dessinez deux cercles pour voir.','Je dessine … au milieu du visage.'],
  ['nez','Le modèle sent une fleur.','La fille touche … avec une rose.'],
  ['bouche','Sous le nez, un sourire.','Le peintre trace … avec un crayon rouge.'],
  ['oreille','À droite, une seule boucle.','La boucle décore … droite.'],
  ['menton','Un point sous la bouche.','Le garçon pose … sur sa main.'],
  ['cheveux','Des mèches brunes sous un bonnet.','Je colorie … en brun.'],
  ['oeil','La paupière gauche se ferme sur la photo.','Mon frère ferme … gauche.'],
  ['joues','Deux taches de couleur après la course.','La sportive a … rouges.'],
  ['moustache','Un trait noir entre le nez et la bouche.','On ajoute … du monsieur.'],
  ['oreilles','Deux grandes oreilles de lapin.','Tu découpes … dans du papier blanc.'],
  ['barbe','Des poils blancs sur le menton.','Le coiffeur coupe … de mon grand-père.'],
  ['joue','Un baiser à droite.','Le bébé tend … droite à sa mère.'],
  ['chignon','La coiffure est en forme de boule.','La danseuse défait … après le spectacle.'],
  ['yeux','Les lunettes cachent deux yeux.','Les verres noirs cachent … du conducteur.'],
  ['bouche','Pendant le repas, les lèvres restent fermées.','Nous gardons … fermée pour manger.'],
  ['oreilles','Le vent souffle des deux côtés.','Mon bonnet couvre … en hiver.'],
  ['nez','Une seule partie pour respirer et sentir.','Le clown porte une boule sur ….'],
  ['oeil','Le pirate porte un carré noir à droite.','Un tissu noir protège … droit.'],
  ['joue','Une étoile peinte à gauche.','Je colle une étoile sur … gauche.'],
  ['cheveux','De longues mèches au vent.','Le vent soulève … de la cycliste.'],
  ['menton','Sous le sourire, une petite marque.','Tu vois un point sur ….'],
  ['moustache','Le héros porte des poils au-dessus des lèvres.','L’acteur enlève … après la pièce.'],
  ['barbe','Sur la photo, le bas du visage est gris.','Mon père montre … grise de notre voisin.'],
  ['yeux','Le matin, les deux paupières se lèvent.','Ma sœur ouvre … au réveil.'],
  ['oreille','Au téléphone, le côté gauche.','Elle place le téléphone contre … gauche.'],
  ['chignon','Une épingle tient les cheveux relevés.','Vous fixez … avec une épingle.'],
  ['joues','Le musicien souffle très fort.','Le trompettiste gonfle … avant la première note.'],
  ['bouche','Le dentiste demande de voir les dents.','Le patient ouvre … très grand.'],
  ['nez','Un nez très long sur le dessin.','Noé raccourcit … avec sa gomme.'],
  ['cheveux','Des boucles mouillées après la piscine.','La nageuse sèche … avec une serviette.'],
  ['oreilles','Le casque a deux écouteurs.','Nous plaçons le casque sur ….'],
  ['oeil','La photographe vise du côté droit.','Elle regarde dans l’appareil avec … droit.'],
  ['menton','Sur le dessin, la tête est trop basse.','Le modèle lève … pour la photo.'],
  ['joue','Une larme sur un côté du visage.','Une larme coule sur … du bébé.'],
  ['yeux','Deux petits points bleus sur le masque.','On fait deux trous pour ….'],
  ['moustache','Au-dessus de la bouche, une fausse moustache.','Je colle … sur le masque.'],
  ['bouche','On demande le silence en classe.','La maman pose un doigt devant ….'],
  ['oreille','Une fleur sur le côté droit du visage.','Le modèle glisse une fleur derrière … droite.'],
  ['cheveux','Plusieurs mèches devant le front.','La coiffeuse attache … avec un ruban.'],
  ['nez','Un rhume et un mouchoir.','Je me mouche quand j’ai … bouché.'],
  ['barbe','Sous la bouche, le père porte une barbe noire.','L’enfant dessine … de son père.'],
  ['joues','Du savon des deux côtés du visage.','Après le jeu, tu te laves ….'],
  ['yeux','Deux yeux fermés pour la surprise.','Les enfants se cachent … avec les mains.'],
  ['chignon','Une couronne autour des cheveux relevés.','Les fleurs entourent … de la mariée.'],
  ['oreilles','Deux anneaux sur le portrait.','Les cheveux courts laissent voir ….'],
  ['menton','Le foulard remonte sous la bouche.','Le foulard cache seulement ….'],
  ['oeil','Le médecin examine le côté gauche.','Le médecin éclaire … gauche avec une lampe.'],
  ['nez','Les lunettes glissent lentement.','Le monsieur remonte ses lunettes sur ….'],
  ['bouche','La chanteuse articule chaque mot.','On voit bien … de la chanteuse.'],
  ['joue','Une petite marque d’un côté.','Ma cousine a un grain de beauté sur … droite.'],
]
export const visage = makeBank('monVisage',
  'Dites le nez et la bouche. Devant une voyelle, dites l’œil ou l’oreille. Au pluriel, dites les yeux et les oreilles.',
  'Écrivez une phrase avec le, la, l’ ou les et le nom indiqué.',
  details.map(([key,context,phrase]):ExerciseCase=>{
    const [answer,a,b,name,form]=formes[key]
    const hint=name+' · '+form
    const marked=phrase.replace('…','['+answer+']')
    const change='Écrivez le nom au '+(form==='pluriel' ? 'pluriel' : 'singulier')+' avec le, la, l’ ou les.'
    const source=phrase.replace('…','('+name+')')
    const reason=key==='yeux'?'Le pluriel d’un œil est « les yeux ».'
      : key==='cheveux'?'Le pluriel de cheveu se termine par x. Dites « les cheveux ».'
      : form==='pluriel'?'Utilisez les et ajoutez un s à « '+name+' ».'
      : answer.startsWith('l’')?'Devant cette voyelle, écrivez l’ et le nom sans espace.'
      : 'Au '+form+', on écrit « '+answer+' ».'
    return [context+' Mot · '+hint+'. Que pouvez-vous dire ?',marked,a,b,source,change,hint,reason]
  }),2)
