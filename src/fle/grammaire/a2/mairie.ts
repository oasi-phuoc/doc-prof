import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// La fiche source est un pense-bête au présent. Chaque ligne comporte
// un repère terminé et son propre sujet. Aucun renseignement réel à saisir.
const registre=lines(`
Hier matin • Je [déclare] mon arrivée à la commune. • ai déclaré
Lundi dernier • Tu [cherches] le guichet de la mairie. • as cherché
La semaine dernière • Nous [louons] un appartement dans le village. • avons loué
Le jour du déménagement • Ma sœur [garde] les clés du nouvel immeuble. • a gardé
Avant le départ • Vous [notez] le nom de votre nouvelle rue. • avez noté
À leur arrivée en ville • Mes voisins [demandent] un plan du quartier. • ont demandé
À neuf heures ce matin • J’[appelle] le bureau des habitants. • ai appelé
Jeudi soir • Nous [préparons] les cartes d’identité de la famille. • avons préparé
Vendredi après-midi • Le secrétaire [vérifie] le numéro de téléphone. • a vérifié
La veille du rendez-vous • Tu [imprimes] le formulaire d’arrivée. • as imprimé
Au début du mois • Les nouveaux habitants [reçoivent] un courrier de la mairie. • ont reçu
Hier à midi • Vous [trouvez] les horaires sur le site officiel. • avez trouvé
Avant la fermeture du guichet • Je [prends] un ticket pour la file. • ai pris
À la fin de la visite • La préposée [remet] un certificat de domicile. • a remis
Mardi dernier • Nous [payons] les frais de la déclaration. • avons payé
Dès votre installation • Vous [inscrivez] les enfants à l’école du quartier. • avez inscrit
Hier soir • Tu [renvoies] la page avec ta signature. • as renvoyé
Le mois dernier • Mes amis [déménagent] au centre de la ville. • ont déménagé
Ce matin à l’accueil • Je [montre] mon permis de séjour. • ai montré
À la fin du rendez-vous • Nous [relisons] notre adresse sur le certificat. • avons relu
Pendant mon premier appel • Une employée [épelle] le nom du village. • a épelé
Avant de fermer le dossier • Vous [indiquez] votre nationalité. • avez indiqué
À la maison hier • Tu [ranges] la copie du bail dans une enveloppe. • as rangé
Mercredi dernier • Les deux communes [échangent] les adresses des familles. • ont échangé
À la pause de midi • Je [complète] la rubrique sur mon ancien domicile. • ai complété
En début de semaine • Nous [signons] le contrat de location. • avons signé
Hier au guichet • Le voisin [prête] son stylo à mon mari. • a prêté
Juste avant le rendez-vous • Vous [suivez] les flèches jusqu’au bureau. • avez suivi
Samedi matin • Tu [photographies] le numéro sur la porte de la maison. • as photographié
Après notre arrivée • Les agents [contrôlent] les documents originaux. • ont contrôlé
Lors de la première visite • J’[oublie] mon attestation dans la voiture. • ai oublié
À la sortie de la mairie • Nous [comparons] les deux certificats. • avons comparé
Le lendemain de mon inscription • La commune [corrige] mon prénom sur la liste. • a corrigé
Au guichet vendredi • Vous [écrivez] votre nom de famille en majuscules. • avez écrit
Pendant la permanence • Tu [expliques] le changement de domicile. • as expliqué
En avril dernier • Les locataires [signalent] leur départ au propriétaire. • ont signalé
Dans le bus ce matin • Je [retiens] le code postal de ma rue. • ai retenu
Avant la visite à la commune • Nous [traduisons] la lettre de bienvenue. • avons traduit
À la fin du mois passé • La propriétaire [confirme] la date de notre arrivée. • a confirmé
Pendant le rendez-vous • Vous [posez] une question sur les taxes du village. • avez posé
Le jour de ton inscription • Tu [copies] ton adresse sur le registre. • as copié
Après le passage à la mairie • Mes parents [préviennent] la poste. • ont prévenu
Hier après le travail • Je [signe] la déclaration sur mon téléphone. • ai signé
À la réunion des habitants • Nous [découvrons] les services de la commune. • avons découvert
Hier avant midi • Le bureau [ouvre] un dossier au nom de ma fille. • a ouvert
Pendant les vacances de février • Vous [choisissez] votre nouvelle ville. • avez choisi
Au dernier rendez-vous • Tu [joins] le certificat de ton employeur. • as joint
Après la remise des clés • Les collègues [aident] la famille à remplir le formulaire. • ont aidé
En rentrant de la commune • J’[envoie] mon adresse à mon assurance. • ai envoyé
À la fin de la démarche • Nous [obtenons] un reçu pour le paiement. • avons obtenu
`)
export const mairie=makeBank('a2-l04',
  'Racontez une action terminée avec avoir au présent et un participe passé. Je déclare mon arrivée. → J’ai déclaré mon arrivée.',
  'Utilisez le sujet et les indications donnés. Écrivez une phrase au passé composé.',registre.map(row=>{
    const [temps,phrase,reponse]=row.split(' • ')
    const [aux,participe]=reponse.split(' ')
    const [avant,apres]=phrase.split(/\[[^\]]+\]/)
    const sujet=avant==='J’'?'Je':avant.trim()
    const present=phrase.match(/\[([^\]]+)\]/)![1]
    const source=phrase.replace(/[\[\]]/g,'')
    const marque=(sujet==='Je'?'J’':avant)+'['+reponse+']'+apres
    const erreurs=['ai','as','a','avons','avez','ont'].filter(a=>a!==aux).slice(0,2).map(a=>a+' '+participe)
    const rappel=temps+' • '+present
    return task(marque,erreurs,source,
      'Racontez cette action terminée.',temps+'. Sujet · '+sujet+'. Note · '+present+apres+' Comment raconter cette démarche ?',
      rappel,'Le sujet « '+sujet+' » demande « '+aux+' ». Le participe passé est « '+participe+' ».')
  }),2)
