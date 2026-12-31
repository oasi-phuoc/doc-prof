import { makeBank } from '../model'
import { lines, task } from '../a1/support'

// « Nouvel horaire » et « nouveau haut-parleur » distinguent le h muet du h aspiré.
const retours=lines(`
Le téléphone reste à plat. • Le vendeur apporte un [nouveau] chargeur.
La dalle est fissurée. • Je demande un [nouvel] écran.
Notre câble est coupé au milieu. • Nous cherchons un [nouveau] câble de deux mètres.
Le prix sur ma facture est faux. • La caisse imprime une [nouvelle] facture.
Le réparateur change de magasin. • Une [nouvelle] technicienne examine la panne.
Le moteur vient d’être remplacé. • Vous proposez une [nouvelle] garantie sur le moteur.
La machine fuit encore. • Le client demande une [nouvelle] réparation.
La pointe du tournevis est cassée. • Il faut un [nouveau] tournevis pour ouvrir la boîte.
La pendule s’arrête chaque nuit. • Tu achètes une [nouvelle] pile.
Le bouton de la machine manque. • Le magasin commande une [nouvelle] pièce détachée.
Le colis revient pour la deuxième fois. • Ils organisent un [nouveau] retour par la poste.
Le montant rendu est incomplet. • Le service prépare un [nouveau] remboursement.
Les touches ne répondent plus. • On me donne une [nouvelle] télécommande.
Le carton est déchiré. • La vendeuse apporte une [nouvelle] boîte.
Le mixeur sent le brûlé. • Nous recevons un [nouvel] appareil de cuisine.
Le son ne fonctionne plus à droite. • Je voudrais un [nouvel] écouteur droit.
La prise ne convient pas à ma tablette. • Je choisis un [nouvel] adaptateur.
Le colis part toujours chez l’ancien client. • Le magasin ajoute une [nouvelle] adresse au dossier.
La première vérification ne suffit pas. • Le responsable prévoit un [nouvel] essai demain.
Le spécialiste ne peut pas venir à midi. • Il propose un [nouvel] horaire de visite.
Le son est très faible. • Le technicien installe un [nouveau] haut-parleur.
L’ordinateur portable ne démarre plus. • Mon employeur me prête un [nouvel] ordinateur.
Le lave-linge ne vidange plus. • Le service envoie un [nouvel] installateur à domicile.
Mon aspirateur perd de la poussière. • Je rapporte un sac et je demande un [nouveau] filtre.
La couleur de l’image change toute seule. • Ils livrent un [nouveau] téléviseur.
Mon appareil tombe en panne après dix minutes. • Je cherche un [nouvel] atelier près de chez moi.
Il manque la date du dépôt. • Le guichet donne un [nouvel] exemplaire du reçu.
Le numéro sur l’emballage est illisible. • Vous collez une [nouvelle] étiquette sur le paquet.
Le frigo fait toujours du bruit. • Le service accepte un [nouvel] échange.
Le magasin a perdu ma demande. • Je complète un [nouveau] formulaire de réclamation.
Le sac du colis est percé. • Le livreur cherche un [nouvel] emballage.
Le clavier de prêt a deux touches cassées. • L’accueil me présente un [nouveau] clavier.
L’ampoule fournie est trop grande. • Elle prend une [nouvelle] ampoule pour la lampe.
La tige de la cafetière est tordue. • Le fabricant expédie une [nouvelle] tige.
Une roue se détache du chariot. • Mon collègue fixe une [nouvelle] roue.
Le premier devis dépasse mon budget. • Je demande une [nouvelle] offre de prix.
L’écran de contrôle affiche une erreur. • Nous attendons un [nouvel] avis du spécialiste.
Le premier réparateur est malade. • Un [nouveau] technicien reprend le dossier.
La batterie gonfle pendant la charge. • La boutique commande une [nouvelle] batterie.
La lame ne coupe plus. • Le vendeur installe une [nouvelle] lame sur le mixeur.
Le four reste froid. • Je demande un [nouvel] élément chauffant.
L’image du projecteur est floue. • Notre école commande un [nouvel] objectif.
La tablette se bloque après la réparation. • Le client signale un [nouveau] problème à la direction.
La boîte ne contient plus la notice. • Tu réclames un [nouveau] mode d’emploi.
Le lien reçu hier ne marche plus. • Le service m’envoie un [nouveau] lien de suivi.
La prise du sèche-linge a fondu. • Un [nouvel] électricien vérifie le branchement.
La porte du réfrigérateur ne s’ouvre plus. • Les clients attendent une [nouvelle] poignée de porte.
Mon casque grésille pendant les appels. • La vendeuse me propose un [nouveau] casque sans fil.
Le code de retour a expiré. • Vous créez un [nouveau] code sur le site.
La sonnerie de l’entrée reste muette. • Le concierge installe un [nouvel] interphone.
`)

export const echanges=makeBank('savA2','Devant un nom masculin, dites nouveau ou nouvel selon le premier son. Devant un nom féminin, dites nouvelle.',
  'Décrivez la solution avec nouveau, nouvel ou nouvelle.',retours.map(row=>{
    const [fait,phrase]=row.split(' • ')
    const adjectif=phrase.match(/\[([^\]]+)\]/)![1]
    const suite=phrase.split('] ')[1]
    const nom=suite.split(' ')[0].replace(/\.$/,'')
    const indice=adjectif==='nouvelle'?'une ':'un '
    const source=phrase.replace('['+adjectif+'] ','')
    const choix=['nouveau','nouvel','nouvelle'].filter(mot=>mot!==adjectif)
    return task(phrase,choix,source,'Ajoutez la forme correcte de « nouveau ».',
      fait+' Mot à utiliser · '+indice+nom+'. Quelle solution est possible ?',fait,
      adjectif==='nouvelle'?'« '+nom+' » est féminin. Écrivez « nouvelle ».':
      adjectif==='nouvel'?'« '+nom+' » est masculin et commence par une voyelle ou un h muet. Écrivez « nouvel ».':
      '« '+nom+' » est masculin et commence par '+(nom==='haut-parleur'?'un h aspiré':'une consonne')+'. Écrivez « nouveau ».')
  }),2)
