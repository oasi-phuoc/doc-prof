import type { MouseEvent } from 'react'

export type PreviewEdit = {
  kind: 'title' | 'instruction' | 'question' | 'object' | 'point' | 'content' | 'exercise'
  index?: number
  id?: string
}

// Le même aperçu contient parfois des contrôles d’image, des lecteurs ou des grilles interactives.
export function previewTarget(event: MouseEvent<HTMLElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.shiftKey || event.metaKey || event.ctrlKey ||
      !(event.target instanceof Element) || !event.target.closest('#activity-preview .sheet-preview-wrap') ||
      event.target.closest('button, input, select, textarea, a, audio, video, summary, [role="button"], [contenteditable], [tabindex="0"]:not(.sheet-preview-wrap), .no-print') ||
      window.getSelection()?.type === 'Range') return
  if (event.target.closest('.doc-header, .doc-footer')) return { chrome: true } as const
  const block = event.target.closest<HTMLElement>('[data-source-block-index]')
  if (!block) return
  const configIndex = Number(block.closest<HTMLElement>('[data-worksheet-config]')?.dataset.worksheetConfig)
  const blockIndex = Number(block.dataset.sourceBlockIndex)
  const half = block.closest('.a5-half')?.classList.contains('is-right') ? 'right' : 'left'
  const workshop = event.target.closest<HTMLElement>('[data-atelier-field]')
  if (workshop) return { chrome: false, configIndex, blockIndex, half,
    edit: { kind: 'content', id: workshop.dataset.atelierField } } as const
  const point = event.target.closest<HTMLElement>('[data-edit-point]')
  const object = event.target.closest<HTMLElement>('[data-edit-object]')
  const question = event.target.closest<HTMLElement>('[data-edit-question]')
  const edit: PreviewEdit = event.target.closest('.exercise-heading h3') ? { kind: 'title' }
    : event.target.closest('.exercise-instruction') ? { kind: 'instruction' }
    : point ? { kind: 'point', id: point.dataset.editPoint }
    : object ? { kind: 'object', index: Number(object.dataset.editObject), id: question?.dataset.editQuestion }
    : question ? { kind: 'question', index: Number(question.dataset.editQuestion), id: question.dataset.editQuestionId }
    : event.target.closest('.exercise-item, .exercise-document, table') ? { kind: 'content' } : { kind: 'exercise' }
  return { chrome: false, configIndex, blockIndex, half, edit } as const
}

export function previewField(panel: HTMLElement, edit: PreviewEdit) {
  if (edit.kind === 'content' && edit.id) {
    return Array.from(panel.querySelectorAll<HTMLTextAreaElement>('[data-atelier-input]'))
      .find(field => field.dataset.atelierInput === edit.id)
  }
  if (edit.kind === 'title') return panel.querySelector<HTMLInputElement>('.activity-title-setting input')
  if (edit.kind === 'instruction') {
    return Array.from(panel.querySelectorAll<HTMLTextAreaElement | HTMLInputElement>('textarea, input'))
      .find(field => {
        const label = field.labels?.[0]
        const name = field.getAttribute('aria-label') ?? label?.querySelector('span')?.textContent ?? label?.firstChild?.textContent
        return /^consigne\b/i.test(name?.trim() ?? '')
      })
  }
  if (edit.kind === 'point') {
    const field = Array.from(panel.querySelectorAll<HTMLElement>('[data-point-input]'))
      .find(row => row.dataset.pointInput === edit.id)
    return field?.querySelector('input')
  }
  if (edit.kind !== 'question' && edit.kind !== 'object') return
  const direct = panel.querySelectorAll<HTMLTextAreaElement>('[data-coordinate-question]')
  if (edit.kind === 'question' && direct.length && edit.index !== undefined) return direct[edit.index]

  const buttons = Array.from(panel.querySelectorAll<HTMLButtonElement>('[data-question-key]'))
  if (edit.kind === 'object') {
    const button = buttons.find(button => button.dataset.questionObject && Number(button.dataset.questionIndex) === edit.index)
    if (button) return button
    return buttons.find(button => !button.dataset.questionObject && button.dataset.questionIndex === edit.id)
  }
  const byId = edit.id && buttons.filter(button => button.dataset.questionId === edit.id)
  if (byId && byId.length === 1) return byId[0]
  // Une question groupée (plan, document ou scénario) peut avoir son propre éditeur.
  // Ne jamais ouvrir le premier numéro trouvé si plusieurs groupes correspondent.
  const matches = buttons.filter(button => !button.dataset.questionObject && Number(button.dataset.questionIndex) === edit.index)
  if (matches.length === 1) return matches[0]
}
