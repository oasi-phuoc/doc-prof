import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import lessons from './theorie-pratique-v152.json'
import examples from './atelier-reperes-v1.json'

type Block = Exclude<GrammarTheoryBlock, { kind: 'page' }>
type Tone = NonNullable<Extract<Block, { kind: 'heading' }>['logistiqueFalcTone']>
type Layout = Extract<Block, { kind: 'list' }>['logistiqueGuide']

// These short explanations complement the illustrated core of the course.
// Keep the example and the practice question independent of the workshop answers.
export const extra: Record<string, [string, ...string[]]> = {
  '307': [
    'Contrôler sans deviner',
    'Un témoin signale un choc ou une température trop élevée. Il ne dit pas qui est responsable.',
    'Prenez une photo de la palette entière, puis une photo du défaut. Gardez le numéro du lot visible.',
    'Sur 20 livraisons, 2 ont un défaut. Le taux est de 2 ÷ 20 × 100 = {g}10 %{/g}.',
  ],
  '308': [
    'Distinguer les réglages de la balance',
    'Sans rien sur le plateau, vérifiez le {g}zéro{/g}.',
    'Posez le bac vide. La touche de {g}tare{/g} remet la balance à zéro avec le bac.',
    'L’{g}étalonnage{/g} compare la valeur affichée à une masse connue. Un spécialiste peut ensuite corriger le réglage.',
    'Si le plomb de contrôle est cassé, arrêtez d’utiliser la balance. Avertissez le responsable.',
  ],
  '406': [
    'Comparer les dates',
    'Un lot arrive lundi et expire vendredi. Un autre arrive mardi et expire jeudi. Les deux sont libres.',
    'En FIFO, prenez celui de lundi. En FEFO, prenez celui qui expire jeudi. Vérifiez toujours la règle du site.',
  ],
  '801': [
    'Choisir la bonne lecture',
    'Un code QR a trois grands repères carrés. Sur un Data Matrix, deux bords pleins forment un L.',
    'Une étiquette {g}RFID{/g} contient une puce. Les ondes radio permettent de la lire sans la voir.',
    'Deux lectures du même identifiant ne prouvent pas que deux colis sont arrivés.',
  ],
}

function section(text: string, tone: Tone, items: string[], guide?: Layout): Block[] {
  return [
    { kind: 'heading', sub: true, text, logistiqueFalcTone: tone },
    { kind: 'list', items, ...(guide && { logistiqueGuide: guide }) },
  ]
}

export function guidedLogistiqueTheory(unit: LogistiqueUnit): LogistiqueUnit {
  if (unit.kind !== 'theorie' || !unit.falcBlocks) return unit
  const code = unit.module as keyof typeof lessons
  const lesson = lessons[code]
  const example = examples[code]
  if (!lesson || !example) return unit
  const falcBlocks = { ...unit.falcBlocks }
  for (const diploma of unit.approvedFor) {
    const original = falcBlocks[diploma]
    if (!original) continue
    const start = original.findIndex((block) => block.kind === 'heading' && block.logistiqueFalcTone)
    if (start < 0) continue
    const additional = extra[code]
    falcBlocks[diploma] = [
      ...original.slice(0, start),
      ...section('Objectif', 'notion', [lesson.goal], 'goal'),
      ...section(
        'Mots',
        'chiffre',
        lesson.words.map(([term, meaning]) => '{g}' + term + '{/g} ' + meaning),
        'words',
      ),
      ...section('Je découvre', 'action', [example.trace], 'discovery'),
      ...section('Je comprends', 'notion', [example.meaning], 'explanation'),
      ...original.slice(start),
      ...(additional ? section(additional[0], 'action', additional.slice(1), 'explanation') : []),
      ...section('Attention', 'vigilance', [example.check], 'warning'),
      ...section('J’utilise', 'action', [lesson.prompt], 'trial'),
      ...section('Je vérifie', 'chiffre', [lesson.answer], 'solution'),
      ...section('Je retiens', 'notion', [example.action], 'summary'),
    ]
  }
  return { ...unit, falcBlocks }
}
