import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const { load, root } = require('./gattegno-loader.cjs')
const { currentLogistiquePublication, logistiquePublication } = load(root + '/src/logistique/approved-banks.ts')
const source = logistiquePublication('logistique-implantations-stockage-v006')
const glossaries = source.units.filter(({ kind }) => kind === 'glossaire').map(({ module, blocks, illustrations, approvedFor }) => ({
  module, approvedFor,
  entries: blocks.map((block) => {
    const match = block.kind === 'paragraph' && block.text.match(/^\{g\}(.+?)\{\/g\}\s*[—–-]\s*(.+)$/s)
    if (!match) throw new Error(`Entrée de glossaire illisible dans le module ${module}`)
    const [, term, definition] = match
    return { term, definition, figure: illustrations?.[term] }
  }),
}))

if (process.argv.includes('--audit')) {
  const registry = new Map(currentLogistiquePublication.units.filter(({ kind }) => kind === 'glossaire')
    .map(({ module, illustrations }) => [module, illustrations]))
  let total = 0
  let photographs = 0
  let examples = 0
  for (const { module, entries, approvedFor } of glossaries) {
    const rows = registry.get(module)
    if (Object.keys(rows ?? {}).length !== entries.length) throw new Error(`Taille du glossaire différente : ${module}`)
    const used = new Set()
    let photos = 0
    let models = 0
    for (const { term } of entries) {
      const figure = rows[term]
      if (!figure?.alt?.trim() || !figure.src.endsWith('.webp') || used.has(figure.src) || !existsSync(root + '/public' + figure.src)) {
        throw new Error(`Image manquante, dupliquée ou invalide : ${module} / ${term}`)
      }
      if (!/\/(?:commun|glossaire)\//.test(figure.src) && !approvedFor.every((diploma) => figure.src.includes(`/${diploma.toLowerCase()}/`))) {
        throw new Error(`Image hors du domaine autorisé : ${module} / ${term}`)
      }
      used.add(figure.src)
      if (/-photo-v\d+\.webp$/.test(figure.src)) photos += 1
      if (/-exemple-v\d+\.webp$/.test(figure.src)) models += 1
    }
    photographs += photos
    examples += models
    total += entries.length
    console.log(models ? `${module} · ${photos + models}/${entries.length} illustrées (${photos} photos, ${models} exemples)`
      : `${module} · ${photos}/${entries.length} photos`)
  }
  const illustrated = photographs + examples
  console.log(`${illustrated}/${total} notions illustrées · ${photographs} photos et ${examples} exemples · ${total - illustrated} à illustrer`)
  process.exit(0)
}

const python = fileURLToPath(new URL('./logistique-glossary-art.py', import.meta.url))
const render = spawnSync('python3', [python], { cwd: root, input: JSON.stringify(glossaries), stdio: ['pipe', 'inherit', 'inherit'] })
if (render.error || render.status !== 0) throw render.error ?? new Error('La préparation des illustrations a échoué.')
