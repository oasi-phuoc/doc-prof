// Une situation d’écriture peut avoir un autre sujet que la lecture du même numéro.
// Le titre, dans son sous-thème, associe le dessin au texte des deux niveaux.
type Illustration = [fichier: string, description: string]
const scenes: Record<string, Record<string, Illustration>> = {
  vieClasse: {
    'Le film commence': ['lectures/a1/scenes/vieClasse-01', 'Une élève prend des notes devant un écran de projection.'],
    'Un livre pour deux': ['parcours/a2-mot-livre', 'Un livre bleu entrouvert.'],
    'Le premier jour de Nazar': ['lexique/casier', 'Un sac et un manteau sont rangés dans un casier.'],
    'Le téléphone de garde': ['lectures/a1/scenes/vieClasse-05', 'Une élève remet un mot à son professeur à la porte de la classe.'],
    'À qui la parole ?': ['vocabulaire/lever-la-main', 'Leïla lève la main au-dessus de son cahier.'],
    'La dictée trop rapide': ['lexique/eleve', 'Une élève écrit dans son cahier.'],
    'Une place près du tableau': ['lexique/salle-de-classe', 'Des rangées de tables font face au tableau.'],
    'Le travail en binôme': ['lectures/a1/scenes/vieClasse-19', 'Un élève lit une question sur une fiche. Sa camarade écrit.'],
    'Sans photo de la classe': ['lexique/telephone-portable', 'Une personne tient son téléphone devant elle.'],
    'Le bruit des chaises': ['lectures/a1/scenes/vieClasse-11', 'Les élèves déplacent les chaises pour former un cercle.'],
  },
  'a1-l07': {
    'Deux messages à Sierre': ['lexique/telephone-portable', 'Une personne consulte son téléphone.'],
    'Le cours à la radio': ['parcours/a2-mot-radio', 'Une radio avec son antenne dépliée.'],
    'La piscine une semaine sur deux': ['lexique/piscine', 'Une piscine couverte avec des lignes de nage.'],
    'Un retard sur la ligne 4': ['parcours/a2-mot-bus', 'Un bus de ville.'],
    'Une visite avant midi': ['parcours/a2-mot-musee', 'Un squelette de dinosaure et des fossiles dans une salle du musée.'],
    'Le lien de la visioconférence': ['parcours/a2-mot-ordinateur', 'Un ordinateur portable ouvert.'],
    'Le calendrier des vacances': ['lexique/agenda', 'Un agenda ouvert avec un ruban entre les pages.'],
    'Deux cours à la même heure': ['lectures/a1/scenes/horaires-08', 'Une élève consulte son téléphone près de la voiture de son moniteur de conduite.'],
    'La salle à libérer': ['parcours/a2-mot-danse', 'Deux personnes dansent ensemble.'],
    'La fiche de présence': ['lectures/a1/scenes/horaires-07', 'Un lecteur note des dates à côté de son livre ouvert.'],
  },
  campus: {
    'L’italien en salle 12': ['parcours/a2-mot-escalier', 'Un escalier mène à l’étage.'],
    'Le bureau du professeur Martin': ['lectures/a1/scenes/campus-02', 'Deux élèves discutent près d’un guichet de l’école.'],
    'L’ascenseur derrière les plantes': ['parcours/a2-mot-ascenseur', 'Les portes de l’ascenseur sont ouvertes.'],
    'Une table pour midi': ['lexique/cantine', 'Des élèves déjeunent à la cantine.'],
    'Le ballon oublié': ['lexique/gymnase', 'Un banc, un panier de basket et des ballons dans le gymnase.'],
    'La cour des vélos': ['parcours/a2-mot-velo', 'Un vélo bleu avec un panier.'],
    'Le bâtiment vu du tram': ['parcours/a2-mot-ecole', 'Une école avec une grande horloge au-dessus de l’entrée.'],
    'Deux salles numéro 6': ['lectures/a1/scenes/campus-12', 'Une élève regarde un papier entre deux bâtiments de l’école.'],
    'Le silence à l’étage': ['lectures/a1/scenes/campus-18', 'Des étudiants lisent à des tables sur deux étages.'],
    'Une nouvelle salle de prière': ['parcours/a2-mot-couloir', 'Plusieurs portes donnent sur un couloir.'],
  },
  materiel: {
    'Une feuille par personne': ['parcours/a2-mot-feuille-de-papier', 'Une feuille de papier sans lignes.'],
    'Le premier calcul de la page': ['lectures/a1/scenes/materiel-01', 'Deux élèves regardent un livre de maths et l’un écrit dans son cahier.'],
    'Une panne d’encre': ['lexique/stylo', 'Un stylo à bille.'],
    'Le classeur de Malika': ['lexique/classeur', 'Un classeur avec des feuilles de papier.'],
    'Le mot à effacer': ['lexique/gomme', 'Une gomme à deux couleurs.'],
    'Le sac pour la sortie': ['lexique/sac', 'Un sac à dos ouvert avec des crayons et des cahiers.'],
    'Les photocopies du groupe': ['parcours/a2-mot-photocopie', 'Une feuille sort de la photocopieuse.'],
    'La consigne du surligneur': ['parcours/a2-mot-surligneur', 'Un surligneur jaune et son capuchon.'],
    'Le livre de prêt abîmé': ['lectures/a1/scenes/materiel-19', 'Une élève montre son livre à la bibliothécaire.'],
    'La boîte des crayons cassés': ['lexique/crayon', 'Un crayon avec une pointe bien taillée.'],
  },
}

export function writingImage(unit: string, title: string): Illustration | undefined {
  const image = scenes[unit]?.[title]
  if (image) return ['/lib/images/grammaire/fle/' + image[0] + '.webp', image[1]]
}
