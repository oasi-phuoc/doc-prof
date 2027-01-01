import { makeBank } from '../model'
import { lines, task } from './support'
import { feminine } from '../../vocabulaire/description'

// L’intention est portée par la question, pas par la position du canari.
// Les 15 cartes de lieu sont des rappels de vocabulaire.
const scenes=lines(`
à gauche de/Que vois-tu à gauche de la pomme/une banane à gauche de la pomme
à droite de/Quel est cet objet à droite du tableau/le calendrier de la classe
dans/Qu’est-ce que tu vois dans le panier/trois oranges dans le panier
sur/Qu’est-ce que c’est, sur la table/un billet de train
sous/Que vois-tu sous le lit/un ballon sous le lit
au-dessus de/Quel est ce dessin au-dessus du bureau/le plan du quartier
au-dessous de/Que vois-tu au-dessous du titre/une photo au-dessous du titre
devant/Qui est-ce, devant le portail/ma voisine du premier étage
derrière/Que vois-tu derrière la maison/un petit jardin derrière la maison
entre/Quel est ce bâtiment entre les deux cafés/la bibliothèque de la ville
à côté de/Que vois-tu à côté de la cage/un sac de graines à côté de la cage
en haut/Qui est-ce, en haut de l’escalier/mon professeur de français
en bas/Qu’est-ce que tu vois en bas du menu/le prix des boissons en bas du menu
ici/Et cet outil ici, qu’est-ce que c’est/une clé pour le vélo
là-bas/Que vois-tu là-bas, près du port/deux bateaux là-bas, près du port
à gauche de/Qui est-ce, à gauche de ta mère/mon oncle de Genève
à droite de/Que vois-tu à droite du canapé/une lampe à droite du canapé
dans/Quel est cet animal dans la cage/un canari jaune
sur/Que vois-tu sur le toit/des panneaux solaires sur le toit
sous/Et cette boîte sous ta chaise, qu’est-ce que c’est/mon jeu de cartes
au-dessus de/Que vois-tu au-dessus du village/un nuage au-dessus du village
au-dessous de/Quel est ce mot au-dessous de la date/le prénom du client
devant/Que vois-tu devant le cinéma/une file de personnes devant le cinéma
derrière/Qui est-ce, derrière la vitre/la vendeuse de la boulangerie
entre/Que vois-tu entre la poste et la banque/un parc entre la poste et la banque
à côté de/Et ce sac à côté de la porte, qu’est-ce que c’est/le sac de sport de Lina
en haut/Que vois-tu en haut de la colline/un chalet en haut de la colline
en bas/Quel est ce numéro en bas de la page/le numéro de téléphone du club
ici/Que vois-tu ici sur le sol/des traces de chaussures ici
là-bas/Et cette lumière là-bas, qu’est-ce que c’est/le phare du port
à gauche de/Que vois-tu à gauche du frigo/une poubelle à gauche du frigo
à droite de/Qui est-ce, à droite de la mariée/sa meilleure amie
dans/Que vois-tu dans le tiroir/des cuillères dans le tiroir
sur/Quel est ce papier sur la porte/une affiche pour la fête du quartier
sous/Que vois-tu sous le pont/une barque sous le pont
au-dessus de/Quel est cet objet au-dessus du lavabo/le miroir de la salle de bains
au-dessous de/Que vois-tu au-dessous des fenêtres/des fleurs au-dessous des fenêtres
devant/Qui est-ce, devant la classe/la nouvelle élève
derrière/Que vois-tu derrière le rideau/une valise derrière le rideau
entre/Quel est ce fruit entre les pommes/une poire verte
à côté de/Que vois-tu à côté du bol/trois biscuits à côté du bol
en haut/Qu’est-ce que c’est, en haut de l’armoire/ma trousse de voyage
en bas/Que vois-tu en bas de la rue/un arrêt de bus en bas de la rue
ici/Qui est-ce ici, sur cette photo/mon frère à dix ans
là-bas/Que vois-tu là-bas, au bord du lac/des enfants là-bas, au bord du lac
dans/Qu’est-ce que c’est, dans ton enveloppe/une carte pour mon anniversaire
sur/Que vois-tu sur la branche/deux oiseaux sur la branche
entre/Qui est-ce, entre les joueurs de foot/le nouvel entraîneur
devant/Que vois-tu devant le musée/des vélos devant le musée
derrière/Quel est ce véhicule derrière la grille/la camionnette du facteur`)

export const lieuxV3=makeBank('descriptionLieu',
  'C’est pour nommer ce que l’on montre. Il y a pour dire ce que l’on voit dans un lieu.',
  'Répondez à la question avec une phrase complète.',
  scenes.map(row=>{
    const [repere,demande,fin]=row.split('/')
    const presence=demande.includes('tu vois') || demande.startsWith('Que vois-tu')
    const forme=presence?'Il y a':'C’est'
    const question=demande+' ?'
    const action=presence?'Dites ce que vous voyez.':'Nommez ce qu’on vous montre.'
    // La fiche propose uniquement les deux constructions. Le champ technique
    // « autre » des anciennes fiches à trois choix ne sert pas dans les ateliers.
    return task('['+forme+'] '+fin+'.',[presence?'C’est':'Il y a',presence?'Il y ont':'C’es'],
      question+' • '+fin,action,'Indice · '+fin+'. '+question,repere+' • '+question,
      presence?'« Il y a » annonce une présence, même quand on voit plusieurs choses.':
        '« C’est » donne le nom de la chose ou de la personne montrée.')
  }),3)

// Sujet, genre et nombre, adjectif de base, partie du corps éventuelle,
// puis phrase à transformer en conservant le même trait physique.
const portraits=lines(`
Ma sœur aînée/f/grand/Mon frère aîné est grand.
Les deux garçons du club/mp/petit/La fille du club est petite.
Le facteur du quartier/m/mince/Les facteurs du quartier sont minces.
Les voisines du premier étage/fp/âgé/Le voisin du premier étage est âgé.
La gardienne du musée/f/brun/cheveux/Les gardiens du musée ont les cheveux bruns.
Le joueur au maillot rouge/m/vert/yeux/Les deux joueurs ont les yeux verts.
Les filles de ma classe/fp/long/cheveux/Une élève de ma classe a les cheveux longs.
Mon père et mon oncle/mp/fort/Ma mère est forte.
La fille du boulanger/f/bleu/yeux/Les fils du boulanger ont les yeux bleus.
Le directeur de la piscine/m/jeune/Les directrices de la piscine sont jeunes.
Les deux amies de Léa/fp/élégant/L’ami de Léa est élégant.
Mon cousin à vélo/m/roux/cheveux/Mes cousins ont les cheveux roux.
La dame au manteau jaune/f/court/cheveux/Les dames en jaune ont les cheveux courts.
Les jumeaux de la photo/mp/bleu/yeux/Ma sœur a les yeux bleus.
Le géant de mon dessin/m/gros/Les géantes de mon dessin sont grosses.
La voisine du chalet/f/blond/cheveux/Les voisins du chalet ont les cheveux blonds.
Les danseuses du spectacle/fp/mince/Le danseur est mince.
Le petit frère de Yanis/m/bouclé/cheveux/Les frères de Yanis ont les cheveux bouclés.
La conductrice du bus/f/petit/Les conducteurs de bus sont petits.
Mes grands-parents/mp/brun/yeux/Mon grand-père a les yeux bruns.
Le vendeur de journaux/m/âgé/Les vendeuses de journaux sont âgées.
Mes tantes de Lausanne/fp/frisé/cheveux/Ma tante de Genève a les cheveux frisés.
La nouvelle responsable/f/jeune/Les nouveaux responsables sont jeunes.
Le musicien à la guitare/m/élégant/Les musiciennes sont élégantes.
Les joueurs de basket/mp/grand/La joueuse de basket est grande.
Ma copine du cours de français/f/vert/yeux/Mes copines ont les yeux verts.
Le voyageur près du guichet/m/long/cheveux/Les voyageurs ont les cheveux longs.
La sportive en bleu/f/fort/Les sportifs sont forts.
Les cousines de mon voisin/fp/brun/yeux/Mon voisin a les yeux bruns.
Les deux voisins du premier rang/mp/court/cheveux/Ma voisine a les cheveux courts.
La sorcière de cette histoire/f/gros/Le dragon du livre est gros.
Le mécanicien de la gare/m/blond/cheveux/Les mécaniciens ont les cheveux blonds.
La violoniste sur la scène/f/bouclé/cheveux/Les violonistes ont les cheveux bouclés.
Les deux frères du marié/mp/jeune/La sœur du marié est jeune.
La professeure de dessin/f/âgé/Les professeurs sont âgés.
Le capitaine de foot/m/gris/yeux/Les deux capitaines ont les yeux gris.
Mes deux petites sœurs/fp/roux/cheveux/Mon petit frère a les cheveux roux.
Le voisin du camping/m/grand/Les voisines du camping sont grandes.
La fille à la casquette/f/mince/Les filles du quartier sont minces.
Les deux fils du guide/mp/brun/cheveux/Le guide a les cheveux bruns.
La femme à droite du piano/f/gris/yeux/Les pianistes ont les yeux gris.
Les chanteuses du groupe/fp/grand/Le chanteur du groupe est grand.
Le garçon devant l’école/m/frisé/cheveux/Les garçons de mon école ont les cheveux frisés.
Ma grand-mère sur cette photo/f/élégant/Mes grands-parents sont élégants.
Les cousins de mon père/mp/vert/yeux/Ma cousine a les yeux verts.
La jeune femme au café/f/long/cheveux/Mes amies du café ont les cheveux longs.
Les deux hommes en costume/mp/élégant/La femme en robe est élégante.
La nageuse de notre équipe/f/brun/yeux/Les nageurs ont les yeux bruns.
Le conducteur du taxi/m/petit/Les conductrices sont petites.
Les filles sur la balançoire/fp/blond/cheveux/Mon amie a les cheveux blonds.`)

const femininPhysique:Record<string,string>={gros:'grosse',grand:'grande',petit:'petite',âgé:'âgée',fort:'forte',élégant:'élégante'}
function accorder(base:string,code:string,feminin:Record<string,string>) {
  const mot=code.startsWith('f')?feminin[base] ?? base:base
  return mot+(code.endsWith('p') && !/[sx]$/.test(mot)?'s':'')
}

export const physiqueV3=makeBank('portrait',
  'Être décrit la personne. Avec avoir, l’adjectif décrit les cheveux ou les yeux. Ces deux noms sont masculins pluriels.',
  'Écrivez le portrait en une phrase avec être ou avoir.',
  portraits.map(row=>{
    const champs=row.split('/')
    const source=champs.pop()!
    const [sujet,code,base,nom]=champs
    const pluriel=code.endsWith('p')
    const adjectif=accorder(base,nom?'mp':code,femininPhysique)
    const verbe=pluriel?'sont':'est'
    const possession=pluriel?'ont':'a'
    const groupe=nom?' les '+nom+' ':' '
    const prefixe=(nom?possession:verbe)+groupe
    const autreVerbe=(nom?verbe:possession)+groupe+adjectif
    const fauxAccord=nom ? ({roux:'rousses',gris:'grises'} as Record<string,string>)[base] ?? base :
      ['m','f','mp','fp'].map(c=>accorder(base,c,femininPhysique)).find(v=>v!==adjectif)!
    const detail=(nom?'les '+nom+' • ':'')+base
    const indice=sujet+' • '+detail
    return task(sujet+' ['+prefixe+adjectif+'].',[autreVerbe,prefixe+fauxAccord],
      source,'Commencez par « '+sujet+' ». Gardez le même détail.',
      'Photo · '+indice+'. Comment décrire ce portrait ?',detail,
      nom?'Avec « avoir », accordez « '+adjectif+' » avec « les '+nom+' », au masculin pluriel.':
        'Avec « être », « '+adjectif+' » s’accorde avec « '+sujet+' » au '+(code.startsWith('f')?'féminin':'masculin')+(pluriel?' pluriel.':' singulier.'))
  }),3)

// Chaque geste donne un sens à l’adjectif. La phrase de départ change de
// sujet uniquement pour l’atelier de transformation.
const gestes=lines(`
Mon amie partage son goûter avec moi./Mon ami est gentil./Mon amie/f/gentil/avec moi
Dans le conte, les loups font peur aux enfants./Le loup est méchant./Les loups/mp/méchant/dans le conte
Les nouvelles voisines parlent peu au premier repas./Le nouveau voisin est timide./Les nouvelles voisines/fp/timide/au premier repas
Le père attend que son fils trouve le mot./La mère est patiente./Le père/m/patient/avec son fils
Mon frère veut monter dans le train avant tout le monde./Ma sœur est impatiente./Mon frère/m/impatient/sur le quai
Les deux amies saluent tous les invités sans les connaître./Mon ami est extraverti./Les deux amies/fp/extraverti/à la fête
La cliente remercie le vendeur avant de partir./Le client est poli./La cliente/f/poli/au magasin
Ces garçons parlent en même temps que leur grand-père./Cette fille est impolie./Ces garçons/mp/impoli/à table
Le conducteur parle doucement malgré le bruit./Les conductrices sont calmes./Le conducteur/m/calme/dans le bus
Ma tante prend le chat dans ses bras sans le serrer./Mon oncle est doux./Ma tante/f/doux/avec les animaux
Les deux candidates regardent la porte et bougent les mains./Le candidat est nerveux./Les deux candidates/fp/nerveux/avant l’entretien
Le personnage du livre ne veut jamais ranger sa chambre./Les héroïnes sont paresseuses./Le personnage du livre/m/paresseux/le matin
Mes sœurs révisent leurs cours après chaque journée de travail./Mon frère est travailleur./Mes sœurs/fp/travailleur/à la maison
Nos voisins chantent et dansent pour le Nouvel An./Notre voisine est joyeuse./Nos voisins/mp/joyeux/ce soir
La vendeuse accueille chaque client avec le sourire./Le vendeur est souriant./La vendeuse/f/souriant/à la caisse
Le garçon donne sa place à une dame dans le tram./Les filles sont gentilles./Le garçon/m/gentil/dans le tram
Les sorcières du film cassent les jouets d’une petite fille./Le sorcier est méchant./Les sorcières/fp/méchant/avec la petite fille
Ma cousine rougit quand on lui demande son prénom./Mes cousins sont timides./Ma cousine/f/timide/devant les autres
Les moniteurs répètent la règle pour les débutants./La monitrice est patiente./Les moniteurs/mp/patient/pendant le cours
Les deux filles veulent ouvrir leurs cadeaux avant minuit./Le petit garçon est impatient./Les deux filles/fp/impatient/à Noël
Mon voisin organise des jeux avec tout le quartier./Mes voisines sont extraverties./Mon voisin/m/extraverti/avec les nouveaux
Les enfants demandent le pain avec « s’il vous plaît »./La petite fille est polie./Les enfants/mp/poli/au petit déjeuner
La passagère crie au téléphone et dérange les autres voyageurs./Les passagers sont impolis./La passagère/f/impoli/dans le car
Les nageuses attendent le départ sans faire de bruit./Le nageur est calme./Les nageuses/fp/calme/au bord du bassin
Le grand frère parle doucement au bébé./La grande sœur est douce./Le grand frère/m/doux/avec le bébé
Mon amie se ronge les ongles avant de jouer du piano./Mes amis sont nerveux./Mon amie/f/nerveux/avant le concert
Les chats de la bande dessinée dorment toute la journée./La chatte est paresseuse./Les chats/mp/paresseux/dans cette histoire
Le boulanger se lève tôt et prépare seul tout le pain./La boulangère est travailleuse./Le boulanger/m/travailleur/dans sa boutique
La mariée rit en ouvrant ses cadeaux./Le marié est joyeux./La mariée/f/joyeux/le jour du mariage
Les deux garçons sourient devant le photographe./La petite fille est souriante./Les deux garçons/mp/souriant/sur la photo
Mes copines viennent me voir quand je suis malade./Mon copain est gentil./Mes copines/fp/gentil/pendant ma maladie
La reine de l’histoire refuse de donner à manger au roi./Les princes sont méchants./La reine/f/méchant/avec le roi
Les deux amis n’osent pas inviter les filles à danser./Mon amie est timide./Les deux amis/mp/timide/au bal
La dame laisse la débutante finir sa phrase./Le monsieur est patient./La dame/f/patient/pendant la discussion
Les joueurs demandent toutes les minutes quand le match commence./La joueuse est impatiente./Les joueurs/mp/impatient/dans le vestiaire
Ma voisine fait connaissance avec tout le monde au camping./Mes voisins sont extravertis./Ma voisine/f/extraverti/en vacances
Mes filles disent bonjour à chaque personne dans le hall./Mon fils est poli./Mes filles/fp/poli/avec les voisins
Cet homme entre sans frapper et coupe la parole./Ces femmes sont impolies./Cet homme/m/impoli/au bureau
La mère écoute chaque enfant sans hausser la voix./Les parents sont calmes./La mère/f/calme/avec ses enfants
Les grands-mères chantent tout bas pour endormir le bébé./Le grand-père est doux./Les grands-mères/fp/doux/avec leur petit-fils
Les coureurs font les cent pas devant le stade./La coureuse est nerveuse./Les coureurs/mp/nerveux/avant la course
La souris du dessin animé laisse les autres chercher le fromage./Les chats sont paresseux./La souris/f/paresseux/dans le dessin animé
Ma fille prépare ses examens tous les soirs./Mon fils est travailleur./Ma fille/f/travailleur/à l’école
Les musiciennes rient ensemble après le spectacle./Le musicien est joyeux./Les musiciennes/fp/joyeux/après le spectacle
Mon père sourit quand il retrouve ses collègues./Mes tantes sont souriantes./Mon père/m/souriant/le lundi matin
Les garçons aident les nouveaux à trouver leur classe./Ma sœur est gentille./Les garçons/mp/gentil/avec les nouveaux élèves
La petite fille dit merci quand on lui donne une pomme./Le petit garçon est poli./La petite fille/f/poli/au marché
Les deux sœurs attendent leur tour sans se fâcher./Le frère est patient./Les deux sœurs/fp/patient/chez le dentiste
Mon beau-frère n’ose pas parler devant la classe./Mes cousines sont timides./Mon beau-frère/m/timide/en public
Les factrices saluent les habitants avec un grand sourire./Le facteur est souriant./Les factrices/fp/souriant/pendant leur tournée`)

export const caractereV3=makeBank('caractere',
  'Pour le caractère, utilisez être et accordez l’adjectif avec la personne ou le groupe.',
  'Écrivez le portrait avec être et un adjectif de caractère.',
  gestes.map(row=>{
    const [geste,source,sujet,code,base,suite]=row.split('/')
    const pluriel=code.endsWith('p')
    const verbe=pluriel?'sont':'est'
    const adjectif=accorder(base,code,feminine)
    const variantes=['m','f','mp','fp'].map(c=>accorder(base,c,feminine))
    const [a,b]=[...new Set(variantes)].filter(mot=>mot!==adjectif)
    const changement='Commencez par « '+sujet+' ». Ajoutez « '+suite+' ».'
    const accord=(code.startsWith('f')?'féminin':'masculin')+(pluriel?' pluriel':' singulier')
    return task(sujet+' ['+verbe+' '+adjectif+'] '+suite+'.',
      [verbe+' '+a,b?verbe+' '+b:(pluriel?'est':'sont')+' '+adjectif],
      source,changement,geste+' Comment décrire ce caractère avec « '+base+' » ?',base,
      '« '+sujet+' » est au '+accord+'. On écrit « '+verbe+' '+adjectif+' ».')
  }),3)

export const descriptionsV3=[lieuxV3,physiqueV3,caractereV3]
