import {normalizeEditorialBank} from '../../src/tcf/editorial-json.mjs'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { buildGalleryCatalog, repositoryImages } from '../../scripts/image-gallery-catalog.mjs'
import { gallerySubjectTypes } from '../../scripts/gallery-subject-types.mjs'

// Même état du dépôt pour tous les contrôles en lecture seule.
let snapshot
const gallery = () => snapshot ??= buildGalleryCatalog(process.cwd())

test('gallery images are indexed once and logistics archives stay outside the catalogue', () => {
  const files = repositoryImages(process.cwd()).filter(file => !/^(docs|scripts|tmp)\//.test(file)), catalog = gallery()
  assert(catalog.length > 5700)
  const ids = new Set(catalog.map(i => i.id))
  assert.equal(ids.size, catalog.length)
  const logistics = files.filter(file => file.startsWith('public/assets/logistique/'))
  assert(logistics.some(file => file.endsWith('-archive.webp')))
  const revisions = JSON.parse(readFileSync('src/logistique/banks/ancienne-banque-visuels-v099.json', 'utf8'))
  for (const [oldFile, newFile] of Object.entries(revisions)) {
    assert(logistics.includes('public/assets/logistique/' + oldFile), oldFile)
    assert(ids.has('public/assets/logistique/' + newFile), newFile)
  }
  for (const file of logistics) {
    assert(!file.endsWith('.svg'), file)
    assert.equal(ids.has(file), !file.endsWith('-archive.webp') && !Object.hasOwn(revisions, file.slice('public/assets/logistique/'.length)), file)
  }
  for (const image of catalog) {
    assert(image.label && image.themes.length && image.types.length && image.collection)
    assert.equal(image.bytes, statSync(image.id).size)
    assert(image.src.startsWith('/'))
  }
  assert(!catalog.some(i => /^(docs|scripts|tmp|ref|références|references)\//i.test(i.id)))
  assert(catalog.some(i => i.id.startsWith('src/')))
  assert(catalog.some(i => i.id.includes('logos/')))
  assert.match(catalog.find(i => i.id.endsWith('/extension573-the-feuilles.png')).label, /thé/i)
  assert(catalog.find(i => i.id.endsWith('/extension573-cacao.webp')).themes.includes('Alimentation et boissons'))
  assert(catalog.some(i => i.types.includes('Scénario')))
  const example = catalog.find(i => i.src.endsWith('/fle/a1-l05-3-usage-2.webp'))
  assert.match(example.label, /stylo bleu/)
  assert.ok(example.themes.includes('FLE A1'))
  assert.ok(example.keywords.includes('Le verbe prendre au présent'))
  const stored = JSON.parse(readFileSync('src/gallery/catalog.generated.json', 'utf8'))
  assert.equal(stored.length, catalog.length, 'Relancer npm run gallery:index après une modification des images')
  for (const [i, image] of catalog.entries()) assert.deepEqual(stored[i], image, image.id)
})

test('reused clock choices stay searchable by time without inheriting unrelated exercise subjects', () => {
  const catalog = gallery()
  const clock = catalog.find(image => image.src.endsWith('/co834-horloge-1400-dessinee.webp'))
  assert(clock)
  assert(clock.types.includes('Heure et horloge'))
  assert(catalog.find(image => image.id.endsWith('/montre.webp')).types.includes('Heure et horloge'))
  const receipt = catalog.find(image => image.id.includes('montre-le-recu-de-sa-depense'))
  assert(receipt && !receipt.types.includes('Heure et horloge'))
  assert(clock.keywords.includes('14 heures'), 'Answer aliases remain searchable')
  const subject = [clock.label, clock.id, clock.keywords, ...clock.themes, ...clock.types].join(' ').toLowerCase()
  for (const unrelated of ['piscine', 'envoyer', 'achats', 'boulangerie']) assert(!subject.includes(unrelated), unrelated)
  assert(!clock.keywords.includes('À quelle heure'), 'The whole exercise question is not the image subject')
  assert(!clock.themes.includes('Transports'), 'A transport question does not turn its clock into a vehicle scene')
})

test('animal, plant, profession and illness filters preserve the actual meaning', () => {
  const catalog = gallery()
  const find = suffix => catalog.find(image => image.id.endsWith(suffix))
  const classes = JSON.parse(readFileSync('docs/gallery/classement-tcf-20261113.json'))
  const active = image => {
    const replacement = classes.replacements.find(row => row.original === image.src)
    return replacement ? catalog.find(row => row.src === replacement.path) : image
  }
  assert(catalog.every(image => !image.types.includes('Animal et végétal')))
  assert(active(find('/animaux-ferme-compagnie/chien.webp')).types.includes('Animal'))
  assert(active(find('/fruits/avocat.webp')).types.includes('Fruit'))
  assert(!active(find('/fruits/avocat.webp')).types.includes('Végétal'))
  assert(!active(find('/fruits/avocat.webp')).types.includes('Métier'))
  assert(!find('/qcm-audit/co306-couleur-rose-dessine.webp').types.includes('Végétal'), 'a pink swatch is not a flower')
  assert(!find('/qcm-audit/vocab-saumon.webp').types.includes('Animal'), 'a salmon fillet is food')
  assert(!find('/animaux-ferme-compagnie/niche.webp').types.includes('Animal'), 'a kennel is not an animal')
  const lawyer = find('/qcm-audit/co306-avocat-dessine.webp')
  assert(lawyer.types.includes('Métier'))
  assert(!lawyer.types.includes('Fruit'), 'a lawyer is not an avocado')
  assert(!lawyer.types.includes('Végétal'), 'a lawyer is not an avocado')
  const devices = catalog.filter(image => /\/sante\/(?:seringue|st[eé]thoscope|thermom[eè]tre)\.webp$/.test(image.id))
  assert(devices.length > 0)
  assert(devices.every(image => !image.types.includes('Maladie')), 'medical equipment is not an illness')
})

// Les listes de novembre restent la référence historique. Les images revues
// ensuite et les six sujets mutualisés en décembre ont leur propre empreinte.
const reviews = new Map(JSON.parse(readFileSync('docs/gallery/audit-mots-cles-tcf-20261117.json')).images
  .filter(image => image.status === 'visually_reviewed').map(image => [image.path, image]))
const transfers = new Map(JSON.parse(execFileSync('python3', ['-c', `
import csv,json
with open("docs/tcf/audit-images-tcf-tpf-20261209.csv",encoding="utf-8-sig") as source:
    print(json.dumps([[r["Image avant"], [r["Image en service"], r["Empreinte avant"], r["Empreinte après remplacement"]]]
        for r in csv.DictReader(source) if r["Décision"].startswith("Visuel partagé remplacé")]))
`])))
function approvedImage(path, sha256) {
  const transfer = transfers.get(path)
  if (transfer) {
    const [target, before, after] = transfer
    assert.equal(before, sha256, path)
    assert.equal(createHash('sha256').update(readFileSync('public' + target)).digest('hex'), after, target)
    return target
  }
  const expected = reviews.get(path)?.sha256 ?? sha256
  assert.equal(createHash('sha256').update(readFileSync('public' + path)).digest('hex'), expected, path)
  return path
}

test('gallery replacements require approved images and retain the original bytes', () => {
  const classes = JSON.parse(readFileSync('docs/gallery/classement-tcf-20261113.json'))
  const manifest = new Map(JSON.parse(readFileSync('docs/tcf/images-generees.json')).images.map(image => [image.path, image]))
  const initialVersions = new Map(JSON.parse(readFileSync('docs/gallery/fonds-initiaux-conserves-20261122.json')).images.map(image => [image.path, image]))
  const catalog = new Map(gallery().map(image => [image.src, image]))
  const hash = path => createHash('sha256').update(readFileSync(`public${path}`)).digest('hex')
  for (const image of classes.images) {
    const initial = initialVersions.get(image.path)
    if (initial) {
      assert.equal(initial.review_status, 'visually_reviewed')
      assert.equal(initial.original_bytes_preserved, true)
      const originalBytes = execFileSync('git', ['show', `${initial.source_commit}:public${initial.original_path}`], { maxBuffer: 32 * 1024 * 1024 })
      assert.equal(createHash('sha256').update(originalBytes).digest('hex'), image.sha256)
      assert(!manifest.has(image.path), 'retained initial backgrounds are gallery choices, not newly approved QCM replacements')
      assert(catalog.has(initial.corrected_path), 'the corrected version remains available alongside the original')
    } else assert.equal((manifest.get(image.path) ?? reviews.get(image.path))?.status, 'visually_reviewed', image.path)
    const current = approvedImage(image.path, image.sha256)
    if (current !== image.path) {
      assert(catalog.get(current)?.types.includes('Scénario'), current)
      continue
    }
    // The historical manifest predates the four more specific subject types.
    assert(image.types.filter(type => !['Objet', 'Végétal'].includes(type)).every(type => catalog.get(image.path).types.includes(type)))
  }
  for (const replacement of classes.replacements) {
    // En décembre, deux gestes du vocabulaire ont été remplacés par leur
    // variante validée. Contrôler aussi l’original dans la version précédente.
    if (['regarder-une-peinture', 'se-saluer-sous-la-pluie'].some(name =>
      replacement.original === `/lib/images/vocabulaire/actions/${name}.webp`)) {
      const before = execFileSync('git', ['show', `776da8c83^:public${replacement.original}`], { maxBuffer: 32 * 1024 * 1024 })
      assert.equal(createHash('sha256').update(before).digest('hex'), replacement.original_sha256)
      assert.equal(hash(replacement.original), replacement.sha256)
      assert.equal(reviews.get(replacement.original)?.sha256, replacement.sha256)
    } else assert.equal(hash(replacement.original), replacement.original_sha256, replacement.original)
    const target = approvedImage(replacement.path, replacement.sha256)
    assert(catalog.has(target), target)
    assert(catalog.has(replacement.original))
    assert(!catalog.get(replacement.original).types.includes('Version antérieure'))
  }
})

test('visual search keywords exclude exercise prompts and audio transcriptions', () => {
  const catalog = gallery()
  const find = suffix => catalog.find(image => image.id.endsWith(suffix))
  const clock = find('/qcm-audit/co834-horloge-1000-dessinee.webp')
  assert(clock.keywords.toLowerCase().includes('horloge'))
  assert(!clock.keywords.includes('Quelle heure'))
  assert(!clock.keywords.includes('co834-horloge'))
  const scenes = JSON.parse(readFileSync('src/tcf/association-image-themes.json')).sources
  for (const scene of scenes) {
    const image = catalog.find(entry => entry.src === scene.image)
    if (image) assert(!image.keywords.includes(scene.transcription))
  }
})

test('CFR A2 situation scenes and a reviewed context reuse are searchable as scenarios', () => {
  const catalogue = new Map(gallery().map(image => [image.src, image]))
  const exercises = normalizeEditorialBank(JSON.parse(readFileSync('src/tcf/content/a1-a2/co.json')))
  const scenes = exercises.filter(ex => ex.type_exercice === 'association_images').flatMap(ex => ex.situations)
  assert.equal(scenes.length, 12)
  for (const scene of scenes) {
    assert(catalogue.get(scene.image).types.includes('Scénario'))
    assert(catalogue.get(scene.image).themes.includes('CO CFR A2'))
  }
  const reuses = JSON.parse(readFileSync('docs/gallery/co-cfr-a2-reuses-20261113.json')).reuses
  for (const reuse of reuses) {
    const source = exercises.find(ex => ex.id === reuse.source_id)
    const text = Array.isArray(source.support.transcription) ? source.support.transcription[reuse.audio_index - 1] : source.support.transcription
    assert.equal(createHash('sha256').update(text).digest('hex'), reuse.transcription_sha256)
    assert.equal(createHash('sha256').update(readFileSync('public' + reuse.path)).digest('hex'), reuse.sha256)
    assert(catalogue.get(reuse.path).types.includes('Scénario'))
    assert(catalogue.get(reuse.path).types.includes('Métier'))
  }
  assert(!catalogue.get('/lib/images/tcf/qcm-audit/co834-sac-vert-dessine.webp').types.includes('Scénario'), 'a QCM object is not promoted to a whole scene')
})

test('gallery uses the requested content categories and keeps originals and logos', () => {
  const catalog = gallery()
  const find = suffix => catalog.find(image => image.id.endsWith(suffix))
  const forbidden = ['Version antérieure', 'Logo et icône', 'Capture et référence']
  assert(catalog.every(image => image.types.every(type => !forbidden.includes(type))))
  assert(catalog.filter(image => image.id.includes('/logique/')).every(image => image.types.length === 1 && image.types[0] === 'Logique'))
  assert.deepEqual(find('/pays/suisse.webp').types, ['Pays et nationalité'])
  assert.deepEqual(find('/presenter/portugaise.webp').types, ['Pays et nationalité'])
  assert.deepEqual(find('/corps/bras.webp').types, ['Partie du corps'])
  assert.deepEqual(find('/maladies/grippe.webp').types, ['Maladie'])
  assert.deepEqual(find('/co306-horloge-0806-dessinee.webp').types, ['Heure et horloge'])
  assert(catalog.some(image => image.id.includes('logos/')))
})

test('food and vehicle types describe the illustrated subject, including ambiguous French words', () => {
  const classify = (label, types = ['Objet'], file = '/lib/images/tcf/qcm-audit/example.webp') => gallerySubjectTypes({ label, types, file })
  for (const [label, type] of [
    ['Des pommes', 'Fruit'], ['Des fruits de la passion', 'Fruit'], ['Un avocat', 'Fruit'],
    ['Des pommes de terre', 'Légume'], ['Des tomates et des courgettes', 'Légume'], ['Des lentilles alimentaires', 'Légume'],
    ['Une tarte aux pommes', 'Plat'], ['Une salade de tomates', 'Plat'], ['Des spaghetti au pesto', 'Plat'],
    ['Un bus', 'Véhicule'], ['Un vélo électrique', 'Véhicule'], ['Un camion de pompiers', 'Véhicule'],
    ['Une rose (fleur)', 'Végétal'], ['Des feuilles', 'Végétal'], ['Un chrysanthème', 'Végétal'],
  ]) assert.deepEqual(classify(label), [type], label)
  for (const label of ['Un billet de bus', 'Un casque de vélo', 'Une feuille de papier', 'Une feuille de PVC chauffée', 'Pêche à la ligne', 'Le vélo et la natation', 'Un avocat au tribunal']) {
    const types = label === 'Un avocat au tribunal' ? ['Métier'] : ['Objet']
    assert.deepEqual(classify(label, types), types, label)
  }
  assert.deepEqual(classify('Rose', ['Objet'], '/lib/images/tcf/qcm-audit/co306-couleur-rose-dessine.webp'), ['Objet'])
  assert.deepEqual(classify('La voiture', ['Scénario']), ['Scénario'])
  assert.deepEqual(classify('Un kiwi', ['Animal']), ['Animal'], 'the bird is not a fruit')
  assert.deepEqual(classify('Manger une pomme', ['Action']), ['Action'])
})

test('botanical category contains plants and excludes fruits, vegetables, meals and nonbotanical leaves', () => {
  const catalog = gallery()
  const plant = catalog.filter(image => image.types.includes('Végétal'))
  assert(plant.length > 80)
  assert(plant.every(image => !image.types.some(type => ['Fruit', 'Légume', 'Plat', 'Véhicule'].includes(type))))
  assert(plant.every(image => !/feuille de (?:papier|PVC)|couleur-rose/.test(image.label + image.src)))
  for (const image of catalog.filter(image => image.types.some(type => ['Fruit', 'Légume', 'Plat', 'Véhicule'].includes(type)))) {
    assert(!image.themes.includes('Végétal'))
    assert(!image.themes.includes('Végétaux'))
    assert(!image.themes.includes('Plantes'))
  }
  for (const type of ['Fruit', 'Légume', 'Plat', 'Véhicule']) assert(catalog.some(image => image.types.includes(type)))
  assert.deepEqual(catalog.find(image => image.src.endsWith('/extension573-cadeau-roman-fleurs.png')).types, ['Objet'], 'a book with flowers stays a group of objects')
})

test('gallery complements cover every announced subject with a reviewed full-size original', () => {
  const manifest = JSON.parse(readFileSync('docs/gallery/complements-20261116.json', 'utf8'))
  const catalog = new Map(gallery().map(image => [image.src, image]))
  const targets = { Fruit: 60, Légume: 64, Plat: 30, Véhicule: 30 }
  for (const [type, count] of Object.entries(targets)) assert.equal(manifest.subjects.filter(subject => subject.type === type).length, count)
  assert.equal(new Set(manifest.subjects.map(subject => subject.type + ':' + subject.label)).size, 184)
  for (const subject of manifest.subjects) {
    assert(['reused', 'visually_reviewed'].includes(subject.status), `Unfinished subject: ${subject.label}`)
    const current = approvedImage(subject.path, subject.sha256)
    if (current !== subject.path) {
      assert(catalog.get(current)?.types.includes('Scénario'), current)
      assert.equal(catalog.get(current).label.toLowerCase().replace(/^(un|une) /, ''), subject.label)
      assert([...catalog.values()].some(image => image.types.includes(subject.type) && image.src.endsWith('/' + subject.label + '.webp')))
    } else assert(catalog.get(subject.path)?.types.includes(subject.type), `${subject.label}: ${subject.type}`)
  }
  assert.equal(manifest.images.length, manifest.jobs.length)
  for (const image of manifest.images) {
    assert.equal(image.status, 'visually_reviewed')
    assert(image.width >= 1200 && image.height >= 900 && Math.abs(image.width / image.height - 4 / 3) < .002)
    assert(image.review_note && image.reviewer && image.prompt && image.reference_sha256 && image.source_sha256)
    assert.equal(statSync('public' + image.path).size, image.bytes)
    assert.equal(createHash('sha256').update(readFileSync('public' + image.path)).digest('hex'), image.sha256)
    assert(catalog.get(image.path)?.themes.includes('Style TCF validé'))
  }
})

test('Gattegno keeps nominal clues after food and vehicle reclassification', () => {
  const pictures = JSON.parse(readFileSync('src/francais/phrase-tcf-pictures.generated.json', 'utf8'))
  const labels = new Set(pictures.map(image => image.label))
  for (const label of ['pomme', 'avocat', 'tomate', 'pizza', 'bus', 'ramboutan', 'topinambour', 'lasagnes', 'camion de pompiers']) {
    assert(labels.has(label), `Missing illustrated Gattegno noun: ${label}`)
  }
})

test('school, household and furniture complements are reviewed, searchable and complete', () => {
  const manifest = JSON.parse(readFileSync('docs/gallery/objets-20261116.json', 'utf8'))
  const catalog = new Map(gallery().map(image => [image.src, image]))
  const visualReviews = new Map(JSON.parse(readFileSync('docs/gallery/audit-mots-cles-tcf-20261117.json')).images.filter(image => image.status === 'visually_reviewed').map(image => [image.path, image]))
  assert.equal(manifest.images.length, 58)
  assert.equal(new Set(manifest.images.map(image => image.path)).size, 58)
  for (const image of manifest.images) {
    assert.equal(image.status, 'visually_reviewed')
    assert(image.review_note && image.source_sha256 && image.reference_sha256)
    assert(image.width >= 1200 && image.height >= 900 && Math.abs(image.width / image.height - 4 / 3) < .002)
    assert.equal(createHash('sha256').update(readFileSync('public' + image.path)).digest('hex'), image.sha256)
    assert.equal(statSync('public' + image.path).size, image.bytes)
    assert.deepEqual(catalog.get(image.path).types, ['Objet'])
    assert.equal(catalog.get(image.path).label, visualReviews.get(image.path)?.visual_label ?? image.label)
    assert(catalog.get(image.path).themes.includes(image.subtype))
  }
  for (const subject of manifest.subjects) assert.equal(subject.status, 'visually_reviewed')
})

test('daily-life illustrations keep reviewed originals and searchable family names', () => {
  const manifest = JSON.parse(readFileSync('docs/gallery/quotidien-20261116.json', 'utf8'))
  const catalog = new Map(gallery().map(image => [image.src, image]))
  const visualReviews = new Map(JSON.parse(readFileSync('docs/gallery/audit-mots-cles-tcf-20261117.json')).images.filter(image => image.status === 'visually_reviewed').map(image => [image.path, image]))
  assert.equal(manifest.jobs.length, 161)
  assert(manifest.images.length > 0 && manifest.images.length <= manifest.jobs.length)
  assert.equal(new Set(manifest.images.map(image => image.path)).size, manifest.images.length)
  for (const image of manifest.images) {
    assert.equal(image.status, 'visually_reviewed')
    assert(image.review_note && image.source_sha256 && image.reference_sha256)
    assert(image.width >= 1200 && image.height >= 900 && Math.abs(image.width / image.height - 4 / 3) < .002)
    assert.equal(createHash('sha256').update(readFileSync('public' + image.path)).digest('hex'), image.sha256)
    assert.equal(statSync('public' + image.path).size, image.bytes)
    assert.deepEqual(catalog.get(image.path).types, ['Objet'])
    assert.equal(catalog.get(image.path).label, visualReviews.get(image.path)?.visual_label ?? image.label)
    assert(catalog.get(image.path).themes.includes(image.subtype))
  }
  for (const subject of manifest.subjects) {
    if (subject.status === 'visually_reviewed') assert(catalog.has(subject.path))
    else assert(!manifest.images.some(image => image.id === subject.job), 'unfinished subjects are never published')
  }
})

test('November 17 image additions are searchable WebP variants', () => {
  const manifest = JSON.parse(readFileSync('docs/gallery/ajouts-20261117.json', 'utf8'))
  const catalog = new Map(gallery().map(image => [image.src, image]))
  assert.equal(new Set(manifest.images.map(image => image.path)).size, manifest.images.length)
  for (const image of manifest.images) {
    assert.equal(image.status, 'visually_reviewed')
    assert(image.path.endsWith('.webp'))
    assert.equal(image.width / image.height, 4 / 3)
    approvedImage(image.path, image.sha256)
    const indexed = catalog.get(image.path)
    assert(indexed, `Missing gallery image: ${image.path}`)
    assert.equal(indexed.label, reviews.get(image.path)?.visual_label ?? image.label)
    assert.deepEqual(indexed.types, [image.type])
    assert(indexed.keywords.includes(image.aliases[0]))
  }
})


test('immutable weather illustrations retain descriptive labels and search terms', () => {
  const catalog = new Map(gallery().map(image => [image.src, image]))
  const media = JSON.parse(readFileSync('docs/grammaire/implementation/decrire-media-manifest.json'))
  assert.equal(media.images.length, 8)
  for (const image of media.images) {
    const entry = catalog.get(image.src)
    assert.equal(entry.label, image.alt)
    assert(entry.themes.includes('Temps et météo'))
    assert(!/^[a-f0-9]{64}$/.test(entry.label))
    assert.equal(createHash('sha256').update(readFileSync('public' + image.src)).digest('hex'), image.sha256)
  }
})
