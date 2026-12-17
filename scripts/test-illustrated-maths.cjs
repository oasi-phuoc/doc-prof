/** Run with node scripts/test-illustrated-maths.cjs. Checks the actual worksheet
 * sequence, including multi-part lessons and both print formats. */
const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const { algebraTopics, geometryTopics, defaultPage, typesForTopic } = load(root + '/src/math/catalog.ts')
const { mathTheoryTopic } = load(root + '/src/math/theory-lessons.ts')
const { ALL_PROPERTIES_THEORY } = load(root + '/src/math/shape-properties.ts')
const { illustratedLessons } = load(root + '/src/math/illustrated-theory.ts')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { IllustratedTheory } = load(root + '/src/components/item-view/illustrated/index.tsx')

for (const worksheetPaper of ['a4', 'a5']) {
  const configs = [...algebraTopics, ...geometryTopics].flatMap((topic) => {
    const domain = algebraTopics.includes(topic) ? 'algèbre' : 'géométrie'
    return typesForTopic(topic.id)
      .filter((type) => mathTheoryTopic(type.id))
      .map((type) => ({
        ...defaultPage(domain),
        domain,
        topic: topic.id,
        exerciseType: type.id,
        shapeTheoryDetailed: type.id === ALL_PROPERTIES_THEORY,
        count: 1,
        worksheetPaper,
      }))
  })
  const pages = buildWorksheets(configs, 123)
  const seen = new Set()
  const quizzes = new Set()
  for (const page of pages) {
    const lesson = page.items[0].mathTheory
    const key = lesson.illustratedKey
    const side = page.blocks[0].mathStudyPage
    const content = illustratedLessons[key]
    assert(content?.question && content.solution && content.explanation, lesson.title)
    const html = renderToStaticMarkup(createElement(IllustratedTheory, { lesson, content, page: side }))
    assert.doesNotMatch(html, /NaN|undefined|\{\/?c\}|\d\/\d|math-theory-panel/, key)
    assert.doesNotMatch(html, /<svg[^>]*><\/svg>/, key)
    if (side === 1) {
      assert(!seen.has(key), key)
      assert.match(html, /im-drawing|im-picture|im-chart|im-balance|im-flow|<table/, key)
      seen.add(key)
    }
    if (html.includes('im-quiz')) {
      assert(!quizzes.has(key), key)
      quizzes.add(key)
    }
    if (content.diagram === 'birds') {
      assert.match(html, /reperage\/positions\//)
      if (side === 2) assert.equal(html.match(/<img /g)?.length, 10)
    }
  }
  assert.deepEqual(seen, new Set(Object.keys(illustratedLessons)))
  assert.deepEqual(quizzes, seen)
  console.log(worksheetPaper, configs.length, 'leçons,', seen.size, 'parties,', pages.length, 'pages')
}
