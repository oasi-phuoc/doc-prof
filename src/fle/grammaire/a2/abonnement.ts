import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// Chaque repère relie deux actions du même récit. Le blanc porte uniquement
// sur la deuxième action. La production sans amorce demande de la raconter.
const chronologie=lines(`
J’ai cassé mon téléphone. • D’abord, je [compare] les prix des smartphones. • ai comparé
Tu as choisi une tablette. • Ensuite, tu [demandes] une carte SIM pour ta tablette. • as demandé
Nous avons trouvé le site de la compagnie. • Puis nous [lisons] les conditions de l’abonnement. • avons lu
Les clients ont vérifié la couverture. • Enfin, ils [signent] le contrat à la boutique. • ont signé
Le vendeur a proposé une démonstration. • D’abord, il [teste] la connexion au magasin. • a testé
Vous avez oublié votre code. • Ensuite, vous [recevez] un message de sécurité. • avez reçu
Mon fils a préparé son départ à Rome. • Puis il [active] les appels pour l’Italie. • a activé
J’ai simulé ma consommation mensuelle. • Enfin, je [choisis] le forfait le moins cher. • ai choisi
Ta batterie a lâché pendant le voyage. • D’abord, tu [essaies] le chargeur sans fil. • as essayé
Nous avons noté le prix de base. • Ensuite, nous [ajoutons] le coût de la connexion mobile. • avons ajouté
La famille a quitté son ancien opérateur. • Puis elle [conserve] son numéro de téléphone. • a conservé
Vous avez lu les instructions de la nouvelle carte. • Enfin, vous [redémarrez] votre appareil. • avez redémarré
Mes voisins ont perdu le réseau chez eux. • D’abord, ils [contactent] le service technique. • ont contacté
J’ai reçu la facture du mois dernier. • Ensuite, je [vérifie] la durée de chaque appel. • ai vérifié
Tu as vu une publicité pour une offre jeune. • Puis tu [montres] ta carte d’étudiant. • as montré
Le conseiller a préparé les papiers. • Enfin, il [imprime] le contrat en français. • a imprimé
Vous avez décidé de limiter les dépenses. • D’abord, vous [bloquez] les numéros payants. • avez bloqué
Nous avons comparé les tarifs pour la maison. • Ensuite, nous [achetons] un routeur de seconde main. • avons acheté
Mon père a consulté la liste des contacts utiles. • Puis il [enregistre] le numéro d’urgence. • a enregistré
Les techniciens ont remplacé le câble de la rue. • Enfin, ils [rétablissent] le réseau dans le village. • ont rétabli
J’ai perdu ma carte SIM dans le train. • D’abord, je [suspends] ma ligne. • ai suspendu
Tu as dépassé la limite de données. • Ensuite, tu [recharges] ta carte au kiosque. • as rechargé
Nous avons découvert des frais en plus. • Puis nous [écrivons] au service des réclamations. • avons écrit
Un conseiller a retrouvé notre dossier. • Enfin, il [rembourse] la somme en trop. • a remboursé
Vous avez voulu changer de compagnie. • D’abord, vous [cherchez] la date de fin du contrat. • avez cherché
Mes collègues ont rejoint le même réseau. • Ensuite, ils [partagent] leurs numéros de travail. • ont partagé
J’ai déballé le téléphone de remplacement. • Puis je [règle] la sonnerie des messages. • ai réglé
Ta mère a reçu un lien personnel. • Enfin, elle [crée] son espace client. • a créé
Nous avons décidé de garder un seul abonnement. • D’abord, nous [calculons] nos besoins en minutes. • avons calculé
Tu as repéré un forfait pour les vacances. • Ensuite, tu [regardes] la liste des pays inclus. • as regardé
Les parents ont offert un premier téléphone à leur fille. • Puis ils [fixent] une limite de dix francs. • ont fixé
Vous avez comparé les offres de trois boutiques. • Enfin, vous [prenez] la formule sans engagement. • avez pris
Le client a signalé un problème de batterie. • D’abord, la vendeuse [examine] le chargeur. • a examiné
J’ai demandé la version papier de la facture. • Ensuite, je [paie] les frais de courrier. • ai payé
Vous avez accepté le prix du nouveau modèle. • Puis vous [versez] un acompte à la caisse. • avez versé
Tu as reçu un code à quatre chiffres. • Enfin, tu [confirmes] ta commande en ligne. • as confirmé
Nos amis ont préparé un séjour à l’étranger. • D’abord, ils [désactivent] les données mobiles. • ont désactivé
La cliente a signalé une erreur de rue. • Ensuite, l’employé [corrige] son adresse de facturation. • a corrigé
Nous avons égaré la première carte. • Puis nous [retirons] le double au guichet. • avons retiré
J’ai lu la date du prochain paiement. • Enfin, je [résilie] le forfait avant la fin du mois. • ai résilié
Tu as voulu garder tes photos. • D’abord, tu [branches] le smartphone sur ton ordinateur. • as branché
Vous avez trouvé la première offre trop chère. • Ensuite, vous [négociez] une réduction pour la famille. • avez négocié
Le responsable a expliqué la panne de la ligne. • Puis il [propose] un téléphone de prêt. • a proposé
Nous avons installé la nouvelle application. • Enfin, nous [consultons] le solde du forfait. • avons consulté
J’ai déménagé au bord du lac. • D’abord, je [vérifie] la qualité du signal chez moi. • ai vérifié
Les étudiants ont comparé leurs factures. • Ensuite, ils [repèrent] une taxe sur les appels internationaux. • ont repéré
Tu as lu une annonce pour un appareil gratuit. • Puis tu [découvres] le prix de l’abonnement annuel. • as découvert
Le technicien a installé la nouvelle prise. • Enfin, il [relie] le routeur à la prise. • a relié
Nous avons préparé le retour de la tablette. • D’abord, nous [sauvegardons] nos contacts. • avons sauvegardé
Vous avez reçu deux cartes par la poste. • Ensuite, vous [insérez] la plus petite dans le téléphone. • avez inséré
`)
export const forfait=makeBank('forfaitA2',
  'Gardez le repère de temps. Après le sujet, écrivez avoir au présent puis le participe passé.',
  'Racontez la deuxième étape au passé composé en gardant le mot de liaison.',
  chronologie.map(row=>{
    const [depart,phrase,verbe]=row.split(' • ')
    const present=phrase.match(/\[([^\]]+)\]/)![1]
    const [aux,participe]=verbe.split(' ')
    const marque=phrase.replace('je [','j’[').replace('['+present+']','['+verbe+']')
    const source=phrase.replace(/[\[\]]/g,'')
    const choix=['ai','as','a','avons','avez','ont'].filter(v=>v!==aux && (aux!=='ai'||v[0]==='a'))
    const indice=depart+' Verbe au présent · '+present
    return task(marque,choix.slice(0,2).map(v=>v+' '+participe),source,
      'Racontez cette étape au passé composé.',depart+' Voici la suite au présent. « '+source+' » Comment la raconter au passé ?',
      indice,'Gardez « '+source.split(' ')[0].replace(',','')+' ». Ajoutez « '+aux+' » avant « '+participe+' ».')
  }),2)
