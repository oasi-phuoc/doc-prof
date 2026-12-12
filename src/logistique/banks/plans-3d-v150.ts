import curriculum from '../curriculum.generated.json'
import { distributionCurriculum } from '../distribution-curriculum'
import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDiploma } from '../catalog'
import type { LogistiqueDocumentQuestion } from '../tables'
import foundation from './plans-3d/100.json'
import customerService from './plans-3d/200.json'
import procurement from './plans-3d/300.json'
import warehousing from './plans-3d/400.json'
import production from './plans-3d/500.json'
import distribution from './plans-3d/600.json'
import finance from './plans-3d/700.json'
import computing from './plans-3d/800.json'
import projects from './plans-3d/900.json'

export const LOGISTIQUE_PLANS_3D_MODULES_REVISION = 'logistique-plans-3d-modules-v150'

type Scenario = {
  module: string
  title: string
  context: string
  stations: string[][]
  plan?: boolean
  questions: string[][]
}

const scenarios: readonly Scenario[] = [
  ...procurement, ...warehousing, ...distribution, ...foundation, ...customerService, ...production,
  ...finance, ...computing, ...projects,
]
const diplomasByModule = new Map<string, LogistiqueDiploma[]>()
for (const { code, year } of curriculum.modules) diplomasByModule.set(code, year.AFP == null ? ['CFC'] : ['AFP', 'CFC'])
for (const { code } of distributionCurriculum) diplomasByModule.set(code, ['CFC'])

function figure(module: string, view: 'scene' | 'plan', alt: string): LogistiqueDocumentQuestion['figure'] {
  const base = `/assets/logistique/${module[0]}00/${module}/commun/log-${module}-cas-3d-${view}`
  return {
    src: `${base}-eleve-schema-v001.webp`,
    correctionSrc: `${base}-corrige-schema-v001.webp`,
    alt,
    caption: view === 'scene' ? 'Vue 3D de la situation.' : 'Vue de dessus des zones à repérer.',
  }
}

export const logistiquePlans3DModules = scenarios.map((scenario): Extract<LogistiqueUnit, { kind: 'situation' }> => {
  const { module, title, context, stations, plan, questions } = scenario
  const approvedFor = diplomasByModule.get(module)
  if (!approvedFor) throw new Error(`Module absent du programme de logistique : ${module}`)
  const rows = stations.map(([name, , details], index) => [`${'ABCD'[index]} · ${name}`, details!])
  const legend = rows.map(([label]) => label).join(', ')
  return {
    id: `log-${module}-situation-plan-3d`,
    module, kind: 'situation', revision: LOGISTIQUE_PLANS_3D_MODULES_REVISION, approvedFor,
    prompt: context,
    answer: questions.map(([, answer]) => answer!).join('\n'),
    table: {
      presentation: 'plan-3d', supportOnce: true, title,
      headers: ['Repère sur le plan', 'Données de la situation'],
      rows,
      questions: questions.map(([prompt, answer], index) => ({
        prompt: prompt!, answer: answer!, points: 2,
        responseLines: { kind: 'simple', count: 2 },
        ...(index === 0 || (index === 1 && plan)
          ? { figure: figure(module, index === 0 ? 'scene' : 'plan', `${index === 0 ? 'Vue 3D' : 'Vue de dessus'}. ${legend}`) }
          : {}),
      })),
    },
  }
})
