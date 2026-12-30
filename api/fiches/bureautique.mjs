// Les fichiers d’origine restent dans docs. Le Worker seul peut servir les ZIP préparés.
import { readFile, mkdir, readdir, writeFile } from 'node:fs/promises'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { zipSync } from 'fflate'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '../../docs/logistique/bureautique')
const manifest = join(here, '../../src/logistique/bureautique/activites.json')
const target = join(here, '.bureautique')
const timestamp = new Date(2026, 0, 1)

function classify(name) {
  if (/^01-Donnees\.(pdf|docx)$/.test(name)) return 'donnees'
  if (/^02-[\w-]+\.(docx|xlsx|pptx)$/.test(name) || /^Annexe-[^/]+\.png$/.test(name)
    || /^Ressources\/[^/]+\.(jpg|pdf|docx|xlsx)$/.test(name)) return 'base'
  if (/^0[345]-[^/]+\.(pdf|docx|xlsx|pptx|ppsx|jpg)$/.test(name)) return 'resultat'
  throw new Error('Fichier non classé pour la bureautique • ' + name)
}

export async function prepareOfficePacks(output = target) {
  const rows = JSON.parse(await readFile(manifest, 'utf8'))
  const used = new Set()
  let files = 0
  await mkdir(output, { recursive: true })
  for (const { id, folder, kind, points } of rows) {
    if (!/^[a-zA-Z0-9-]+$/.test(id) || used.has(id) || !folder.endsWith('/' + id)
      || !/^(?:[A-Za-z0-9-]+\/)+[A-Za-z0-9-]+$/.test(folder)) throw new Error('Dossier incorrect • ' + id)
    used.add(id)
    const directory = join(root, folder)
    const entries = await readdir(directory, { withFileTypes: true, recursive: true })
    const packs = { donnees: {}, base: {}, resultat: {}, complet: {} }
    for (const item of entries.sort((a, b) => a.name.localeCompare(b.name, 'fr'))) {
      if (item.isDirectory()) continue
      if (!item.isFile()) throw new Error('Pièce jointe incorrecte • ' + id)
      const path = join(item.parentPath, item.name)
      const name = relative(directory, path).split(sep).join('/')
      const part = classify(name)
      const content = await readFile(path)
      if (!content.length || content.subarray(0, 42).toString().startsWith('version https://git-lfs.github.com')) {
        throw new Error('Pièce manquante • ' + path)
      }
      packs[part][name] = packs.complet[name] = content
      files++
    }
    if (!packs.donnees['01-Donnees.pdf'] || !Object.keys(packs.base).some(n => n.startsWith('02-Base.'))
      || !Object.keys(packs.resultat).some(n => n.startsWith('03-Resultat.'))
      || (kind === 'evaluation' && (!points || !packs.resultat['04-Bareme.pdf'] || !packs.resultat['04-Bareme.docx']))) {
      throw new Error('Activité incomplète • ' + id)
    }
    for (const [part, members] of Object.entries(packs)) {
      const zip = zipSync(members, { level: 0, mtime: timestamp })
      if (zip.byteLength > 25 * 1024 * 1024) throw new Error('Dossier supérieur à 25 Mio • ' + id)
      await writeFile(join(output, id + '-' + part + '.zip'), zip)
    }
  }
  return { activities: used.size, files, packs: used.size * 4 }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(await prepareOfficePacks())
}
