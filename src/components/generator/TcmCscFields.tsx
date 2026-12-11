import { NumberEntry } from '@/components/generator/NumberEntry'
import { useState } from 'react'
import type { MathItem, Figure } from '@/math/types'
import { createRng, randomSeed } from '@/math/rng'
import { CSC_PROBLEM_BANK, buildCscProblem, rollCscProblem } from '@/tcm-csc/problems'
import { CSC_FIGURES, CSC_SIGN_NAMES } from '@/tcm-csc/items'
import { logiqueBankOptions, logiqueItemById } from '@/logique/generate'
import { buildSymmetryFigure, SYMMETRY_TEMPLATES, SYMMETRY_FIGURE_LABELS } from '@/tcm-cfr/symetrie'
import { recalculateCsc } from '@/tcm-csc/recalculate'

function NumberField({ label, value, min = 0, max = 100, change }: { label: string; value: number; min?: number; max?: number; change: (value: number) => void }) {
  const [draft, setDraft] = useState(String(value))
  return <label>{label}<NumberEntry className="pill-input" aria-label={label} min={min} max={max} step="1" value={draft}
    onChange={event => setDraft(event.currentTarget.value)} onBlur={event => {
      const number = event.currentTarget.valueAsNumber
      const next = Number.isFinite(number) ? Math.max(min, Math.min(max, Math.trunc(number))) : min
      setDraft(String(next))
      if (next !== value) change(next)
    }} onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }} /></label>
}
export function TcmCscFields({ item, typeId, live = false, change: onChange }: {
  item: MathItem; typeId: string; live?: boolean; change: (item: MathItem) => void
}) {
  const [error, setError] = useState<string>()
  const change = (next: MathItem) => {
    const applied = recalculateCsc(next, typeId) ?? next
    setError(live ? applied.libreError : undefined)
    if (!live || !applied.libreError) onChange({ ...applied, libreId: item.libreId, libreLocked: item.libreLocked })
  }
  const task = item.cscTask
  const number = (label: string, value: number, commit: (n: number) => void, min = 0, max = 100) => <NumberField key={`${label}:${value}`} label={label} value={value} change={commit} min={min} max={max} />
  let fields
  if (task?.kind === 'problem') {
    const mixed = typeId === 'tcm-csc-ex24'
    const templates = CSC_PROBLEM_BANK.filter((entry) => (entry.operation === '+−') === mixed || entry.id === task.templateId)
    const updateProblem = ({ templateId, a, b, c }: Pick<typeof task, 'templateId' | 'a' | 'b' | 'c'>) => {
      change({ ...item, cscTask: { kind: 'problem', templateId, a, b, c } })
    }
    const rollNumbers = (id: string) => rollCscProblem(id, createRng(randomSeed()))
    const select = (id: string) => {
      const template = templates.find((entry) => entry.id === id)
      if (!template) return
      updateProblem(template.defaults ? buildCscProblem(id, ...template.defaults) : rollNumbers(id))
    }
    fields = <><label>Choisir le problème
      <select aria-label="Choisir le problème" value={task.templateId} onChange={(e) => select(e.target.value)}>
        {([['+', 'Additions'], ['−', 'Soustractions'], ['+−', 'Additions et soustractions']] as const).map(([op, label]) => {
          const options = templates.filter((entry) => entry.operation === op)
          return options.length > 0 && <optgroup key={op} label={label}>{options.map((entry) => (
            <option key={entry.id} value={entry.id}>{entry.story.replace(/\{[abc]\}/g, '…')}</option>
          ))}</optgroup>
        })}
      </select>
    </label>
      <div className="csc-free-columns">
        {number('Premier nombre', task.a, (a) => updateProblem({ ...task, a }), 1, 999)}
        {number('Deuxième nombre', task.b, (b) => updateProblem({ ...task, b }), 1, 999)}
        {task.c !== undefined && number('Troisième nombre', task.c, (c) => updateProblem({ ...task, c }), 1, 999)}
      </div>
      <button type="button" onClick={() => updateProblem(rollNumbers(task.templateId))}>Changer les nombres</button>
      <p className="csc-problem-text">{item.prompt}</p></>
  } else if (item.logique) {
    const choices = logiqueBankOptions('logique-suite-graphique')
    fields = <><label>Choisir la suite graphique<select aria-label="Choisir la suite graphique" value={item.logique.id ?? choices.find((choice) => choice.stem[0] === item.logique?.stem[0])?.id ?? ''} onChange={(e) => change(logiqueItemById('logique-suite-graphique', e.target.value, createRng(randomSeed())))}>{choices.map((choice, i) => <option key={choice.id} value={choice.id}>Suite graphique {i + 1}</option>)}</select></label>{item.logique.stem.map((src, i) => <img key={i} src={src} alt={`Suite graphique, image ${i + 1}`} />)}</>
  } else if (task?.kind === 'calculation-audio' || task?.kind === 'operator') {
    fields = <><div className="csc-free-columns">{number('Premier nombre', task.a, (a) => change({ ...item, cscTask: { ...task, a } }), task.kind === 'operator' ? 0 : 1)}{number('Deuxième nombre', task.b, (b) => change({ ...item, cscTask: { ...task, b } }), task.kind === 'operator' ? 0 : 1)}</div><label>Opération<select aria-label="Opération" value={task.operation} onChange={(e) => change({ ...item, cscTask: { ...task, operation: e.target.value as '+' | '−' } })}><option value="+">Addition</option><option value="−">Soustraction</option></select></label>{task.kind === 'operator' && <label>Signe à compléter<select aria-label="Signe à compléter" value={task.blank} onChange={(e) => change({ ...item, cscTask: { ...task, blank: e.target.value as 'operator' | 'equals' } })}><option value="operator">+ ou −</option><option value="equals">=</option></select></label>}</>
  } else if (task?.kind === 'sign-name') {
    fields = <label>Signe à nommer<select aria-label="Signe à nommer" value={task.symbol} onChange={e=>change({...item,cscTask:{...task,symbol:e.target.value as keyof typeof CSC_SIGN_NAMES}})}>{Object.keys(CSC_SIGN_NAMES).map(symbol=><option key={symbol} value={symbol}>{symbol}</option>)}</select></label>
  } else if (item.layout === 'place-value' && typeId === 'tcm-csc-ex08') {
    fields = number('Nombre à décomposer', Number((item.prompt ?? '').replace(/['’\s]/g,'')), value=>change({...item,prompt:String(value)}),11,9999)
  } else if (task?.kind === 'number-grid') {
    fields = <div className="csc-free-columns">
      {task.heard.map((value, index) => number(`Nombre ${index + 1}`, value, (next) => {
        const heard = task.heard.map((previous, position) => position === index ? next : previous)
        change({ ...item, cscTask: { ...task, heard } })
      }, 1))}
    </div>
  } else if (task?.kind === 'shape-names') {
    fields = task.figures.map((figure, i) => <label key={i}>Forme {i + 1}<select aria-label={`Forme ${i + 1}`} value={figure} onChange={(e) => change({ ...item, cscTask: { ...task, figures: task.figures.map((f, j) => j === i ? e.target.value as Figure : f) } })}>{CSC_FIGURES.map((entry) => <option key={entry.value} value={entry.value}>{entry.label}</option>)}</select></label>)
  } else if (task?.kind === 'copy') {
    fields = <><label>Figure à reproduire<select aria-label="Figure à reproduire" value={item.symmetryFigure?.id} onChange={(e) => change({ ...item, symmetryFigure: buildSymmetryFigure(e.target.value, 'left', 0) })}>{SYMMETRY_TEMPLATES.map((entry) => <option key={entry.id} value={entry.id}>{SYMMETRY_FIGURE_LABELS[entry.id] ?? entry.id}</option>)}</select></label><p>{task.scale === 2 ? 'Agrandissement : deux fois plus de lignes et de colonnes, même sens.' : 'Reproduction à l’identique, même sens.'}</p></>
  } else if (task?.kind === 'connect-points') {
    fields = task.points.map((p, i) => <div key={p.label} className="csc-free-columns">{number(`Point ${p.label} — horizontal`, p.x, (x) => change({ ...item, cscTask: { ...task, points: task.points.map((point, j) => j === i ? { ...point, x } : point) } }), 8, 152)}{number(`Point ${p.label} — vertical`, p.y, (y) => change({ ...item, cscTask: { ...task, points: task.points.map((point, j) => j === i ? { ...point, y } : point) } }), 8, 72)}</div>)
  } else if (item.layout === 'sequence') {
    const length = typeId.endsWith('ex05') ? 8 : 6
    const start = Number(item.sequence?.[0]), step = Number(item.sequence?.[1]) - start
    const update = (a: number, delta: number) => change({ ...item, sequence: Array.from({ length }, (_, i) => String(a + i * delta)) })
    fields = <div className="csc-free-columns">{number('Premier nombre de la suite', start, (n) => update(n, step))}{number('Pas de la suite', step, (n) => update(start, n), -25, 25)}</div>
  }
  return <div className="csc-free-fields" data-csc-exercise={typeId}>{fields}{(error ?? item.libreError) && <p role="alert">{error ?? item.libreError}</p>}<label>Corrigé<output>{item.answer || 'À vérifier'}</output></label></div>
}
