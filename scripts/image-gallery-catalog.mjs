import {parseEditorialJson} from '../src/tcf/editorial-json.mjs'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { gallerySubjectTypes, gallerySubjectThemes } from './gallery-subject-types.mjs'

const IMAGE = /\.(?:png|jpe?g|webp|svg|gif|avif|bmp|ico)$/i
const norm = text => String(text).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/œ/g, 'oe').replace(/[’‘]/g, "'")
const pretty = text => text.replace(/[-_]/g, ' ').replace(/^./, c => c.toUpperCase())
const read = (root, file, fallback = []) => {
  try { return parseEditorialJson(readFileSync(path.join(root, file), 'utf8')) } catch { return fallback }
}
function walk(root, dir = '') {
  return readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(entry => {
    if (['node_modules', '.git', 'dist', '.vercel', '.codex', '.agents', 'work'].includes(entry.name)) return []
    const file = path.posix.join(dir, entry.name)
    return entry.isDirectory() ? walk(root, file) : IMAGE.test(file) ? [file] : []
  })
}
export function repositoryImages(root) {
  try {
    return [...new Set(execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], { cwd: root, maxBuffer: 32 * 1024 * 1024 }).toString().split('\0'))]
      .filter(file => !file.startsWith('work/') && IMAGE.test(file) && existsSync(path.join(root, file))).sort()
  } catch { return walk(root).sort() }
}

const RULES = [
  ['Alimentation et boissons', /aliment|nourriture|recette|restaurant|cuisine|dessert|fruit|legume|chocolat|cacao|\bcafe\b|\bthe\b|tarte|salade|boisson|boulanger|patisser|steak|poisson|viande/],
  ['Transports et voyages', /transport|voyag|avion|aeroport|train|\bbus\b|\btram\b|\bvelo\b|voiture|valise|passeport|billet|gare|bateau/],
  ['Logement et mobilier', /logement|maison|mobilier|meuble|appartement|canape|fauteuil|armoire|chaise|chambre|cuisine|\blit\b|table|salon/],
  ['Vêtements et accessoires', /vetement|accessoire|pantalon|robe|costume|chaussure|chemise|bijou|lunette|echarpe|manteau|sac/],
  ['Santé et corps', /sante|corps|medec|pharmac|hopital|malade|dentiste|douleur|ventre/],
  ['École et formation', /ecole|formation|classe|etudi|lycee|universit|enseign|scolaire|cahier|crayon|stylo/],
  ['Travail et métiers', /travail|metier|profession|emploi|bureau|artisan|entreprise|retraite/],
  ['Loisirs et culture', /loisir|culture|sport|musee|theatre|cinema|musique|livre|concert|bibliotheque|fete|anniversaire|cadeau/],
  ['Nature et animaux', /nature|animaux|animal|\bchats?\b|\bchiens?\b|oiseau|arbre|plante|fleur|jardin|montagne|\bmer\b|foret/],
  ['Ville et services', /ville|commerce|magasin|poste|banque|mairie|rue|parc|police|service/],
  ['Personnes et relations', /famille|personne|relation|emotion|sentiment|visage|couple|ami|enfant|femme|homme/],
  ['Temps et météo', /temps|meteo|horloge|cadran|calendrier|saison|pluie|soleil|neige/],
]

/** Index every repository image once, then enrich it from the existing banks. */
export function buildGalleryCatalog(root, files = repositoryImages(root)) {
  const metadata = new Map()
  const reviewedObjects = new Set()
  const associationScenes = new Set()
  const coSources = new Map()
  const curated = read(root, 'docs/gallery/classement-tcf-20261113.json', {})
  const classifications = new Map((curated.images ?? []).map(image => [image.path, image]))
  const replacementSources = new Map((curated.replacements ?? []).map(image => [image.path, image.original]))
  const keywordAudit = read(root, 'docs/gallery/audit-mots-cles-tcf-20261117.json', {})
  const auditsByPath = new Map((keywordAudit.images ?? []).map(image => [image.path, image]))
  const add = (src, data) => {
    if (typeof src !== 'string' || !src.startsWith('/')) return
    const previous = metadata.get(src) ?? { labels: [], themes: [], types: [], keywords: [] }
    for (const key of ['labels', 'themes', 'types', 'keywords']) previous[key].push(...(data[key] ?? []).filter(Boolean))
    metadata.set(src, previous)
  }
  const vocabFile = path.join(root, 'src/jeux/vocab-images.ts')
  if (existsSync(vocabFile)) {
    const text = readFileSync(vocabFile, 'utf8').split('export const VOCAB_IMAGE_THEMES')[1]
    if (text) {
      const themes = parseEditorialJson(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1).replace(/^\[\]\s*=\s*/, ''))
      for (const theme of themes) for (const word of theme.words) add(word.src, { labels: [word.label], themes: [theme.label] })
    }
  }
  for (const image of read(root, 'docs/tcf/images-generees.json', {}).images ?? []) {
    add(image.path, { labels: [image.label], types: image.gallery_types, themes: image.gallery_themes })
  }
  for (const manifest of ['docs/gallery/complements-20261116.json', 'docs/gallery/objets-20261116.json', 'docs/gallery/quotidien-20261116.json', 'docs/gallery/ajouts-20261117.json']) for (const image of read(root, manifest, {}).images ?? []) {
    if (image.status === 'visually_reviewed') {
      add(image.path, { labels: [image.label], types: [image.type], themes: [image.type, image.subtype, 'Style TCF validé'], keywords: image.aliases ?? [] })
      if (image.type === 'Objet') reviewedObjects.add(image.path)
    }
  }
  for (const image of read(root, 'public/lib/images/tcf/po/illustrations-manifest.json', {}).images ?? []) {
    add(image.path, { labels: [image.title && `${image.title} — scène ${image.step ?? ''}`], themes: [image.title], types: ['Scénario'], keywords: [image.action] })
  }
  const familyImageCopies = new Set()
  for (const manifest of ['media-supports', 'presentation-media', 'family-media']) {
    for (const image of read(root, `docs/grammaire/implementation/${manifest}.json`, {}).supports ?? []) {
      add(image.src, { labels: [image.alt], themes: ['Grammaire'], types: ['Illustration'] })
      const original = image.source?.path
      if (manifest === 'family-media' && original && original !== image.src && files.includes('public' + original)) {
        familyImageCopies.add('public' + image.src)
      }
    }
  }
  for (const { src, alt, categorie } of read(root, 'docs/grammaire/implementation/portraits-famille-a1.json', {}).supports ?? []) {
    add(src, { labels: [alt], types: ['Vocabulaire'], themes: ['Grammaire', 'FLE A1'], keywords: ['Famille', categorie ?? 'Portrait', 'C’est qui ?'] })
  }
  for (const { src, alt } of read(root, 'docs/grammaire/implementation/metiers-identite-a1.json', {}).supports ?? []) {
    add(src, { labels: [alt], types: ['Vocabulaire'], themes: ['Grammaire', 'FLE A1'], keywords: ['Métier', 'Faire connaissance'] })
  }
  for (const [file,label] of Object.entries({
    'carte-sara':'La carte d’identité de Sara', 'nom-sara':'Le nom de famille de Sara',
    'prenom-sara':'Le prénom de Sara', 'nationalite-sara':'La nationalité italienne',
    'portrait-sara':'Portrait de Sara', 'gateau-24':'L’âge · gâteau avec bougies 24',
    'ville-residence':'La ville de résidence', 'langue-parlee':'La langue parlée · Sara parle italien',
  })) add('/lib/images/grammaire/fle/identite/'+file+'.webp', {
    labels:[label], types:['Vocabulaire'], themes:['FLE A1','Identité'], keywords:['Se présenter','Faire connaissance'],
  })
  add('/lib/images/grammaire/fle/identite/suisse-voisins.webp', { labels: ['La Suisse et ses cinq pays voisins'], types: ['Vocabulaire'], themes: ['Grammaire', 'FLE A1'], keywords: ['Carte', 'Nationalités', 'France', 'Allemagne', 'Italie', 'Autriche', 'Liechtenstein'] })
  for (const { enonce, images } of Object.values(read(root, 'src/fle/dossier/trios.json', {}))) {
    for (const [answer, image] of Object.entries(images)) {
      add(image, { labels: [answer], types: ['Scène'], themes: ['Grammaire', 'FLE A1'], keywords: [enonce, 'Compréhension orale'] })
    }
  }
  const a1 = read(root, 'src/fle/parcours/lecons.json', {})
  for (const [n, lesson] of Object.entries({ 2: { alt: 'Noé montre une photo de famille.' }, ...a1 })) {
    add(`/lib/images/fle/parcours/${n}.webp`, {
      labels: [lesson.alt], types: ['Scène'], themes: ['Grammaire', 'FLE A1'], keywords: ['Communication'],
    })
  }
  for (const scene of Object.values(read(root, 'src/fle/parcours/situations.json', {}))) {
    add(scene.image, {
      labels: [scene.alt], types: ['Scène'], themes: ['Grammaire', 'FLE A1'], keywords: [scene.title, scene.reading.genre],
    })
  }
  for (const words of Object.values(read(root, 'src/fle/parcours/mots.json', {}))) {
    for (const [word, image] of words) {
      if (!image.startsWith('/lib/images/fle/parcours/')) continue
      add(image, { labels: [word], types: ['Vocabulaire'], themes: ['Grammaire', 'FLE A1'], keywords: ['Vocabulaire'] })
    }
  }
  for (const [name, word, level] of [['dents', 'les dents', 'A1'], ['gorge', 'la gorge', 'A2']]) {
    add(`/lib/images/fle/parcours/sante-${name}.webp`, {
      labels: [word], types: ['Partie du corps'], themes: ['Santé et corps', 'FLE ' + level], keywords: ['Vocabulaire'],
    })
  }
  for (const [name, label] of Object.entries(read(root, 'src/fle/dossier/illustrations.json', {}))) {
    add('/lib/images/grammaire/fle/lexique/' + name + '.webp', {
      labels: [label], types: ['Vocabulaire'], themes: ['Grammaire', 'FLE A1'], keywords: ['Lexique', label],
    })
  }
  for (const [title, { file, alt }] of Object.entries(read(root, 'src/fle/lectures/a1/scenes.json', {}))) {
    add('/lib/images/grammaire/fle/lectures/a1/scenes/' + file + '.webp', {
      labels: [title], themes: ['Grammaire', 'FLE A1'], keywords: [alt],
      types: ['Compréhension écrite', 'Production écrite'],
    })
  }
  for (const [file, label] of Object.entries({
    grand:'grand / grande', petit:'petit / petite', gros:'gros / grosse', mince:'mince', fort:'fort / forte', faible:'faible',
    corpulent:'corpulent / corpulente', svelte:'svelte', jeune:'jeune', vieux:'vieux / vieille',
    beau:'beau / belle', laid:'laid / laide', joli:'joli / jolie', moche:'moche', elegant:'élégant / élégante', neglige:'négligé / négligée',
    longs:'cheveux longs', courts:'cheveux courts', clairs:'œil clair, yeux clairs', fonces:'œil foncé, yeux foncés',
    lisses:'cheveux lisses', boucles:'cheveux bouclés', odette:'Odette', nolan:'Nolan',
  })) add('/lib/images/grammaire/fle/physique/' + file + '.webp', {
    labels: [label], types: ['Vocabulaire'], themes: ['Grammaire', 'FLE A1', 'La description physique'],
    keywords: ['Portrait', 'Adjectifs', label],
  })
  for (const [source, drawing] of Object.entries(read(root, 'src/fle/vocabulaire/dessins.json', {}))) {
    if (!drawing.startsWith('vocabulaire/')) continue
    const word = source.split('/').pop().replaceAll('-', ' ')
    add('/lib/images/grammaire/fle/' + drawing + '.webp', {
      labels: [word], types: ['Vocabulaire'], themes: ['Grammaire', 'FLE A1'],
      keywords: ['Lexique', source.startsWith('vocabulaire/metiers/') ? 'Métiers' : 'Vocabulaire', word],
    })
  }
  const wordDrawings = new Map(Object.entries(read(root, 'src/fle/vocabulaire/dessins-mots.json', {})))
  for (const [unit, cards] of Object.entries(read(root, 'src/fle/dossier/banques.json', {}))) {
    for (const { word, image } of cards) {
      const match = wordDrawings.get(word)
      if (!match || image !== '/lib/images/' + match.source + '.webp') continue
      add('/lib/images/grammaire/fle/' + match.dessin + '.webp', {
        labels: [word], types: ['Vocabulaire'], themes: ['Grammaire', /^a2-|A2$/.test(unit) ? 'FLE A2' : 'FLE A1'],
        keywords: ['Lexique', word],
      })
    }
  }
  const oralScenes = read(root, 'docs/grammaire/illustrations-jeux-de-roles.json', {})
  for (const [unit, { lesson, title, scene, src }] of Object.entries(oralScenes)) {
    // Les cartes qui reprennent l’image de la leçon gardent sa légende dans la galerie.
    const shared = src && !src.startsWith('/lib/images/grammaire/fle/po/')
    add(src ?? '/lib/images/grammaire/fle/roles/' + unit + '.webp', {
      labels: shared ? [] : [title], types: ['Scène'], themes: ['Grammaire', 'FLE ' + lesson.slice(0, 2).toUpperCase()],
      keywords: ['Production orale', 'Jeu de rôles', shared ? title : scene],
    })
  }
  const vocabularyA2 = Object.entries(read(root, 'src/fle/a2/words.json', {})).map(([word, [image]]) => [word, image])
  for (const lesson of read(root, 'src/grammaire/theory/fle/cours.json')) {
    if (lesson.level === 'A2') vocabularyA2.push(...lesson.words)
  }
  for (const [word, image] of vocabularyA2) {
    if (image.startsWith('/lib/images/grammaire/fle/parcours/a2-mot-')) {
      add(image, { labels: [word], types: ['Vocabulaire'], themes: ['Grammaire', 'FLE A2'], keywords: ['Vocabulaire'] })
    }
  }
  for (const level of ['a2', 'b1']) {
    for (const [lesson, pictures] of Object.entries(read(root, `src/fle/${level}/dossier-images.json`, {}))) {
      for (const [kind, alt] of Object.entries(pictures)) {
        add(`/lib/images/grammaire/fle/parcours/${lesson}-${kind}.webp`, {
          labels: [alt], types: ['Scène'], themes: ['Grammaire', 'FLE ' + level.toUpperCase()],
          keywords: [kind === 'oral' ? 'Communication' : 'Grammaire', lesson],
        })
      }
    }
  }
  for (const [file, alt] of Object.values(read(root, 'src/fle/a2/scenes.json', {}))) {
    add('/lib/images/grammaire/fle/parcours/' + file + '.webp', {
      labels: [alt], types: ['Scène'], themes: ['Grammaire', 'FLE A2'], keywords: ['Communication'],
    })
  }
  for (const [id, lesson] of Object.entries(read(root, 'src/fle/a2/lessons.json', {}))) {
    add('/lib/images/grammaire/fle/parcours/' + id + '.webp', {
      labels: [lesson.alt], types: ['Scène'], themes: ['Grammaire', 'FLE A2'], keywords: [lesson.title],
    })
  }
  for (const level of ['a1', 'a2']) {
    for (const sheet of read(root, `src/grammaire/theory/fle/${level}.json`)) {
      for (const { image, alt } of [sheet, ...sheet.exemples]) {
        if (!image.startsWith('/lib/images/grammaire/fle/')) continue
        add(image, { labels: [alt], types: ['Scène'], themes: ['Grammaire', `FLE ${sheet.level}`], keywords: [sheet.titre, sheet.lesson] })
      }
    }
  }
  for (const image of read(root, 'docs/grammaire/implementation/decrire-media-manifest.json', {}).images ?? []) {
    add(image.src, { labels: [image.alt], themes: ['Grammaire', 'Temps et météo'], types: ['Illustration'], keywords: [image.source?.path?.split('/').at(-1)?.replace(/\.webp$/, '')] })
  }
  for(const image of read(root,'docs/gattegno/illustrations-generation-20261114.json',{}).images??[])add(image.path,{labels:[image.label],themes:['Gattegno','Style TCF validé',image.category==='pronom'?'Pronoms personnels':'Verbes d’action'],types:[image.category==='pronom'?'Personnage':'Action']})
  for (const image of read(root, 'src/tcf/content/ce-art.json')) add(image.src, { labels: [image.label], types: ['Document'] })
  const healthTopics = { hygiene: 'Hygiène corporelle', alimentation: 'Habitudes alimentaires' }
  const healthScenes = read(root, 'src/sante/oral-scenes.json', {})
  const healthDocuments = read(root, 'src/sante/ce-art.json')
  for (const [topic, theme] of Object.entries(healthTopics)) {
    for (const scene of (healthScenes[topic] ?? []).filter(({ niveau }) => niveau === 'A2')) {
      for (const image of scene.images) add(image.src, { labels: [scene.titre], themes: [theme], types: ['Scénario'], keywords: [image.alt] })
    }
    for (const image of healthDocuments.filter(({ id }) => id.startsWith(`sante-${topic}-`))) {
      add(image.src, { labels: [image.label], themes: [theme], types: ['Document'], keywords: [image.genre] })
    }
  }
  for (const image of read(root, 'src/societe/ce-art.json')) add(image.src, { labels: [image.label], types: ['Document'] })
  for (const image of read(root, 'src/tcf/object-images.json')) add(image.image, { labels: [image.label], themes: [pretty(image.family ?? '')], types: ['Objet'], keywords: image.aliases })
  for (const image of classifications.values()) add(image.path, { labels: [image.label], themes: image.themes, keywords: image.aliases })
  const tcf = path.join(root, 'src/tcf/content')
  if (existsSync(tcf)) for (const level of ['a0-a1', 'a1-a2', 'a2-b1']) for (const skill of ['ce', 'co', 'pe', 'po']) {
    for (const ex of read(root, `src/tcf/content/${level}/${skill}.json`)) {
      const context = [ex.scenario && pretty(ex.scenario)]
      if (skill === 'co') {
        coSources.set(ex.id, ex)
        if (ex.type_exercice === 'association_images') {
          const levelTheme = level === 'a1-a2' ? 'CO CFR A2' : `CO ${level.toUpperCase()}`
          for (const situation of ex.situations ?? []) {
            if (!situation.image?.startsWith('/')) continue
            associationScenes.add(situation.image)
            add(situation.image, { types: ['Scénario'], themes: [...context, levelTheme, situation.dialogue == null ? 'Leurres CO' : 'Situations CO'],
              labels: [ex.scene] })
          }
        }
      }
      for (const q of ex.questions ?? []) {
        const texts = new Map((q.choix ?? []).map(c => [c.id, c.texte]))
        for (const c of [...(q.choix ?? []), ...(q.formes?.qcm_image?.choix ?? [])]) {
          // A reused choice depicts its answer, not every situation that asks about it.
          add(c.image, { labels: [c.texte ?? texts.get(c.id)] })
        }
      }
    }
  }
  for (const scene of read(root, 'src/tcf/association-image-themes.json', {}).sources ?? []) {
    const source = coSources.get(scene.exercise)
    if (!source) continue
    const support = source.support ?? {}, index = scene.dialogue - 1
    const text = Array.isArray(support.transcription) ? support.transcription[index] : support.transcription
    const audio = support.audios?.[index] ?? (index === 0 ? support.audio : undefined)
    if (audio !== scene.audio || text !== scene.transcription || createHash('sha256').update(text).digest('hex') !== scene.sourceSha256) continue
    associationScenes.add(scene.image)
    const levelTheme = source.niveau === 'A1-A2' ? 'CO CFR A2' : source.niveau === 'A0-A1' ? 'CO A1' : 'CO B1'
    add(scene.image, { types: ['Scénario'], themes: [levelTheme, 'Situations CO'], labels: [source.scene] })
  }
  for (const reuse of read(root, 'docs/gallery/co-cfr-a2-reuses-20261113.json', {}).reuses ?? []) {
    if (reuse.status !== 'visually_reviewed') continue
    const source = coSources.get(reuse.source_id)
    if (!source || source.niveau !== 'A1-A2') continue
    const support = source.support ?? {}, index = reuse.audio_index - 1
    const text = Array.isArray(support.transcription) ? support.transcription[index] : support.transcription
    const audio = support.audios?.[index] ?? (index === 0 ? support.audio : undefined)
    if (audio !== reuse.audio || typeof text !== 'string' || createHash('sha256').update(text).digest('hex') !== reuse.transcription_sha256) continue
    associationScenes.add(reuse.path)
    add(reuse.path, { types: ['Scénario'], themes: ['CO CFR A2', 'Situations CO', reuse.label] })
  }
  const placeholder = path.join(root, 'docs/vie-scolaire/illustration-provisoire.webp')
  const schoolPlaceholder = existsSync(placeholder) ? readFileSync(placeholder) : undefined
  const schoolFolder = 'public/lib/images/vie-scolaire/'
  const schoolVisuals = read(root, 'src/vie-scolaire/illustrations.json', {})
  const indexedFiles = new Set(files)
  const archivedLogisticsMedia = new Set(Object.keys(read(root, 'src/logistique/banks/ancienne-banque-visuels-v099.json', {}))
    .map(file => 'public/assets/logistique/' + file))
  return files.filter(file => {
    // Les documents sources des cours et des examens restent hors de la galerie publique.
    if (familyImageCopies.has(file) || /^(?:docs|scripts|tmp|ref|références|references)\//i.test(file)) return false
    if (archivedLogisticsMedia.has(file) || (file.startsWith('public/assets/logistique/') && file.endsWith('-archive.webp'))) return false
    if (!file.startsWith(schoolFolder)) return true
    const visual = schoolVisuals[file.slice(schoolFolder.length, -'.webp'.length)]
    const hasOriginal = visual?.source && indexedFiles.has('public' + visual.source)
    if (!schoolPlaceholder && !hasOriginal) return true
    const contents = readFileSync(path.join(root, file))
    if (schoolPlaceholder?.equals(contents)) return false
    return !hasOriginal || createHash('sha256').update(contents).digest('hex') !== visual.sha256
  }).map(file => {
    const src = file.startsWith('public/') ? '/' + file.slice(7) : '/' + file
    const meta = metadata.get(src) ?? { labels: [], themes: [], types: [], keywords: [] }
    const stem = path.basename(file, path.extname(file)).replace(/^(?:extension573|co\d+|co-personnages-\d+|vocab)-/, '').replace(/-dessine[es]?$/, '')
    let label = meta.labels.find(Boolean) ?? pretty(stem)
    if (/^\d+$/.test(label) && file.includes('/logique/')) label = `${pretty(file.split('/logique/')[1].split('/')[0])} — ${label}`
    const collection = file.startsWith('docs/') || file.startsWith('scripts/') || file.startsWith('tmp/') ? 'Documentation et captures' : file.includes('/vocabulaire/') ? 'Vocabulaire' : file.includes('/tcf/') ? 'TCF' : file.includes('/gattegno/') ? 'Gattegno' : file.includes('/grammaire/') || file.includes('/fle/parcours/') ? 'Grammaire' : file.includes('/vie-scolaire/') ? 'Vie scolaire' : file.includes('/logique/') ? 'Logique' : file.includes('/jeux/') || file.includes('/interactive/') ? 'Jeux et interactif' : 'Identité visuelle'
    let types = [...meta.types]
    if (/logo|favicon|icons?\.|react.svg|vite.svg/.test(file)) types = ['Illustration']
    else if (/\/logique\/|\/formes\/|\/couleurs\/|\/nombres-mesures\//.test(file)) types = ['Forme et symbole']
    else if (/\/actions\//.test(file)) types = ['Action']
    else if (/\/problemes-illustres\/objets\//.test(file)) types.push('Objet')
    else if (/\/po\/|\/scenes\/|\/communication\/|\/sante\/anatomie\/texte\//.test(file)) types.push('Scénario')
    else if (/ce-art|ce-documents/.test(file)) types.push('Document')
    else if (/\/bg\//.test(file)) types.push('Lieu et décor')
    else if (/\/metiers\//.test(norm(file))) {
      types.push('Personnage')
      if (!/^(?:etudiant|etudiante|eleve|retraite|retraitee|chomeur|chomeuse)$/.test(norm(label))) types.push('Métier')
    }
    else if (/personnage|portrait|famille|emotion/.test(norm(file))) types.push('Personnage')
    else if (/\/vocabulaire\/(?:ville|nature|pays|ciel-espace|orientation)\//.test(file)) types.push('Lieu et décor')
    else if (/\/vocabulaire\/(?:animaux[^/]*|oiseaux|insectes[^/]*)\//.test(file)) {
      const subject = norm(label)
      if (['ferme', 'chenil', 'ecurie', 'poulailler', 'zoo'].includes(subject)) types.push('Lieu et décor')
      else if (['niche', 'groin', 'nid', 'plume', 'laisse', 'collier', 'cage'].includes(subject)) types.push('Objet')
      else types.push('Animal')
    }
    else if (/\/vocabulaire\/(?:plantes|fruits[^/]*|legumes[^/]*)\//.test(file)) types.push('Végétal')
    else if (/\/vocabulaire\//.test(file) && !types.length) types.push('Objet')
    else if (/qcm-audit/.test(file) && !types.length) {
      const subject = norm(label)
      if (/\b(?:passeport|billet|carte bancaire|carte d|permis|convocation|diplome|affiche|formulaire|annonce)\b/.test(subject)) types.push('Document')
      else if (/\b(?:acheter|preparer|cuisiner|manger|boire|demander|telephoner|parler|ranger|reparer|chercher|attendre|payer|promener|faire du|faire de|se rendre|s inscrire)\b/.test(subject)) types.push('Scénario')
      else if (/\b(?:pantalon|robe|costume|canape|fauteuil|lit|armoire|chaise|table|velo|voiture|train|bus|avion|bateau|horloge|montre|sac|livre|romans?|bouteille|carafe|jus|tarte|glace|salade|chocolat|cafe|cacao|the|plante|fleur|telephone|cle|crayon|stylo|cahier|assiette|verre|guitare|pain|pomme|banane|casque|pompe|antivol|manteau|chaussure|parapluie|gant|lunette|lampe)\b/.test(subject)) types.push('Objet')
    }
    if (!types.length) types.push('Illustration')
    const classification = classifications.get(src)
    if (classification) {
      types = [...classification.types]
      if (classification.label) label = classification.label
    }
    if (associationScenes.has(src)) types.push('Scénario')
    types = types.filter(type => type !== 'Animal et végétal')
    if (!types.length) types.push('Illustration')
    if (/\/vocabulaire\/sante\//.test(file) && /^(?:allergie|blessure|brulure|coupure|douleur|fievre|fracture|grippe|infection|mal de tete|mal de ventre|malade|nausee|rhume|toux|vomissement|vertige)$/.test(norm(label))) types = ['Maladie']
    const origin = replacementSources.get(src) ?? src
    const sourcePaths = [file, origin, ...meta.keywords.filter(term => term.startsWith('/'))].join(' ')
    if (/\/logique\//.test(file)) types = ['Logique']
    else if (/\/pays\/|\/presenter\/(?!portrait-)|nationalit|drapeau/.test(norm(sourcePaths))) types = ['Pays et nationalité']
    else if (/\/corps\//.test(origin)) types = ['Partie du corps']
    // Dans « elle montre le reçu », montre est un verbe, pas une horloge.
    else if (/(?:horloges?|cadrans?|pendules?|reveils?|clocks?|montres?(?![-_ ](?:le|la|les|un|une|des|son|sa|ses|ceux)[-_ ]))(?:[-_. /]|$)/.test(norm(file))) types = ['Heure et horloge']
    types = types.filter(type => !['Version antérieure', 'Logo et icône', 'Capture et référence'].includes(type))
    if (!types.length) types.push('Illustration')
    // A reviewed balloon bouquet is an object, even though "bouquet" can name flowers.
    if (!reviewedObjects.has(src)) types = gallerySubjectTypes({label, types, file, origin, themes: meta.themes})
    const themes = new Set(meta.themes)
    if (file.includes('/vocabulaire/')) themes.add(pretty(file.split('/vocabulaire/')[1].split('/')[0]))
    const subject = norm([label, ...meta.labels, ...meta.themes, file].join(' '))
    for (const [theme, rule] of RULES) if (rule.test(subject)) themes.add(theme)
    if (!themes.size) themes.add(collection === 'Documentation et captures' ? 'Documentation' : collection === 'Logique' ? 'Formes et logique' : 'Autres images')
    const audit = auditsByPath.get(src)
    if (audit?.status === 'visually_reviewed') {
      const actualHash = createHash('sha256').update(readFileSync(path.join(root, file))).digest('hex')
      if (actualHash !== audit.sha256) throw new Error(`L’image ${src} a changé depuis sa révision des mots-clés.`)
      if (typeof audit.visual_label !== 'string' || !Array.isArray(audit.visual_keywords) || audit.visual_keywords.some(keyword => typeof keyword !== 'string' || !keyword.trim())) {
        throw new Error(`La révision des mots-clés de ${src} doit contenir un titre et une liste de mots-clés valides.`)
      }
      label = audit.visual_label
    }
    const keywords = audit?.status === 'visually_reviewed'
      ? [...new Set(audit.visual_keywords)].join(' ')
      : [...new Set([...meta.labels, ...meta.keywords, pretty(stem)])].filter(Boolean).join(' ')
    return { id: file, src, label, themes: gallerySubjectThemes([...themes], types), types: [...new Set(types)], collection, keywords, bytes: statSync(path.join(root, file)).size }
  }).sort((a, b) => Number(/^(?:\d|[a-f\d]{12}$)/i.test(a.label)) - Number(/^(?:\d|[a-f\d]{12}$)/i.test(b.label)) || a.label.localeCompare(b.label, 'fr') || a.id.localeCompare(b.id))
}

const cutoutSubjects = new Set(['Objet', 'Animal', 'Végétal', 'Fruit', 'Légume', 'Plat', 'Véhicule', 'Heure et horloge', 'Forme et symbole'])
const contextualSubjects = new Set(['Scène', 'Scénario', 'Lieu', 'Lieu et décor', 'Document', 'Personnage', 'Métier', 'Action', 'Maladie'])

export function tcfObjectImageSources(images) {
  return images.filter(({ src, types }) =>
    /^\/lib\/images\/(?:tcf|vocabulaire)\//.test(src) &&
    !types.some(type => contextualSubjects.has(type)) &&
    (types.some(type => cutoutSubjects.has(type)) ||
      (src.startsWith('/lib/images/tcf/qcm-audit/') && types.includes('Illustration'))),
  ).map(({ src }) => src).sort()
}

export function generateImageGallery(root) {
  const images = buildGalleryCatalog(root)
  const out = path.join(root, 'src/gallery')
  mkdirSync(out, { recursive: true })
  const writeChanged = (file, value) => { if (!existsSync(file) || readFileSync(file, 'utf8') !== value) writeFileSync(file, value) }
  writeChanged(path.join(out, 'catalog.generated.json'), JSON.stringify(images) + '\n')
  writeChanged(path.join(root, 'src/tcf/worksheet-object-images.generated.json'), JSON.stringify(tcfObjectImageSources(images)) + '\n')
  const imports = images.filter(image => !image.id.startsWith('public/'))
  writeChanged(path.join(out, 'assets.generated.ts'), '// Generated by scripts/image-gallery-catalog.mjs.\n' + imports.map((image, i) => `import asset${i} from ${JSON.stringify('/' + image.id + '?url')}`).join('\n') + '\nexport const galleryAssetUrls: Record<string, string> = {\n' + imports.map((image, i) => `  ${JSON.stringify(image.id)}: asset${i},`).join('\n') + '\n}\n')
  const auditPath = path.join(root, 'docs/gallery/audit-mots-cles-tcf-20261117.json')
  const audit = read(root, 'docs/gallery/audit-mots-cles-tcf-20261117.json', null)
  if (audit) {
    const catalogByPath = new Map(images.map(image => [image.src, image]))
    const progress = { total: audit.images.length, visually_reviewed: 0, pending: 0, not_started: 0, by_collection: {} }
    for (const entry of audit.images) {
      if (!['not_started', 'pending', 'visually_reviewed'].includes(entry.status)) {
        throw new Error(`Statut d’audit invalide pour ${entry.path} : ${entry.status}`)
      }
      const current = catalogByPath.get(entry.path)
      if (!current) throw new Error(`Image absente du catalogue d’audit : ${entry.path}`)
      entry.current_label = current.label
      entry.current_keywords = current.keywords
      progress[entry.status] += 1
      progress.by_collection[entry.collection] = (progress.by_collection[entry.collection] ?? 0) + 1
    }
    audit.progress = progress
    writeChanged(auditPath, JSON.stringify(audit, null, 2) + '\n')
  }
  return images.length
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(`${generateImageGallery(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'))} images indexées.`)
}
