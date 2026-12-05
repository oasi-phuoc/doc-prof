const { load, root } = require('./gattegno-loader.cjs')
const { geometryTopics } = load(root + '/src/math/catalog.ts')
const { mathTheoryUnitsByTopic, mathTheoryLessons } = load(root + '/src/math/theory-lessons.ts')

const lessons = Object.fromEntries(geometryTopics.flatMap(({ id }) => {
  const units = mathTheoryUnitsByTopic[id]
  const archived = mathTheoryLessons[id]
  const parts = units?.flatMap(({ parts }) => parts) ?? (archived ? [archived] : [])
  return parts.map(({ illustration, title, steps }) => [
    id === 'grandeurs-mesures' ? 'regle-zero'
      : id === 'proprietes-formes' && illustration === 'figures-familles' ? 'proprietes-comparer'
        : illustration,
    { title, steps },
  ])
}))
process.stdout.write(JSON.stringify(lessons))
