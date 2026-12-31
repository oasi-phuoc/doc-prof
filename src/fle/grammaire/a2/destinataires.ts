import {makeBank} from '../model'
import {lines,task,vowel} from '../a1/support'

// Chaque ligne est un échange entre la personne qui prépare ou propose
// quelque chose et le ou les destinataires. Le nombre des objets ne décide
// jamais de la réponse. Le destinataire est explicitement donné.
const cuisine=lines(`
Je/passe le couteau à pain/à mon voisin
Luc/demande deux tomates/à sa sœur
Nous/apportons le grand saladier/aux cuisiniers
Le serveur/distribue les fourchettes/aux invités
Ma tante/propose une tranche de concombre/à Paul
Je/prête mes cuillères en bois/à mes amis
Tu/tends la planche à découper/à ta voisine
On/laisse le sel/aux adultes
Les enfants/demandent le moulin à poivre/au serveur
Je/montre la bouteille d’huile/à la responsable
Vous/recommandez ce vinaigre/aux nouveaux cuisiniers
Mila/apprend à écraser l’ail/aux stagiaires
Le chef/explique comment couper un oignon/à son apprenti
Nous/donnons deux citrons/au pâtissier
Je/sers une salade de poivrons/à mes cousins
La cuisinière/confie le couteau propre/à sa collègue
Les voisins/offrent un panier de tomates/aux organisateurs
Tu/rapportes le saladier vide/à la propriétaire
Je/présente les couverts du buffet/aux visiteurs
Vous/préparez un plat sans concombre/à la petite voisine
Mon père/passe une cuillère à soupe/aux deux amies
L’apprentie/apporte deux planches/au chef
Nous/demandons la quantité de sel/aux responsables du repas
Je/propose du poivre noir/à ma mère
Tu/indiques le prix de l’huile/aux élèves
Nora/explique la recette de la vinaigrette/à sa fille
Le voisin/donne une gousse d’ail/aux bénévoles
Les enfants/montrent les oignons rouges/à leur grand-père
Je/conseille une sauce au citron/à mes parents
Vous/livrez une caisse de poivrons/au gérant du restaurant
La cheffe/apprend à tenir le couteau/à sa nouvelle collègue
Nous/faisons goûter la soupe de tomates/aux enfants
Je/rends les petits saladiers/à l’organisatrice
La serveuse/indique où poser les fourchettes/aux deux stagiaires
Tu/prêtes ton éplucheur/au voisin de table
La grand-mère/sert deux cuillères de sauce/à son petit-fils
Je/dis où se trouve la planche/à mes sœurs
Ils/expliquent pourquoi limiter le sel/aux participants
Vous/achetez du poivre en grains/à votre amie
Le vendeur/présente trois huiles différentes/aux clientes
Nous/envoyons les ingrédients de la sauce/à la cuisinière
Ma sœur/apporte un pain à l’ail/aux voisins
Tu/demandes un oignon de plus/à ton frère
La pâtissière/montre le zeste de citron/aux apprentis
Je/verse du jus de tomate/à mon amie
Les bénévoles/proposent la salade du jour/aux invités du soir
Le professeur/confie les légumes à laver/à un élève
Nous/réservons les parts sans ail/à nos deux amis
Elle/envoie la photo du plat/à la cheffe du groupe
Je/lis la liste des courses/aux personnes de garde
`)
const sorties=lines(`
Tu/proposes un atelier de dessin/à ton frère
Je/donne mes places de cinéma/à une amie
La monitrice/distribue une feuille de papier/aux enfants
Nous/réservons trois fauteuils de théâtre/à nos parents
Un joueur/prête son dé/à son voisin
Je/suggère une promenade le long du lac/aux visiteurs
La grand-mère/apprend le tricot/à ses petites-filles
Le responsable/confie le puzzle du paysage/à un bénévole
Mes amis/offrent une canne à pêche/à leur voisine
Nous/expliquons les règles du jardinage/aux nouveaux membres
Le professeur/montre les notes du piano/à son élève
Tu/écris l’adresse du concert/à ta cousine
Je/joue un morceau de flûte/à mes amis
Le gardien/prête deux queues de billard/aux joueurs
La musicienne/présente son violon/à ses élèves
On/recommande un stage de dessin/à la nouvelle élève
Les voisins/indiquent la salle de cinéma/aux passants
Vous/lisez le programme du théâtre/à vos grands-parents
Je/rapporte le dé manquant/à la responsable du club
Tu/montres le chemin de la promenade/aux deux familles
La vendeuse/conseille une laine douce/à ma tante
Nous/laissons les dernières pièces du puzzle/aux enfants du quartier
Le pêcheur/propose une sortie en barque/à son fils
Je/prête des outils de jardinage/à mes voisins
Mila/demande un cours de piano/au musicien
Les organisateurs/envoient les billets du concert/aux spectateurs
Tu/fais écouter un air de flûte/à ton père
Le serveur/réserve une table de billard/à ses deux collègues
Je/présente les cordes du violon/aux débutants
Le dessinateur/offre son dessin/à la gagnante
Nous/annonçons les heures de projection/aux membres du club
Vous/apportez des feuilles de couleur/à la monitrice
Mon frère/décrit les décors de la pièce/à ses camarades
Je/montre les six faces du dé/à mon neveu
La guide/propose un parcours sans escaliers/aux personnes âgées
Tu/envoies les explications du tricot/à une voisine
Les enfants/apportent le puzzle terminé/à leur grand-mère
Nous/demandons des conseils pour la pêche/au garde du lac
La commune/prête une parcelle de jardin/aux habitants
Je/donne mes partitions de piano/à mon professeur
Vous/conseillez le concert en plein air/aux touristes
La flûtiste/fait découvrir la musique de son pays/aux élèves de l’école
Léa/explique comment tenir la queue de billard/à sa sœur
Je/montre une photo de mon premier violon/à mes enfants
Tu/rends les crayons du cours de dessin/à la professeure
Nous/proposons une séance en matinée/aux parents du quartier
L’actrice/raconte son premier spectacle/à une spectatrice
Mon oncle/apprend à planter des fleurs/à ses deux voisins
Je/transmets l’horaire de la répétition/au violoniste
Les bénévoles/servent du thé après la promenade/aux marcheurs
`)

function proposer(unit:string,rows:string[]) {
  return makeBank(unit,'Posez la question « à qui ? ». Pour une personne, choisissez lui. Pour plusieurs personnes, choisissez leur. Placez ce pronom avant le verbe.',
    'Reformulez la phrase avec lui ou leur.',
    rows.map(row=>{
      const [qui,action,personne]=row.split('/')
      const plus=/^(aux |à (mes|ses|vos|nos|leurs) )/.test(personne)
      const choix=plus?'leur':'lui'
      const source=(qui==='Je' && vowel(action)?'J’':qui+' ')+action+' '+personne+'.'
      return task(qui+' ['+choix+'] '+action+'.',[plus?'lui':'leur','les'],source,
        'Remplacez « '+personne+' » par un pronom.',source+' Comment éviter de répéter « '+personne+' » ?',
        personne,'« '+personne+' » désigne '+(plus?'plusieurs personnes':'une personne')+'. Placez « '+choix+' » avant « '+action.split(' ')[0]+' ».')
    }),2)
}
export const destinataires=[proposer('saladeA2',cuisine),proposer('a2-l13',sorties)]
