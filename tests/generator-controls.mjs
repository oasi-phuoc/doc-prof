/** SelectBox announces the field label followed by the selected value. */
export function generatorButton(scope, name) {
  const button = scope.getByRole('button', { name, exact: typeof name === 'string' })
  if (typeof name !== 'string') return button
  const label = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const field = scope.getByRole('button', { name: new RegExp('^' + label + ' · ') })
  return button.or(field.and(scope.locator('button.select-control')))
}
