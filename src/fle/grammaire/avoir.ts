// Quatre banques pour les métiers. Les formes élidées sont écrites comme
// dans la phrase complète, y compris dans la ligne à recopier.
export const avoir = {
  Je:'ai',Tu:'as',Il:'a',Elle:'a',On:'a',Nous:'avons',Vous:'avez',Ils:'ont',Elles:'ont',
}

export const avoirEndings = {
  choix: {
    Je:['un métier','20 ans','une pause à midi','un entretien demain','une clé','faim'],
    Tu:['un vélo','une question','un nouveau collègue','soif','une veste de travail','de la chance'],
    Il:['un atelier','un client','un casque bleu','une camionnette','mal au dos','des outils'],
    Elle:['un bureau','un rendez-vous','une blouse blanche','un diplôme','deux enfants','besoin de repos'],
    On:['une réunion','un problème','le temps','du travail','un nouveau chef','une idée'],
    Nous:['un magasin','des gants','un cours de français','une voiture','des clients','une heure de pause'],
    Vous:['un badge','une adresse','des lunettes','un stylo','un message','une minute'],
    Ils:['un chantier','deux apprentis','un garage','des bottes','des horaires fixes','un projet'],
    Elles:['une formation','des collègues','une salle de réunion','un contrat','des livres','une question à poser'],
  },
  trou: {
    Je:['un emploi','un téléphone','une carte de bus','mal à la tête','une collègue suisse','un sac à dos'],
    Tu:['un travail à Sion','une place dans le train','un cahier','peur du bruit','une bonne idée','un jour de congé'],
    Il:['un tablier','une boîte à outils','un patron','30 ans','un nouveau travail','un frère mécanicien'],
    Elle:['une cliente','une machine à coudre','un uniforme','une sœur dentiste','un ordinateur','un carnet'],
    On:['un four','un cours demain','un rendez-vous à neuf heures','chaud','un plan','besoin d’aide'],
    Nous:['un restaurant','un jardin','un examen lundi','une bonne équipe','des voisins','deux vélos'],
    Vous:['un permis de conduire','un billet','une carte de visite','une adresse à Genève','des questions','un instant'],
    Ils:['un camion','des outils de jardin','des casques','une boulangerie','un match ce soir','un emploi à Berne'],
    Elles:['des chaussures de travail','des vacances en août','des cours le soir','des amis à Lausanne','froid','trois clients'],
  },
} satisfies Record<'choix'|'trou', Record<keyof typeof avoir,string[]>>

// Les distracteurs appartiennent au même groupe. Chaque objet doit être
// identifiable sans lire une inscription ni deviner le métier de la personne.
export const avoirScenes:[string,string][][] = [
  [['artistes','Il a une guitare.'],['reportageA2','Il a une caméra.'],['adresse','Il a un colis.']],
  [['a1-l19','Elle a un casque de vélo.'],['a1-l02','Elle a une photo.'],['rituels','Elle a un réveil.']],
  [['couleurs','Le vendeur a deux tee-shirts.'],['viennoiseries','La boulangère a des croissants.'],['medicaments','La pharmacienne a un flacon.']],
  [['a1-l10','Le vendeur a une veste sur un cintre.'],['a2-l10','La cliente a un vélo.'],['a2-l14','Le client a une brochure ouverte.']],
  [['a1-l08','Elle a une serviette jaune.'],['voisinage','Elle a un panier de linge.'],['demenagementA2','Elle a un carton.']],
  [['a1-l06','Ils ont des boîtes aux lettres.'],['saladeA2','Ils ont des légumes.'],['logements','Ils ont un plan sur la table.']],
  [['soins','Elle a une trousse de secours.'],['symptomes','Il a un mouchoir.'],['patisseries','Ils ont deux gâteaux.']],
  [['a1-l09','Elle a deux portraits sur une feuille.'],['a2-l18','Elle a une carte sur la table.'],['outilsBureau','Elle a un ordinateur portable.']],
  [['depotA2','Il a un gilet jaune.'],['a2-l05','Il a une affiche.'],['venteLivresA2','Il a des livres.']],
  [['a1-l14','La cliente a une ordonnance.'],['marche','Le vendeur a des pommes.'],['boissons','Le serveur a un plateau.']],
  [['meteo','Il a un téléphone à la main.'],['monVisage','Il a un dessin du visage.'],['campus','Elle a des cahiers dans les bras.']],
  [['a2-l01','Ils ont des machines à laver.'],['tenue','Ils ont deux sacs à dos.'],['piqueNiqueA2','Ils ont un panier de pique-nique.']],
  [['a1-l17','La voyageuse a une valise.'],['chambre','La femme a une lampe sur son bureau.'],['a2-l13','La femme a deux billets en main.']],
  [['a1-l15','Elle a un sac à dos.'],['a1-l16','Le contrôleur a une casquette.'],['a1-l13','Le médecin a un stéthoscope.']],
  [['a2-l11','Ils ont une salade.'],['preparatifsA2','Ils ont une guirlande de fête.'],['poterieA2','Ils ont de l’argile.']],
  [['pannes','Elle a un problème avec le robinet.'],['portrait','Il a un téléphone à l’oreille.'],['monCorps','Il a la main sur son épaule.']],
  [['a2-l04','Il a un passeport.'],['a2-l16','Il a une feuille avec des cases de couleur.'],['accessoires','Il a une écharpe en main.']],
  [['recette','Il a un bocal de farine.'],['heureInvitation','Elle a une montre au poignet.'],['cadeaux','Elle a un bracelet en main.']],
]

export const avoirPrompts:[string,string][] = [
  ['ans','J’ai 25 ans.'],['faim','Tu as faim.'],['soif','Il a soif.'],
  ['froid','Elle a froid.'],['chaud','On a chaud.'],['peur','Nous avons peur.'],
  ['mal','Vous avez mal au dos.'],['besoin','Ils ont besoin de repos.'],['envie','Elles ont envie de sortir.'],
  ['travail','J’ai du travail.'],['métier','Tu as un métier.'],['emploi','Il a un emploi.'],
  ['collègue','Elle a une collègue.'],['pause','On a une pause.'],['réunion','Nous avons une réunion.'],
  ['rendez-vous','Vous avez rendez-vous lundi.'],['atelier','Ils ont un atelier.'],['stage','Elles ont un stage.'],
  ['contrat','J’ai un contrat.'],['diplôme','Tu as un diplôme.'],['permis','Il a le permis.'],
  ['formation','Elle a une formation.'],['cours','On a cours demain.'],['examen','Nous avons un examen.'],
  ['question','Vous avez une question.'],['projet','Ils ont un projet.'],['idée','Elles ont une idée.'],
  ['vélo','J’ai un vélo.'],['voiture','Tu as une voiture.'],['camion','Il a un camion.'],
  ['badge','Elle a un badge.'],['clé','On a une clé.'],['billets','Nous avons deux billets.'],
  ['adresse','Vous avez mon adresse.'],['téléphone','Ils ont un téléphone.'],['photos','Elles ont des photos.'],
  ['stylo','J’ai un stylo.'],['sac','Tu as un sac.'],['tablier','Il a un tablier.'],
  ['blouse','Elle a une blouse.'],['casque','On a un casque.'],['gants','Nous avons des gants.'],
  ['lunettes','Vous avez des lunettes.'],['outils','Ils ont des outils.'],['bottes','Elles ont des bottes.'],
  ['frère','J’ai un frère.'],['sœur','Tu as une sœur.'],['enfants','Il a deux enfants.'],
  ['maison','Elle a une maison.'],['jardin','On a un jardin.'],['amis','Nous avons des amis.'],
  ['temps','Vous avez le temps.'],['chance','Ils ont de la chance.'],['vacances','Elles ont des vacances.'],
]
