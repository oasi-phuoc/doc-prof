import { mathGlossaryFigureDescription } from '@/math/glossary-banks'
import { algebra } from './algebra'
import { coordinates, transformation } from './coordinates'
import { chart, measures } from './measures'
import { plane } from './plane'
import { solids } from './solids'
import { blue, mint, picture } from './marks'

const basicTopics: Record<string, string> = {
  parallele: 'figures/paralleles',
  perpendiculaire: 'figures/perpendiculaires',
  'axe-symetrie': 'transformations/axe-symetrie',
  milieu: 'transformations/milieu',
  rayon: 'proprietes-formes/rayon',
  diametre: 'proprietes-formes/diametre',
  centre: 'proprietes-formes/centre',
  addition: 'addition/addition',
  soustraction: 'soustraction/soustraction',
  multiplication: 'multiplication/multiplication',
  division: 'division/division',
  reste: 'division/reste',
}
export function diagramForGlossary(figure: string, legacyId?: string) {
  const key = legacyId ?? figure
  const name = figure.includes('/') ? figure : (basicTopics[key] ?? 'figures/' + key)
  const [topic, id] = name.split('/') as [string, string]
  const alt = mathGlossaryFigureDescription(name)
  if (topic === 'vocabulaire-formes') return
  if ((topic === 'reperage' && id !== 'milieu') || id === 'noeud') return coordinates(id) ?? plane(topic, id, alt)
  if (topic === 'transformations' || id === 'axe-symetrie' || id === 'milieu') return transformation(id)
  if (topic === 'lecture-graphiques') return chart(id)
  if (id === 'ellipse')
    return picture(
      'Une ellipse plus large que haute.',
      <ellipse cx="80" cy="40" rx="56" ry="30" fill={mint} stroke={blue} strokeWidth="2.4" />,
    )
  if (topic === 'vues-solides' || topic === 'volumes' || id === 'point-de-vue' || id === 'patron')
    return solids(topic, id, alt)
  if (topic === 'proprietes-formes') return plane(topic, id, alt) ?? solids(topic, id, alt)
  if (topic === 'grandeurs-mesures' || topic === 'conversions' || topic === 'perimetres')
    return measures(topic, id) ?? plane(topic, id, alt) ?? solids(topic, id, alt)
  if (topic === 'figures' || topic === 'aires') return plane(topic, id, alt)
  if (topic === 'pythagore') return plane(topic, id, alt) ?? algebra(topic, id, alt)
  return algebra(topic, id, alt)
}
