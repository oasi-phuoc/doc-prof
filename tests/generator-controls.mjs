/** SelectBox announces the field label followed by the selected value. */
export function generatorButton(scope, name) {
  const button = scope.getByRole('button', { name, exact: typeof name === 'string' })
  if (typeof name !== 'string') return button
  const label = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const field = scope.getByRole('button', { name: new RegExp('^' + label + ' · ') })
  return button.or(field.and(scope.locator('button.select-control')))
}

export function seedAdditionSheet(page) {
  return page.addInitScript(() => {
    if (location.pathname !== '/generateur') return
    history.replaceState({ ...history.state, clairfleFiche: {
      id: null, name: 'Additions témoins', recipe: {
        version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: true,
        pages: [{ domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne',
          difficulty: 'moyen', count: 8, columns: 2 }],
      },
    } }, '')
  })
}
