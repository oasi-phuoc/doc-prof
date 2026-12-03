import type { SanteActivity, SanteLevel } from './types'
import type { AnatomyTopic } from './anatomie'
import type { SanteDefinitionFormat, SantePracticeKind } from './pratique-types'

type Entry = readonly [SantePracticeKind, string, string, number]

export const santeDefinitionInstructions = {
  'definition-images': 'Cochez l’image qui correspond à la définition.',
  'definition-relier': 'Reliez chaque image à la bonne définition.',
} as const

export function santeDefinitionFormatFor(format?: SanteDefinitionFormat): keyof typeof santeDefinitionInstructions {
  return format === 'definition-relier' ? format : 'definition-images'
}

const anatomyActivities: readonly Entry[] = [
  ['vocabulaire', 'Vocabulaire illustré', 'Lisez le mot avec son article.', 1],
  ['relier', 'Relier les images aux mots', 'Reliez avec la règle chaque image au bon mot.', 6],
  ['genre', 'Classer selon le genre', 'Placez les mots dans la colonne Masculin ou Féminin.', 10],
  ['reperes', 'Nommer les parties numérotées', 'Regardez l’image. Écrivez un mot pour chaque numéro.', 6],
  ['texte', 'Texte à compléter', 'Regardez les images. Complétez chaque phrase avec un mot proposé.', 1],
  ['singulier', 'Mettre les mots au singulier', 'Réécrivez chaque mot au singulier avec son article défini.', 5],
  ['pluriel', 'Mettre les mots au pluriel', 'Réécrivez chaque mot au pluriel avec l’article « les ».', 5],
  ['articles', 'Choisir l’article', 'Complétez les phrases avec « le », « la », « l’ » ou « les ».', 10],
  ['definition', 'Définitions', santeDefinitionInstructions['definition-images'], 6],
  ['phrases', 'Écrire une phrase avec l’image', 'Regardez l’image. Conjuguez le verbe proposé. Complétez avec le mot illustré.', 5],
  ['dessiner', 'Dessiner la partie nommée', 'Dessinez dans chaque cadre la partie du corps ou l’organe indiqué.', 6],
  ['ecouter', 'CO — Compréhension orale', 'Écoutez chaque piste. Cochez la partie du corps correspondante.', 5],
]

const verbs: Entry = ['verbes', 'Relier les mots et les verbes', 'Reliez chaque partie du visage à son verbe. Puis dites une phrase avec chaque paire.', 8]

export const SANTE_PAIN_ARTICLES = ['à la', 'au', 'à l’', 'aux'] as const

const painActivities: readonly Entry[] = [
  ['vocabulaire', 'Vocabulaire illustré', 'Regardez les images. Lisez chaque mot avec son article.', 1],
  ['mal-preposition', 'Compléter « avoir mal à »', 'Complétez les phrases avec « [[em]]à la[[/em]] », « [[em]]au[[/em]] », « [[em]]à l’[[/em]] » ou « [[em]]aux[[/em]] ».', 10],
  ['mal-personne', 'Conjuguer « avoir mal à »', 'Écrivez une phrase avec le pronom et le nom donnés.\n[[em]]Exemple :[[/em]] « Je / tête » → « J’ai mal [[em]]à la[[/em]] tête. »', 6],
  ['mal-nombre', 'Changer le pluriel et le singulier', 'Changez le pronom et le nombre du nom.\n[[em]]Exemple :[[/em]] « Il a mal [[em]]au[[/em]] bras. » → « Ils ont mal [[em]]aux[[/em]] bras. »', 4],
  ['mal-image', 'Écrire des phrases avec des images', 'Regardez chaque image et écrivez une phrase avec « avoir mal à ».', 6],
  ['mal-comprendre', 'Comprendre une douleur', 'Lisez ce que dit chaque personne. Cochez la bonne réponse.', 8],
  ['mal-ecouter', 'Écouter et dire où j’ai mal', 'Écoutez le mot. Cochez la réponse qui indique la partie du corps entendue.', 8],
  ['mal-ecouter-situations', 'Écouter des situations de douleur', 'Écoutez la situation. Cochez la bonne réponse.', 8],
  ['mal-situation', 'Décrire une situation avec « avoir mal »', 'Écrivez ce que ressent la personne. Utilisez le mot entre parenthèses.', 6],
  ['mal-scene', 'Décrire une douleur illustrée', 'Écrivez une phrase avec « avoir mal » pour chaque personne de l’image.', 6],
]

const diseaseActivities: readonly Entry[] = [
  ['vocabulaire', 'Vocabulaire illustré des maladies', 'Regardez les images. Lisez chaque nom avec son article.', 1],
  ['relier', 'Relier les symptômes aux images', 'Reliez chaque image au nom du symptôme.', 6],
  ['genre', 'Classer les noms des symptômes', 'Placez chaque nom dans la colonne Masculin ou Féminin.', 8],
  ['articles', 'Choisir l’article du symptôme', 'Complétez avec « le », « la », « l’ » ou « les ».', 8],
  ['definition', 'Définitions des symptômes', santeDefinitionInstructions['definition-images'], 6],
  ['phrases', 'Écrire une phrase avec un symptôme', 'Regardez chaque image. Écrivez une phrase pour dire ce que vous ressentez. Utilisez « je ».', 6],
  ['texte', 'Compléter avec le vocabulaire des maladies', 'Complétez les phrases. Remettez les lettres dans l’ordre et aidez-vous des images.', 5],
]

const dentistActivities: readonly Entry[] = [
  ['vocabulaire', 'Vocabulaire illustré — Chez le dentiste', 'Regardez les images. Lisez les mots et les expressions.', 1],
  ['texte', 'Compléter le texte — Chez le dentiste', 'Complétez le texte avec les mots du vocabulaire.', 1],
  ['barrer', 'Barrer la mauvaise réponse — Chez le dentiste', 'Barrez la mauvaise réponse.', 6],
  ['repondre', 'Répondre au dentiste', 'Vous êtes chez le dentiste. Répondez aux questions.', 4],
]

const movementActivities: readonly Entry[] = [
  ['texte', 'Compléter avec le verbe aller', 'Complétez avec le verbe « aller ». Ajoutez « [[em]]à la[[/em]] », « [[em]]au[[/em]] », « [[em]]à l’[[/em]] », « [[em]]aux[[/em]] » ou « chez » quand un lieu ou une personne suit le verbe.', 8],
  ['repondre', 'Remplacer le lieu par un professionnel', 'Remplacez le lieu en gras par un professionnel. Utilisez « chez ».', 3],
]

export const santeAnatomyLevels: Record<AnatomyTopic, SanteLevel> = { corps: 'A1', visage: 'A1', organes: 'A2' }

export const santePracticeActivities: SanteActivity[] = [
  ...diseaseActivities.map(([kind, label, instruction, defaultCount]): SanteActivity => ({
    id: `maladies-${kind}-a1`, topic: 'maladies', level: 'A1', label, instruction,
    practice: { kind, lexicon: 'maladies', defaultCount },
  })),
  ...dentistActivities.map(([kind, label, instruction, defaultCount]): SanteActivity => ({
    id: `dentiste-${kind}-a1`, topic: 'dentiste', level: 'A1', label, instruction,
    practice: { kind, lexicon: 'dentiste', defaultCount },
  })),
  ...movementActivities.map(([kind, label, instruction, defaultCount]): SanteActivity => ({
    id: `soins-deplacements-${kind}-a1`, topic: 'soins', level: 'A1', label, instruction,
    practice: { kind, lexicon: 'deplacements', defaultCount },
  })),
  ...(['soins', 'pharmacie', 'specialistes'] as const).flatMap(lexicon => {
    const level = lexicon === 'specialistes' ? 'A2' : 'A1'
    const drills: readonly Entry[] = [
      ['relier', 'Relier les mots aux images', 'Reliez chaque mot à l’image qui correspond.', 6],
      ['definition', 'Définitions du vocabulaire', santeDefinitionInstructions['definition-images'], 6],
    ]
    return drills.map(([kind, label, instruction, defaultCount]): SanteActivity => ({
      id: `${lexicon}-${kind}-${level.toLowerCase()}`, topic: lexicon, label, level, instruction,
      practice: { kind, lexicon, defaultCount },
    }))
  }),
  { id: 'specialistes-vocabulaire-a2', topic: 'specialistes', level: 'A2', label: 'Vocabulaire illustré',
    instruction: 'Regardez les images. Lisez chaque nom avec son article.',
    practice: { kind: 'vocabulaire', lexicon: 'specialistes', defaultCount: 1 } },
  { id: 'specialistes-texte-a2', topic: 'specialistes', level: 'A2', label: 'Compléter avec le vocabulaire des spécialistes',
    instruction: 'Complétez chaque phrase avec le mot qui convient.',
    practice: { kind: 'texte', lexicon: 'specialistes', defaultCount: 9 } },
  ...(Object.keys(santeAnatomyLevels) as AnatomyTopic[]).flatMap((topic) => {
    const level = santeAnatomyLevels[topic]
    return [...anatomyActivities, ...(topic === 'visage' ? [verbs] : [])].filter(([kind]) => kind !== 'ecouter' || topic !== 'corps')
      .map(([kind, label, instruction, defaultCount]) => ({
      id: topic === 'corps' && kind === 'vocabulaire' && level === 'A1' ? 'corps-theorie-a1' : `${topic}-${kind}-${level.toLowerCase()}`,
      topic, label, level, instruction, practice: { kind, anatomy: topic, defaultCount },
      }))
  }),
  ...(['A1', 'A2'] as const).flatMap((level) =>
    painActivities.map(([kind, label, instruction, defaultCount]) => ({
      id: `douleurs-${kind}-${level.toLowerCase()}`, topic: 'douleurs', label, level, instruction,
      practice: { kind, defaultCount },
    })),
  ),
]
