import type { SanteActivity, SanteLevel } from './types'
import type { AnatomyTopic } from './anatomie'
import type { SanteDefinitionFormat, SantePracticeKind } from './pratique-types'

type Entry = readonly [SantePracticeKind, string, string, number]

export const santeDefinitionInstructions: Record<SanteDefinitionFormat, string> = {
  definition: 'Lisez chaque définition. Écrivez le mot avec son article.',
  'definition-qcm': 'Cochez la bonne réponse à côté de chaque définition.',
  'definition-images': 'Cochez l’image qui correspond à la définition.',
  'definition-relier': 'Reliez chaque image à la bonne définition.',
}

const anatomyActivities: readonly Entry[] = [
  ['vocabulaire', 'Vocabulaire illustré', 'Lisez le mot avec son article. Écoutez l’enregistrement lorsqu’il est proposé.', 1],
  ['relier', 'Relier les images aux mots', 'Reliez avec la règle chaque image au bon mot.', 6],
  ['genre', 'Classer selon le genre', 'Placez les mots dans la colonne Masculin ou Féminin.', 10],
  ['reperes', 'Nommer les parties numérotées', 'Regardez l’image. Écrivez un mot pour chaque numéro.', 6],
  ['reperes-qcm', 'Identifier les parties numérotées (QCM)', 'Cochez le mot qui correspond à chaque numéro.', 6],
  ['texte', 'CE — Compléter un texte', 'Lisez le texte. Complétez-le avec les mots proposés.', 1],
  ['singulier', 'Mettre les mots au singulier', 'Réécrivez chaque mot au singulier avec son article défini.', 5],
  ['pluriel', 'Mettre les mots au pluriel', 'Réécrivez chaque mot au pluriel avec l’article « les ».', 5],
  ['articles', 'Choisir le, la, l’ ou les', 'Complétez les phrases avec « le », « la », « l’ » ou « les ».', 10],
  ['definition', 'Définitions', santeDefinitionInstructions.definition, 6],
  ['phrases', 'PE — Écrire une phrase avec l’image', 'Regardez l’image. Conjuguez le verbe proposé. Complétez avec le mot illustré.', 5],
  ['dessiner', 'Dessiner la partie nommée', 'Dessinez dans chaque cadre la partie du corps ou l’organe indiqué.', 6],
  ['ecouter', 'CO — Compréhension orale', 'Écoutez chaque piste. Cochez la partie du corps correspondante.', 5],
]

const verbs: Entry = ['verbes', 'PO — Relier les mots et les verbes', 'Reliez chaque partie du visage à son verbe. Puis dites une phrase avec chaque paire.', 8]

const painActivities: readonly Entry[] = [
  ['mal-preposition', 'Compléter « avoir mal à »', 'Complétez avec « à la », « au », « à l’ » ou « aux ».', 10],
  ['mal-preposition-qcm', 'Choisir la forme de « avoir mal à » (QCM)', 'Cochez « à la », « au », « à l’ » ou « aux » dans la phrase.', 10],
  ['mal-personne', 'Conjuguer « avoir mal à »', 'Écrivez une phrase avec le pronom et le nom donnés. « Je / tête » donne « J’ai mal à la tête. »', 6],
  ['mal-nombre', 'Passer du singulier au pluriel ou l’inverse', 'Changez le pronom et le nombre du nom. « Il a mal au bras. » devient « Ils ont mal aux bras. »', 4],
  ['mal-image', 'Écrire « avoir mal à » à partir d’une image', 'Regardez chaque image et écrivez une phrase qui commence par « J’ai mal ».', 6],
  ['mal-comprendre', 'CE — Comprendre une douleur (QCM)', 'Lisez ce que dit chaque personne. Cochez la bonne réponse.', 8],
  ['mal-ecouter', 'CO — Écouter et dire où j’ai mal', 'Écoutez le mot. Cochez la phrase qui indique la bonne partie du corps.', 8],
  ['mal-situation', 'Décrire une situation avec « avoir mal »', 'Écrivez ce que ressent la personne. Utilisez le mot entre parenthèses.', 6],
  ['mal-scene', 'Décrire une douleur illustrée', 'Écrivez une phrase avec « avoir mal » pour chaque personne de l’image.', 6],
]

export const santeAnatomyLevels: Record<AnatomyTopic, SanteLevel> = { corps: 'A1', visage: 'A1', organes: 'A2' }

export const santePracticeActivities: SanteActivity[] = [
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
