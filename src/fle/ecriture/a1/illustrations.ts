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
}

export function writingImage(unit: string, title: string): Illustration | undefined {
  const image = scenes[unit]?.[title]
  if (image) return ['/lib/images/grammaire/fle/' + image[0] + '.webp', image[1]]
}
