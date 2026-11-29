import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'

const require = createRequire(import.meta.url)
const { load, root } = require('./gattegno-loader.cjs')
const { currentLogistiquePublication } = load(root + '/src/logistique/approved-banks.ts')
const { modules } = JSON.parse(readFileSync(new URL('../src/logistique/curriculum.generated.json', import.meta.url), 'utf8'))
const targets = { maths: 30, verification: 50, situation: 20 }
const diplomas = ['CFC', 'AFP']
const args = process.argv.slice(2)
const wording = args.includes('--wording')
const filters = args.filter((arg) => arg !== '--wording')
const selectedModules = filters.length
  ? modules.filter(({ theme, code }) => filters.includes(theme) || filters.includes(code))
  : modules
const codes = new Set(selectedModules.map(({ code }) => code))

const counts = new Map()
const missingWording = new Set()
for (const unit of currentLogistiquePublication.units) {
  if (!codes.has(unit.module) || !Object.hasOwn(targets, unit.kind) || (wording && unit.wording)) continue
  if (wording) missingWording.add(unit.id)
  for (const diploma of unit.approvedFor) {
    const key = [diploma, unit.module, unit.kind].join('/')
    const ids = counts.get(key) ?? new Set()
    ids.add(unit.id)
    counts.set(key, ids)
  }
}

for (const diploma of diplomas) {
  const rows = selectedModules.filter(({ year }) => year[diploma]).map(({ code }) => {
    const available = Object.fromEntries(Object.keys(targets).map((kind) => [kind, counts.get([diploma, code, kind].join('/'))?.size ?? 0]))
    return [code, available]
  })
  if (!rows.length) continue
  console.log(`${diploma} · ${rows.length} modules`)
  let missing = 0
  for (const [module, available] of rows) {
    if (wording) {
      const { maths, verification, situation } = available
      if (maths + verification + situation === 0) continue
      missing += maths + verification + situation
      console.log(`${module} · ${maths} calculs · ${verification} vérifications · ${situation} mises en situation`)
      continue
    }
    const gaps = Object.keys(targets).map((kind) => Math.max(0, targets[kind] - available[kind]))
    missing += gaps.reduce((total, gap) => total + gap, 0)
    console.log(`${module}  ${available.maths}/30  ${available.verification}/50  ${available.situation}/20`)
  }
  console.log(wording ? `${missing} énoncés à relire pour ${diploma}` : `${missing} unités à compléter pour ${diploma}`)
}
if (wording) console.log(`${missingWording.size} énoncés distincts à relire`)
