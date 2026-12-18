// Chaque série reprend la notion de la fiche. Le mot désigne ce qu’il faut
// retrouver sur l’image, même pour les mots ajoutés en dehors des dix dossiers.
const models: Record<string, string[]> = {
  'a2-l01': ['Sur une grande affiche, je reconnais @.', 'Sur une petite carte, je vois @.', 'Voici un bon exemple pour illustrer @.'],
  'a2-l02': ['Je viens de voir @.', 'Nous venons de repérer @.', 'Lina vient de photographier @.'],
  'a2-l03': ['Je vais vous montrer @.', 'Nous allons chercher @.', 'Vous allez voir @.'],
  'a2-l04': ['J’ai trouvé @.', 'Karim a choisi @.', 'Nous avons repéré @.'],
  'a2-l05': ['Sara est venue présenter @.', 'Nous sommes allés voir @.', 'Je suis revenu pour filmer @.'],
  'a2-l06': ['Pouvez-vous montrer @ ?', 'Tu reconnais @ ?', 'Est-ce que vous voyez @ ?'],
  'a2-l07': ['Au club, il y a des photos. On y voit @.', 'Je regarde cette affiche. J’y vois @.', 'Voici notre album. On y trouve @.'],
  'a2-l08': ['Je dessinerai @.', 'Nous présenterons @.', 'Vous verrez @ sur notre affiche.'],
  'a2-l09': ['La carte que je cherche montre @.', 'Voici une image qui représente @.', 'Sur le dessin que vous avez choisi, on voit @.'],
  'a2-l10': ['Qui a demandé à voir @ ?', 'Avez-vous retrouvé @ ?', 'Est-ce que vous avez vu @ ?'],
  'a2-l11': ['Je cherche @ depuis cinq minutes.', 'Dans un instant, vous verrez @.', 'Il y a une heure, j’ai choisi @.'],
  'a2-l12': ['Je choisis une image. Je la montre. On voit @.', 'Je trouve le dessin et je le garde. Il représente @.', 'Je regarde cette photo et je l’aime bien. On y voit @.'],
  'a2-l13': ['Je lui montre @.', 'Je leur fais découvrir @.', 'Je lui propose de dessiner @.'],
  'a2-l14': ['Si nous sortons, je vous montrerai @.', 'Si vous regardez bien, vous verrez @.', 'Si je peux, je photographierai @.'],
  'a2-l15': ['Il faut que je montre @.', 'Il faut que vous trouviez @.', 'Il faut que nous puissions reconnaître @.'],
  'a2-l16': ['Avant, je dessinais souvent @.', 'À chaque séance, nous cherchions @.', 'Chaque année, le club présentait @.'],
  'a2-l17': ['Je prends cette image pour présenter @.', 'Je prépare une affiche, donc je dessine @.', 'Je vous aide pour cet exercice. Je vous montre @.'],
  'a2-l18': ['Je trouve plus facile de dessiner @.', 'Je vois moins bien @ sans mes lunettes.', 'Ce dessin est aussi clair que le précédent. Il montre @.'],
  'a2-l19': ['J’apprends à dessiner @.', 'Je décide de représenter @.', 'Je commence à reconnaître @.'],
  'a2-l20': ['Des images, j’en ai deux. Je cherche celle qui montre @.', 'Nous en avons trois. Une de ces cartes montre @.', 'Voici mes photos. J’en choisis une qui montre @.'],
  'a2-l21': ['Je ne trouve pas @.', 'Je ne vois plus @.', 'Je n’oublie jamais de montrer @.'],
  'a2-l22': ['Je choisis cette image parce que je reconnais @.', 'À cause du reflet, je distingue mal @.', 'Je garde ce dessin parce que je veux présenter @.'],
  'a2-l23': ['D’abord, je vous présente @.', 'Ensuite, je montre @.', 'Enfin, je décris @.'],
  'a2-l24': ['Je connais le mot, mais je cherche @ sur la fiche.', 'Je ne vois pas tout. En revanche, je reconnais @.', 'Le dessin est petit, mais je vois bien @.'],
}

export function caption(lesson: string, word: string, index: number) {
  const options = models[lesson]
  return options[index % options.length].replace('@', word)
}
