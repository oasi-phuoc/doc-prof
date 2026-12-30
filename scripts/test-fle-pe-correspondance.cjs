// Contrôle les deux versions des réponses A1, A2 et B1 à partir des choix réellement proposés.
const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = name => load(root + '/src/fle/' + name)
const { dedicatedReplies, extraWriting, writtenChoices } = get('documents')
const { ScenarioPage } = get('scenarios/ScenarioPage')
const { writtenPractice } = get('scenarios/production-practice')
const units = [
  'a1-l11', 'boissons', 'marche',
  'a1-l12', 'viennoiseries', 'patisseries', 'recette',
  'monCorps', 'monVisage', 'a1-l13', 'consultation', 'symptomes', 'soignants', 'centres',
  'a1-l14', 'medicaments', 'soins', 'blessures', 'garde',
  'a1-l15', 'itineraire', 'lieuxVille',
  'a1-l16', 'billets', 'voiture', 'autocar',
  'a1-l17', 'bagages', 'formalites',
  'a1-l18', 'pension', 'chambre', 'paysages', 'meteo',
  'a1-l19', 'a1-l20', 'musees', 'lieuxCulturels', 'artistes',
]
const shopping = ['a2-l01', 'achatA2', 'paiementA2']
const legacy = {}
for (const [keys, titles] of [
  [['menuVegetarienA2','a2-l11','saladeA2','coursesA2','a2-l17'], ['Cours de cuisine', 'Pique-nique', 'Faire un gâteau', 'Le repas entre amis', 'Au restaurant']],
  [['poterieA2','a2-l12','creationA2'], ['Jeu sur Instagram', 'Théâtre', 'Musée', 'Cours de guitare', 'Blog de l’école de musique', 'Activités', 'La fête de la ville', 'Au théâtre']],
  [['a2-l13','sentierA2','a2-l14'], ['Cet été', 'Journée au ski', 'Vacances…', 'Pique-nique', 'Vacances', 'Le Nouvel An', 'À la montagne', 'Le vélo', 'Le voyage', 'À la montagne']],
  [['gardeA2','a2-l15','parcoursSanteA2','a2-l16','pauseA2','a2-l19'], ['Journée au ski', 'Aide', 'Nouvelles', 'Le sport', 'Le vélo', 'À la montagne']],
  [['orientationA2','a2-l20','boulangerieA2','a2-l21','candidatureA2','a2-l22','a2-l23','depotA2','a2-l24'], ['Présentation', 'Blog de l’école de musique', 'Garder des enfants', 'La fête de départ', 'Au restaurant', 'Le nouveau travail', 'Les études']],
  [['venteLivresA2','a2-l09','collecteA2','a2-l10'], ['Devoir de géographie', 'Shopping', 'Aide', 'Garder des enfants', 'Ton cahier de mathématiques', 'Nouvelles', 'La sortie avec les enfants', 'Au magasin de vêtements']],
  [['livraisonA2','savA2'], ['Shopping', 'Au magasin de vêtements', 'L’anniversaire', 'La voiture']],
  [['autoA2','a2-l02','locationAutoA2','a2-l18'], ['La voiture', 'Le voyage', 'Le vélo', 'À la montagne', 'À la montagne']],
  [['a2-l03','visiteA2','demenagementA2','a2-l04','loyersA2'], ['Déménagement samedi', 'Je viens habiter dans ta ville !', 'Le logement', 'L’anniversaire', 'Chat']],
  [['sejourA2','banqueA2','forfaitA2'], ['Je viens habiter dans ta ville !', 'Invitation', 'Présentation', 'Le voyage']],
  [['reportageA2','a2-l05'], ['Fête de la musique', 'Jeu sur Instagram', 'Musée', 'La fête de la ville', 'Au théâtre', 'Les nouvelles', 'Concert']],
  [['piqueNiqueA2', 'a2-l06', 'salsaA2', 'a2-l07', 'preparatifsA2', 'a2-l08'], [
    'Invitation', 'Invitation', 'Invitation', 'Invitation', 'Fête de la musique', 'Invitation', 'Concert', 'Pique-nique',
    'Mariage', 'Présentation', 'Le Nouvel An', 'Le repas entre amis', 'L’anniversaire', 'La soirée jeux',
    'La sortie avec les enfants', 'La fête de départ', 'Invitation', 'Le sport', 'Mariage', 'La fête de la ville',
  ]],
]) {
  for (const unit of keys) legacy[unit] = titles
}
const a2 = [...shopping, ...Object.keys(legacy)]
const b1 = Object.keys(get('b1/programme').programme)
assert.ok(b1.length >= 15)
for (const unit of b1) {
  legacy[unit] = [1, 2, 3, 4, 8, 10, 11, 14].includes(Number(unit.slice(-2)))
    ? ['Un séjour au pair', 'Un atelier pendant les vacances', 'Que choisir pour ma dernière année de lycée ?']
    : ['Opinion sur le télétravail']
}
const prompts = new Set(), models = new Set()
for (const unit of [...units, ...a2, ...b1]) {
  const level = b1.includes(unit) ? 'B1' : a2.includes(unit) ? 'A2' : 'A1'
  const items = writtenChoices(unit, 'PE')
  if (level !== 'A1') {
    // Les correspondances TCF doivent conserver les positions des anciennes fiches.
    const titles = legacy[unit] ?? ['Shopping', 'Au magasin de vêtements', 'L’anniversaire', 'La voiture']
    assert.deepEqual(items.slice(20, 20 + titles.length).map(item => item.title), titles, unit)
  }
  for (const format of ['mail', 'sms']) {
    const titles = new Set()
    items.forEach(({ title, genre }, scenario) => {
      if (genre !== format) return
      const { row, from } = extraWriting(unit, scenario)
      if (row[3] === row[5]) return // La banque TCF propose une seule version.
      const label = unit + ' · ' + title
      assert.ok(from?.trim() && !titles.has(title), label)
      titles.add(title)
      for (const advanced of [false, true]) {
        const face = { unit, part:'PE', options:{ part:'PE', scenario, advanced } }
        const source = row[advanced ? 2 : 1], instruction = row[advanced ? 5 : 3], model = row[advanced ? 6 : 4]
        assert.ok(source.trim() && !prompts.has(source), label)
        assert.ok(model.trim() && !models.has(model), label)
        prompts.add(source)
        models.add(model)
        assert.deepEqual(writtenPractice(face).select()[0], row, label)
        const render = correction => renderToStaticMarkup(createElement(ScenarioPage, { face, level, correction }))
        const pupil = render(false), key = render(true)
        assert.ok(pupil.includes('data-format="' + genre + '"') && pupil.includes(from), label)
        assert.ok(pupil.replace(/<[^>]+>/g, '').includes(instruction), label)
        assert.ok(pupil.includes(source) && !pupil.includes(model), label)
        assert.ok(key.includes(model) && !key.includes(row[advanced ? 4 : 6]), label)
      }
    })
    assert.ok(titles.size >= 10, unit + ' · ' + format)
  }
}
console.log(units.length, 'sous-thèmes A1,', a2.length, 'sous-thèmes A2,', b1.length, 'leçons B1,', prompts.size, 'versions avec corrigé')

// Le seuil s'applique à chaque format de chaque sous-thème, sans compensation entre les leçons.
const { courses } = load(root + '/src/grammaire/theory/fle/course')
const { unitTitles } = get('dossier/parcours')
const a1 = new Set(courses.filter(lesson => lesson.level === 'A1')
  .flatMap(lesson => unitTitles('fle-' + lesson.id).map(([unit]) => unit)))
assert.ok(a1.size >= 85)
const allA2 = courses.filter(lesson => lesson.level === 'A2')
  .flatMap(lesson => unitTitles('fle-' + lesson.id).map(([unit]) => unit))
assert.deepEqual(new Set(a2), new Set(allA2))
for (const unit of [...a1, ...a2, ...b1]) {
  const items = writtenChoices(unit, 'PE')
  const dedicated = new Set(dedicatedReplies(unit))
  for (const format of ['situation', 'mail', 'sms']) {
    // Un emprunt au TCF ne doit pas masquer un sujet manquant dans la banque de la leçon.
    const titles = new Set()
    items.forEach(({ title, genre }, index) => {
      if (genre !== format) return
      if (genre === 'situation' || dedicated.has(extraWriting(unit, index))) titles.add(title)
    })
    assert.ok(titles.size >= 10, unit + ' · ' + format)
  }
}
console.log(a1.size, 'sous-thèmes A1,', a2.length, 'sous-thèmes A2 et', b1.length, 'leçons B1 avec au moins 10 situations, 10 courriels et 10 messages')
