/** Ajuste le corrigé seulement si sa consigne empiète sur la place du pied de page. */
export function fitCorrectionNotes(panel: HTMLElement) {
  const body = panel.querySelector<HTMLElement>(':scope > .sheet-body')
  if (!body?.clientHeight) return
  const blocks = body.querySelectorAll<HTMLElement>(':scope > .exercise-block:has(.tcm-marking-rule)')
  if (!blocks.length) return
  body.removeAttribute('data-compact-marking')
  body.style.removeProperty('--marking-scale')
  if (body.scrollHeight <= body.clientHeight + 1) return
  body.dataset.compactMarking = 'true'
  let scale = 1
  for (let i = 0; i < 4 && scale > .8; i++) {
    const excess = body.scrollHeight - body.clientHeight
    if (excess <= 1) break
    const height = Array.from(blocks).reduce((total, block) => total + block.offsetHeight, 0)
    if (!height) break
    scale = Math.max(.8, scale - (excess + 2) / height)
    body.style.setProperty('--marking-scale', String(scale))
  }
}
