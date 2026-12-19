export type AnatomyTopic = 'corps' | 'visage' | 'organes'
export type AnatomyTerm = {
  id: string
  singular: string
  plural: string
  article: 'le' | 'la' | 'l’'
  gender: 'm' | 'f'
  shownPlural: boolean
  image: string
  audio?: string
  definitions: readonly [string, string, string]
  action: string
}

export const ANATOMY_IMAGES = '/lib/images/sante/anatomie/'
const corpusImages = '/lib/images/vocabulaire/corps/'
const vocabularyAudio = '/lib/audio/vocabulaire/'

function term(
  id: string, singular: string, plural: string, article: AnatomyTerm['article'], gender: AnatomyTerm['gender'],
  image: string, audio: string | undefined, action: string, definitions: AnatomyTerm['definitions'], shownPlural = false,
): AnatomyTerm {
  return {
    id, singular, plural, article, gender, shownPlural,
    image: image.startsWith('/') ? image : image.startsWith('+') ? ANATOMY_IMAGES + image.slice(1) + '.webp' : corpusImages + image + '.webp',
    audio: audio ? vocabularyAudio + audio + '.mp3' : undefined,
    action, definitions,
  }
}

const tete = term('tete', 'tête', 'têtes', 'la', 'f', '+vocab/tete', 'sante/tete', 'Je tourne|la tête.', [
  'C’est la partie tout en haut du corps.', 'On peut la tourner pour regarder sur le côté.', 'Elle porte les cheveux et le visage.',
])

export const anatomyVocabulary: Record<AnatomyTopic, readonly AnatomyTerm[]> = {
  corps: [
    tete,
    term('epaule', 'épaule', 'épaules', 'l’', 'f', '+vocab/epaule', 'sante/epaule', 'Je hausse|les épaules.', [
      'Elle relie le bras au haut du corps.', 'Une bretelle de sac repose à cet endroit.', 'On peut la hausser pour dire qu’on ne sait pas.',
    ]),
    term('bras', 'bras', 'bras', 'le', 'm', '+vocab/bras', 'corps/bras', 'Je lève|le bras.', [
      'Il va de l’épaule à la main.', 'On le lève pour demander la parole.', 'Le coude se trouve au milieu de cette partie.',
    ]),
    term('coude', 'coude', 'coudes', 'le', 'm', '+vocab/coude', 'corps/coude', 'Je plie|le coude.', [
      'Cette articulation permet de plier le bras.', 'On le pose parfois sur la table en s’appuyant.', 'Il se trouve entre le haut du bras et l’avant-bras.',
    ]),
    term('main', 'main', 'mains', 'la', 'f', '/lib/images/grammaire/fle/parcours/a2-mot-main.webp', 'corps/main', 'Je salue|avec la main.', [
      'Elle se trouve au bout du bras.', 'On l’ouvre pour prendre un objet.', 'Elle comprend la paume et les doigts.',
    ]),
    term('doigt', 'doigt', 'doigts', 'le', 'm', '+vocab/doigt', 'corps/doigt', 'Je montre|avec le doigt.', [
      'On en compte cinq sur une main.', 'On peut en utiliser un pour montrer quelque chose.', 'Le pouce en est un.',
    ]),
    term('ventre', 'ventre', 'ventres', 'le', 'm', '+vocab/ventre', 'corps/ventre', 'Je pose la main|sur le ventre.', [
      'Le nombril se trouve à cet endroit.', 'Cette partie est devant, sous la poitrine.', 'La ceinture du pantalon passe autour de cette zone.',
    ]),
    term('dos', 'dos', 'dos', 'le', 'm', '+vocab/dos', 'corps/dos', 'Je me couche|sur le dos.', [
      'C’est l’arrière du tronc.', 'On y porte souvent son sac à deux bretelles.', 'Cette partie touche le dossier de la chaise.',
    ]),
    term('jambe', 'jambe', 'jambes', 'la', 'f', '+vocab/jambe', 'corps/jambe', 'Je tends|la jambe.', [
      'On s’appuie dessus pour marcher.', 'Le genou permet de plier cette partie.', 'Cette partie relie la hanche au pied.',
    ]),
    term('genou', 'genou', 'genoux', 'le', 'm', '/lib/images/fle/parcours/sante-genou.webp', 'corps/genou', 'Je plie|le genou.', [
      'Cette articulation permet de plier la jambe.', 'Elle se trouve entre la cuisse et le bas de la jambe.', 'Elle touche le sol quand on s’agenouille.',
    ]),
    term('pied', 'pied', 'pieds', 'le', 'm', '+vocab/pied', 'corps/pied', 'Je pose|le pied par terre.', [
      'Il entre dans une chaussure.', 'Il touche le sol quand on se tient debout.', 'Le talon et les orteils en font partie.',
    ]),
    term('orteil', 'orteil', 'orteils', 'l’', 'm', '+vocab/orteil', 'corps/orteil', 'Je bouge|les orteils.', [
      'C’est l’un des petits doigts du pied.', 'On en compte cinq au bout de chaque pied.', 'Le gros est placé du côté intérieur du pied.',
    ]),
  ],
  visage: [
    tete,
    term('cheveux', 'cheveu', 'cheveux', 'le', 'm', '+vocab/cheveux', 'objets/cheveux', 'Je brosse|mes cheveux.', [
      'Ils poussent sur le cuir chevelu.', 'On peut les attacher avec un élastique.', 'Le coiffeur les coupe.',
    ], true),
    term('visage', 'visage', 'visages', 'le', 'm', '+vocab/visage', 'corps/visage', 'Je lave|mon visage.', [
      'C’est l’avant de la tête.', 'On y voit les yeux, le nez et la bouche.', 'On le reconnaît lorsqu’on retrouve une personne.',
    ]),
    term('front', 'front', 'fronts', 'le', 'm', '+vocab/front', 'corps/front', 'Je touche|mon front.', [
      'Il se situe au-dessus des sourcils.', 'Il est entre les cheveux et les sourcils.', 'On y pose parfois la main pour sentir la chaleur.',
    ]),
    term('oeil', 'œil', 'yeux', 'l’', 'm', '+vocab/oeil', 'sante/oeil', 'Je ferme|un œil.', [
      'Je peux en fermer un pour faire un clin d’œil.', 'Il est entouré par des paupières.', 'C’est un organe qui permet de voir.',
    ]),
    term('yeux', 'œil', 'yeux', 'l’', 'm', '+vocab/yeux', 'objets/yeux', 'Je regarde|avec les yeux.', [
      'Je les ouvre pour regarder.', 'On peut en avoir deux de couleur marron.', 'Les lunettes se placent devant eux.',
    ], true),
    term('cils', 'cil', 'cils', 'le', 'm', '+vocab/cils', 'corps/cil', 'Je protège mes yeux|avec mes cils.', [
      'Ces petits poils se trouvent au bord des paupières.', 'On y met du mascara pour les colorer.', 'Ils aident à protéger les yeux de la poussière.',
    ], true),
    term('sourcils', 'sourcil', 'sourcils', 'le', 'm', '+vocab/sourcils', 'corps/sourcil', 'Je fronce|les sourcils.', [
      'Ce sont les deux lignes de poils au-dessus des yeux.', 'On les fronce parfois quand on n’est pas content.', 'On les lève souvent quand on est surpris.',
    ], true),
    term('nez', 'nez', 'nez', 'le', 'm', '+vocab/nez', 'corps/nez', 'Je sens|avec le nez.', [
      'Il se trouve entre les yeux et la bouche.', 'Il permet de sentir les odeurs.', 'On le mouche avec un mouchoir.',
    ]),
    term('oreilles', 'oreille', 'oreilles', 'l’', 'f', '+vocab/oreilles', 'corps/oreille', 'J’écoute|avec les oreilles.', [
      'Elles sont sur les côtés de la tête.', 'Elles permettent d’entendre.', 'On peut y porter des boucles.',
    ], true),
    term('joues', 'joue', 'joues', 'la', 'f', '+vocab/joues', 'corps/joue', 'Je gonfle|les joues.', [
      'Elles se trouvent à gauche et à droite du nez et de la bouche.', 'Elles peuvent rougir quand on a chaud.', 'On peut les gonfler en gardant de l’air dans la bouche.',
    ], true),
    term('bouche', 'bouche', 'bouches', 'la', 'f', '+vocab/bouche', 'corps/bouche', 'Je parle|avec la bouche.', [
      'Je l’ouvre pour parler et manger.', 'La langue et les dents se trouvent à l’intérieur.', 'On peut l’ouvrir très grand en bâillant.',
    ]),
    term('dents', 'dent', 'dents', 'la', 'f', '/lib/images/fle/parcours/sante-dents.webp', 'corps/dent', 'Je mords|avec les dents.', [
      'Elles servent à mordre et à mâcher.', 'On les brosse avec du dentifrice.', 'Le dentiste les contrôle.',
    ], true),
    term('langue', 'langue', 'langues', 'la', 'f', '+vocab/langue', 'objets/langue', 'Je goûte|avec la langue.', [
      'Elle aide à reconnaître le goût des aliments.', 'On peut la tirer hors de la bouche.', 'Elle bouge pour aider à parler.',
    ]),
    term('levres', 'lèvre', 'lèvres', 'la', 'f', '+vocab/levres', 'corps/lèvres', 'Je souris|avec les lèvres.', [
      'Elles bordent l’ouverture de la bouche.', 'On peut les colorer avec du rouge.', 'Elles s’écartent lorsqu’on sourit.',
    ], true),
    term('cou', 'cou', 'cous', 'le', 'm', '+vocab/cou', 'corps/cou', 'Je tourne|le cou.', [
      'Il relie la tête au reste du corps.', 'On y enroule une écharpe.', 'Il se situe au-dessus des épaules.',
    ]),
    term('menton', 'menton', 'mentons', 'le', 'm', '+vocab/menton', 'corps/menton', 'Je lève|le menton.', [
      'C’est la partie basse du visage, sous la bouche.', 'Il peut toucher le haut de la poitrine quand on baisse la tête.', 'On y pose parfois la main quand on réfléchit.',
    ]),
  ],
  organes: [
    term('cerveau', 'cerveau', 'cerveaux', 'le', 'm', '+vocab/cerveau', 'nourriture/cerveau', 'Je réfléchis|avec mon cerveau.', [
      'Il se trouve à l’intérieur de la tête.', 'Il nous aide à penser et à nous souvenir.', 'Il commande de nombreux mouvements.',
    ]),
    term('coeur', 'cœur', 'cœurs', 'le', 'm', '+vocab/coeur', 'objets/coeur', 'J’écoute|les battements du cœur.', [
      'Il bat dans la poitrine.', 'Il envoie le sang dans le corps.', 'On sent ses battements s’accélérer quand on court.',
    ]),
    term('poumons', 'poumon', 'poumons', 'le', 'm', '+vocab/poumons', 'corps/poumon', 'Je remplis|mes poumons d’air.', [
      'Ces deux organes se remplissent d’air quand on inspire.', 'Ils se trouvent dans la poitrine, de chaque côté du cœur.', 'Ils permettent à l’oxygène de passer dans le sang.',
    ], true),
    term('foie', 'foie', 'foies', 'le', 'm', '+vocab/foie', 'corps/foie', 'Je repère|le foie sur le dessin.', [
      'Ce grand organe se trouve surtout à droite, sous les côtes.', 'Il produit la bile, qui aide à digérer les graisses.', 'Il transforme et stocke certains nutriments.',
    ]),
    term('estomac', 'estomac', 'estomacs', 'l’', 'm', '+vocab/estomac', 'corps/estomac', 'Je repère|l’estomac sur le schéma.', [
      'Il reçoit les aliments qui arrivent de l’œsophage.', 'Il mélange les aliments avec des sucs digestifs.', 'Il a la forme d’une poche dans le haut du ventre.',
    ]),
    term('reins', 'rein', 'reins', 'le', 'm', '+vocab/reins', 'objets/rein', 'Je repère|les reins sur le dessin.', [
      'Ces deux organes ressemblent à des haricots.', 'Ils filtrent le sang et produisent l’urine.', 'Ils sont situés derrière les autres organes du ventre, près du dos.',
    ], true),
    term('intestin-grele', 'intestin grêle', 'intestins grêles', 'l’', 'm', '+vocab/intestin-grele', 'corps/intestin-grele', 'Je repère|l’intestin grêle au centre.', [
      'Ce long tube fin forme des boucles dans le ventre.', 'Il reçoit le contenu de l’estomac.', 'Il absorbe la plupart des nutriments issus de la digestion.',
    ]),
    term('gros-intestin', 'gros intestin', 'gros intestins', 'le', 'm', '+vocab/gros-intestin', 'corps/gros-intestin', 'Je repère|le gros intestin sur le schéma.', [
      'Ce tube plus large entoure une grande partie de l’intestin grêle.', 'Il récupère une partie de l’eau qui reste après la digestion.', 'Il reçoit le contenu de l’intestin grêle et participe à la formation des selles.',
    ]),
    term('vessie', 'vessie', 'vessies', 'la', 'f', '+vocab/vessie', 'corps/vessie', 'Je montre|la vessie sous les reins.', [
      'Cette poche contient l’urine avant son évacuation.', 'Elle se trouve tout en bas du ventre.', 'Deux tubes la relient aux reins.',
    ]),
    term('rate', 'rate', 'rates', 'la', 'f', '+vocab/rate', 'corps/rate', 'Je repère|la rate à gauche du corps.', [
      'Elle se situe sous les côtes à gauche du corps.', 'Elle aide à filtrer le sang et à se défendre contre certaines infections.', 'Elle se trouve près de l’estomac, à gauche.',
    ]),
  ],
}

export const extraPainTerms = [
  term('poignet', 'poignet', 'poignets', 'le', 'm', 'poignet', 'corps/poignet', '', [
    'Il relie la main à l’avant-bras.', 'On y porte une montre.', 'Il permet de bouger la main.',
  ]),
  term('cheville', 'cheville', 'chevilles', 'la', 'f', 'cheville', 'corps/cheville', '', [
    'Elle relie la jambe au pied.', 'Elle est au-dessus du pied.', 'Elle bouge quand on monte sur la pointe des pieds.',
  ]),
  term('gorge', 'gorge', 'gorges', 'la', 'f', 'cou', 'objets/gorge', '', [
    'On l’utilise pour avaler.', 'Elle peut être sèche après avoir beaucoup parlé.', 'Elle est à l’intérieur du cou.',
  ]),
]

export const anatomyLabel = (entry: AnatomyTerm, plural = entry.shownPlural) =>
  plural ? `les ${entry.plural}` : `${entry.article}${entry.article === 'l’' ? '' : ' '}${entry.singular}`

export const anatomyPainArticle = (entry: AnatomyTerm, plural = entry.shownPlural) =>
  plural ? 'aux' : entry.article === 'l’' ? 'à l’' : entry.gender === 'f' ? 'à la' : 'au'

export const anatomyPainPlace = (entry: AnatomyTerm, plural = entry.shownPlural) => {
  const article = anatomyPainArticle(entry, plural)
  return article + (article.endsWith('’') ? '' : ' ') + (plural ? entry.plural : entry.singular)
}
