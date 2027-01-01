import { makeBank } from '../model'
import { lines, task } from './support'

// La personne à la réception répond. Le client pose la question avec où.
// Le client reprend les possessifs de la réception à la première personne.
const accueil=lines(`
ma chambre simple/Votre chambre simple est au bout du couloir.
nos clés de chambre/Vos clés de chambre sont dans cette enveloppe.
la réceptionniste/Elle est dans le bureau du directeur.
les chambres doubles/Elles sont au deuxième étage.
l’entrée principale/Elle est sous le grand balcon.
les taxis pour la gare/Ils sont devant l’entrée principale.
ma réservation pour ce soir/Votre réservation est dans le dossier bleu.
les salles de douche/Elles sont près de l’escalier.
le coffre-fort de la suite/Il est derrière la porte.
mes bagages/Vos bagages sont déjà dans la chambre.
la commande de la climatisation/Elle est sur le mur de droite.
les verres du minibar/Ils sont dans le petit placard.
le parking des clients/Il est au sous-sol.
mes papiers d’identité/Vos papiers sont à l’accueil.
notre suite avec balcon/Votre suite est au dernier étage.
les ascenseurs/Ils sont en face du salon.
le bureau des réservations/Il est juste avant la réception.
les cartes pour ouvrir la porte/Elles sont près du téléphone.
la facture de la nuitée/Elle est dans votre boîte mail.
nos valises rouges/Vos valises rouges sont sur le chariot.
le restaurant de l’hôtel/Il est au rez-de-chaussée.
les toilettes des visiteurs/Elles sont à gauche du bar.
mon porte-clés/Votre porte-clés est au bureau des objets trouvés.
les serviettes de bain/Elles sont sous le lavabo.
l’arrêt du bus de nuit/Il est de l’autre côté de la rue.
les codes pour le réseau/Ils sont au dos de la carte.
la terrasse du café/Elle est dans le jardin.
les chambres avec vue sur le lac/Elles sont dans le bâtiment voisin.
la petite clé du local à skis/Elle est à côté de la caisse.
les places pour les vélos/Elles sont derrière le garage.
notre chambre pour trois personnes/Votre chambre est au-dessus de la salle à manger.
les plans du quartier/Ils sont sur le présentoir.
le personnel de nuit/Il est dans le hall.
mes lunettes de soleil/Vos lunettes sont sur le comptoir.
la porte de la cour/Elle est entre les deux fenêtres.
les horaires du petit déjeuner/Ils sont sur la porte de la salle.
le téléphone de la chambre/Il est sur votre table de nuit.
nos billets de train/Vos billets sont avec votre facture.
la maison des employés/Elle est au bord de la rivière.
les lits pour enfants/Ils sont dans les chambres familiales.
mon sac de voyage/Votre sac est près du canapé.
les escaliers pour la piscine/Ils sont au fond à droite.
la salle de réunion/Elle est près de la bibliothèque.
les terrasses privées/Elles sont côté jardin.
le bouton pour appeler le taxi/Il est à côté de la sortie.
les peignoirs du spa/Ils sont dans l’armoire.
la sortie vers le jardin/Elle est derrière vous.
nos vélos de location/Vos vélos sont sous l’abri gris.
le formulaire de départ/Il est dans le tiroir du bureau.
les casiers à bagages/Ils sont le long du mur.`)

const reservation=makeBank('a1-l18',
  'Où demande le lieu. Dites « Où est la clé ? » pour une clé et « Où sont les clés ? » pour plusieurs clés.',
  'À l’hôtel, posez la question avec où.',
  accueil.map(row=>{
    const [sujet,reponse]=row.split('/')
    const pluriel=/^(les|mes|nos) /.test(sujet)
    const forme=pluriel?'Où sont':'Où est'
    return task('['+forme+'] '+sujet+' ?',[pluriel?'Où est':'Où sont','Où êtes'],
      reponse,'Demandez le lieu avec où et « '+sujet+' ».',
      reponse+' Vous cherchez « '+sujet+' ». Quelle est votre question ?',reponse.split(/ (?:est|sont) /)[1],
      '« '+sujet+' » est au '+(pluriel?'pluriel. Écrivez « sont ».':'singulier. Écrivez « est ».'))
  }),2)

// Au camping, au refuge et à l’auberge, le lieu et le moment sont deux
// renseignements différents. Chaque indication permet de trancher sans deviner.
const sejours=lines(`
l/prend-on le petit déjeuner/Sur la terrasse de l’auberge.
t/ouvre le buffet du matin/À sept heures.
l/sert-on le souper au refuge/Dans la salle commune.
t/commence la demi-pension/Le premier soir de votre séjour.
t/faut-il réserver la pension complète/Avant votre arrivée.
l/peut-on acheter du pain au camping/À la petite épicerie.
l/dois-je rendre ma clé de bungalow/À l’accueil du camping.
t/le bateau part-il pour l’île/Après le déjeuner.
l/trouve-t-on des parasols/À droite du ponton.
t/ferme la piscine couverte/À huit heures du soir.
t/faut-il choisir son menu/La veille du repas.
l/préparez-vous les pique-niques/Dans la cuisine du refuge.
t/commence l’excursion en mer/Demain matin.
l/peut-on remplir sa gourde/À la fontaine près des tentes.
l/dîne le groupe de marcheurs/Sous le grand parasol jaune.
t/le séjour au bord du lac se termine-t-il/Dimanche à midi.
l/doit-on laisser les chaussures/À l’entrée du dortoir.
t/apportez-vous le café/À la fin du repas.
l/faut-il payer les boissons/À la caisse du restaurant.
t/le magasin du village est-il ouvert/Tous les matins sauf le lundi.
t/livre-t-on les repas aux bungalows/Vers dix-huit heures.
l/peut-on consulter la carte des desserts/Sur le tableau près du buffet.
t/peut-on changer de formule/Jusqu’à vendredi soir.
l/organisez-vous le repas de fête/Au bord de la mer.
l/mangent les enfants du club/Dans la salle à gauche.
t/dois-je confirmer ma réservation/Avant la fin de la semaine.
t/le guide distribue-t-il les sandwichs/Juste avant le départ.
l/attend-on le guide de la visite/Devant la porte du refuge.
l/peut-on installer sa tente/Sur la prairie derrière les douches.
t/va-t-on à la pêche/Samedi au lever du soleil.
t/les vacances du groupe commencent-elles/Le premier juillet.
l/faut-il s’inscrire aux activités/À la réception de l’auberge.
l/prend-on le bateau de retour/Au petit port de l’île.
t/les clients quittent-ils les chambres/Avant dix heures.
l/peut-on louer un vélo/Près du terrain de sport.
t/a lieu le dernier repas en pension complète/Le jour du départ, à midi.
l/le cuisinier sert-il la soupe/À la grande table du fond.
t/partons-nous pour le marché/Mercredi après le café.
l/dois-je chercher mon panier de voyage/À la cuisine.
t/le car arrive-t-il au camping/À quinze heures trente.
t/le restaurant propose-t-il du poisson/Le vendredi soir.
l/trouvez-vous le programme de la journée/Sur la porte du chalet.
l/les familles peuvent-elles faire un barbecue/Près des tables en bois.
t/faut-il demander un repas sans viande/Au moment de la réservation.
l/se trouve la table des clients en demi-pension/Près de la fenêtre.
t/vient-on faire le ménage/Entre neuf et onze heures.
l/peut-on ranger ses provisions/Dans le réfrigérateur commun.
t/avez-vous un bungalow libre/À partir du mois de juin.
l/les campeurs lavent-ils leur vaisselle/Sous l’abri à côté des sanitaires.
t/les repas sont-ils inclus dans le prix/Pendant toute la durée du stage.`)

const pension=makeBank('pension',
  'Où demande un lieu. Quand demande un jour, une heure ou un moment.',
  'Demandez le renseignement au personnel de l’établissement.',
  sejours.map(row=>{
    const [type,suite,repere]=row.split('/')
    const lieu=type==='l'
    const forme=lieu?'Où':'Quand'
    return task('['+forme+'] '+suite+' ?',[lieu?'Quand':'Où','Qui'],
      repere+' • '+suite+' ?','Interrogez la personne sur '+(lieu?'le lieu.':'le moment.'),
      repere+' Comment commencer la question « … '+suite+' » ?',repere,
      '« '+repere.slice(0,-1)+' » indique '+(lieu?'un lieu. Écrivez « Où ».':'un moment. Écrivez « Quand ».'))
  }),2)

export const sejourHotel=[reservation,pension]
