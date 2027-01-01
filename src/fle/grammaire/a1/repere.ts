import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Les cartes montrent le repère avec le canari de la théorie.
// Le dialogue réemploie la même position dans un lieu différent.
const indices=lines(`
à gauche de/Où est le sac de sport/Il est/à gauche de la porte
à droite de/Et cette entrée à droite du kiosque, qu’est-ce que c’est/C’est/la sortie du métro
dans/Que vois-tu dans le carton/Il y a/deux livres et un crayon dans le carton
sur/Où sont les lunettes de Paul/Elles sont/sur le journal du matin
sous/Et ces objets sous le banc, qu’est-ce que c’est/Ce sont/les chaussures de Léa
au-dessus de/Où est la photo du mariage/Elle est/au-dessus du canapé vert
au-dessous de/Où sont les tiroirs de la cuisine/Ils sont/au-dessous de la plaque de cuisson
devant/Que remarques-tu devant le cinéma/Il y a/une file de personnes devant le cinéma
derrière/Où est la petite souris/Elle est/derrière le pot de fleurs
entre/Quel est ce bâtiment entre les hôtels/C’est/le musée du village
à côté de/Où sont les vélos rouges/Ils sont/à côté de la gare
en haut/Qu’est-ce que tu vois en haut de la page/Il y a/un titre en haut de la page
en bas/Où est le nom de la rue/Il est/en bas du plan
ici/Qui sont ces deux personnes ici/Ce sont/mes voisins du deuxième étage
là-bas/Où sont les caisses du magasin/Elles sont/là-bas près du café
à gauche de/Qu’est-ce que tu vois à gauche de la maison/Il y a/un petit jardin à gauche de la maison
à droite de/Où est la boulangerie/Elle est/à droite de la pharmacie
dans/Et ces papiers dans ton sac, c’est quoi/Ce sont/mes billets de train
sur/Quel est ce dessin sur le mur/C’est/le plan de notre quartier
sous/Où est le chat de ta sœur/Il est/sous la table du salon
au-dessus de/Que vois-tu au-dessus de la rivière/Il y a/un pont au-dessus de la rivière
au-dessous de/Où sont les fiches bleues/Elles sont/au-dessous des chemises rouges
devant/Où sont les taxis de la gare/Ils sont/devant la grande horloge
derrière/Quelle est cette pièce derrière la cuisine/C’est/la salle à manger
entre/Où se trouve votre voiture/Elle est/entre deux camions blancs
à côté de/Qu’est-ce que tu trouves à côté du lit/Il y a/un verre d’eau à côté du lit
en haut/Qui sont ces femmes en haut de la photo/Ce sont/les joueuses de mon équipe
en bas/Où est le garage de l’immeuble/Il est/en bas de la rampe
ici/Quel est cet objet ici sur le bureau/C’est/mon téléphone de travail
là-bas/Que vois-tu là-bas sur le lac/Il y a/trois bateaux là-bas sur le lac
à gauche de/Où sont les vestiaires des joueurs/Ils sont/à gauche de la piscine
à droite de/Quels sont ces deux commerces à droite de la banque/Ce sont/un café et une librairie
dans/Où est la lettre du médecin/Elle est/dans la poche du manteau
sur/Que remarques-tu sur cette étagère/Il y a/des tasses en verre sur cette étagère
sous/Où sont les balles de tennis/Elles sont/sous le siège du conducteur
au-dessus de/Et cette lumière au-dessus de la porte, c’est quoi/C’est/la lampe du couloir
au-dessous de/Où est le prix du produit/Il est/au-dessous du nom de la marque
devant/Qui sont ces personnes devant l’école/Ce sont/les parents des élèves
derrière/Que vois-tu derrière le théâtre/Il y a/un arrêt de bus derrière le théâtre
entre/Où sont les bouteilles de jus/Elles sont/entre le lait et la salade
à côté de/Où est le guichet des billets/Il est/à côté de l’entrée principale
en haut/Quelle est cette pièce en haut de l’escalier/C’est/la chambre des enfants
en bas/Que trouves-tu en bas de la lettre/Il y a/une signature en bas de la lettre
ici/Où sont les dossiers de la classe/Ils sont/ici dans le tiroir
là-bas/Qui sont ces garçons là-bas/Ce sont/les amis de mon fils
devant/Où se trouve la fontaine/Elle est/devant la poste du quartier
sous/Qu’est-ce que tu trouves sous la chaise/Il y a/une pièce de monnaie sous la chaise
dans/Quel est cet animal dans la cage/C’est/un canari jaune
derrière/Où sont les clés de la voiture/Elles sont/derrière la boîte à sucre
entre/Où se trouve le parc/Il est/entre la mairie et le marché`)

export const reperes=makeBank('descriptionLieu',
  'C’est ou ce sont pour nommer. Il y a pour signaler une présence. Il est, elle est, ils sont ou elles sont pour situer.',
  'Répondez par une phrase complète. Reprenez le renseignement indiqué.',
  indices.map(row=>{
    const [repere,question,forme,fin]=row.split('/')
    const presence=forme==='Il y a'
    const montrer=forme==='C’est'||forme==='Ce sont'
    const pluriel=forme==='Ce sont'||forme.endsWith(' sont')
    const action=presence?'Annoncez ce que vous voyez.':montrer?'Nommez ce que vous montrez.':'Situez avec un pronom.'
    const choix=presence?['Il est','Ils sont']:montrer?[pluriel?'C’est':'Ce sont',pluriel?'Ils sont':'Elle est']:
      [forme.startsWith('Elle')?pluriel?'Ils sont':'Il est':pluriel?'Elles sont':'Elle est',pluriel?'Ce sont':'C’est']
    const raison=presence?'Pour dire ce que vous voyez, « il y a » reste le même au pluriel.':montrer?
      'Pour nommer '+(pluriel?'plusieurs personnes ou objets, écrivez « ce sont ».':'une personne ou un objet, écrivez « c’est ».'):
      'Pour situer, le pronom reprend un nom '+(forme.startsWith('Elle')?'féminin':'masculin')+(pluriel?' pluriel.':' singulier.')
    return task('['+forme+'] '+fin+'.',choix,question+' ? → '+fin,action,
      'Indication · '+fin+'. '+question+' ?',repere+' • '+question+' ?',raison)
  }),2)
