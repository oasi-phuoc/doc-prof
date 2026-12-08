import { NumberEntry } from '@/components/generator/NumberEntry'
import { useState } from 'react'
import { logistiqueStoryIntro, logistiqueStoryModules, validLogistiqueStory, type LogistiqueStory, type LogistiqueStoryTemplate } from '@/logistique/evaluation'

const receptionQuantities = [
  ['expected', 'Quantité annoncée'],
  ['received', 'Quantité reçue'],
  ['held', 'Quantité bloquée'],
  ['ordered', 'Quantité demandée par le client'],
] as const
const inventoryQuantities = [
  ['expected', 'Stock théorique'],
  ['received', 'Stock réel compté'],
  ['held', 'Quantité dans le lot le plus ancien'],
  ['ordered', 'Quantité demandée par le client'],
] as const
const dispatchQuantities = [
  ['expected', 'Pièces commandées'],
  ['received', 'Cartons disponibles avant contrôle'],
  ['held', 'Cartons écartés'],
  ['ordered', 'Capacité maximale par carton (pièces)'],
] as const
const weighingQuantities = [
  ['expected', 'Masse d’une pièce (kg)'],
  ['received', 'Masse brute du lot (kg)'],
  ['held', 'Tare du lot (kg)'],
  ['ordered', 'Capacité d’un emplacement (pièces)'],
] as const
const returnsQuantities = [
  ['expected', 'Quantité annoncée par le client'],
  ['received', 'Quantité reçue en retour'],
  ['held', 'Quantité maintenue bloquée'],
  ['ordered', 'Stock disponible avant le retour'],
] as const
const supplyQuantities = [
  ['expected', 'Stock cible'],
  ['received', 'Quantité comptée'],
  ['held', 'Quantité bloquée'],
  ['ordered', 'Unités par carton fournisseur'],
] as const
const postalQuantities = [
  ['expected', 'Quantité commandée'],
  ['received', 'Quantité comptée'],
  ['held', 'Quantité isolée pour contrôle'],
  ['ordered', 'Capacité d’un colis (unités)'],
] as const
type Quantity = typeof receptionQuantities[number][0]
const storyFields: Record<LogistiqueStoryTemplate, {
  quantities: ReadonlyArray<readonly [Quantity, string]>
  invalid: string
  positive?: readonly Quantity[]
}> = {
  reception: {
    quantities: receptionQuantities,
    invalid: 'Renseignez l’entreprise et la marchandise. Les quantités doivent être des entiers positifs ou nuls et la quantité bloquée doit tenir dans la réception.',
  },
  inventaire: {
    quantities: inventoryQuantities,
    invalid: 'Renseignez l’entreprise et la marchandise. Les quantités doivent être entières et positives ou nulles. Le lot le plus ancien fait partie du stock réel.',
  },
  expedition: {
    quantities: dispatchQuantities,
    positive: ['ordered'],
    invalid: 'Renseignez l’entreprise et la marchandise. Saisissez des quantités entières. La capacité doit être d’au moins une pièce. Le nombre de cartons écartés doit rester dans le lot disponible.',
  },
  pesage: {
    quantities: weighingQuantities,
    positive: ['expected', 'ordered'],
    invalid: 'Renseignez l’entreprise et la marchandise. La masse brute doit couvrir la tare. Saisissez une masse nette qui donne un nombre entier de pièces et une capacité d’au moins une pièce.',
  },
  retours: {
    quantities: returnsQuantities,
    invalid: 'Renseignez l’entreprise et la marchandise. Saisissez des quantités entières et positives ou nulles. La quantité bloquée doit rester dans le lot reçu.',
  },
  approvisionnement: {
    quantities: supplyQuantities,
    positive: ['expected', 'ordered'],
    invalid: 'Renseignez l’entreprise et la marchandise. Une commande doit être nécessaire. Le stock cible doit dépasser le stock disponible et un carton doit contenir au moins une unité.',
  },
  'depot-postal': {
    quantities: postalQuantities,
    positive: ['expected', 'ordered'],
    invalid: 'Renseignez l’entreprise et la marchandise. Il faut au moins une unité commandée, une unité disponible et une place dans un colis.',
  },
}

export function LogistiqueStoryFields({ story, modules, onChange }: {
  story: LogistiqueStory
  modules: readonly string[]
  onChange: (story: LogistiqueStory) => string | undefined
}) {
  const [draft, setDraft] = useState<{ basis: LogistiqueStory; value: LogistiqueStory; error: string }>()
  const local = draft?.basis === story ? draft : undefined
  const value = local?.value ?? story
  const { quantities, invalid, positive } = storyFields[story.template ?? 'reception']

  function update(patch: Partial<LogistiqueStory>) {
    const next = { ...value, ...patch }
    const error = validLogistiqueStory(next) ? onChange(next) : invalid
    setDraft(error ? { basis: story, value: next, error } : undefined)
  }

  return (
    <details className="logistique-bank">
      <summary>Données et passages de l’histoire</summary>
      <label>
        Entreprise de la trame
        <input className="pill-input" value={value.company} maxLength={70}
          onChange={(event) => update({ company: event.target.value })} />
      </label>
      <label>
        Marchandise suivie
        <input className="pill-input" value={value.article} maxLength={70}
          onChange={(event) => update({ article: event.target.value })} />
      </label>
      {quantities.map(([key, label]) => <label key={key}>
        {label}
        <NumberEntry className="pill-input" min={positive?.includes(key) ? 1 : 0} max={1_000_000} step={1}
          value={Number.isNaN(value[key]) ? '' : value[key]}
          onChange={(event) => update({ [key]: event.target.valueAsNumber })} />
      </label>)}
      {local && <button type="button" className="button small secondary" onClick={() => setDraft(undefined)}>
        Reprendre les dernières données valides
      </button>}
      <label>
        Introduction de l’histoire
        <textarea className="libre-line-input is-textarea" rows={3} maxLength={500}
          value={value.introduction ?? ''} placeholder={logistiqueStoryIntro({ ...story, introduction: undefined })}
          onChange={(event) => update({ introduction: event.target.value })} />
      </label>
      <label className="logistique-bank-question">
        <input type="checkbox" checked={Boolean(value.introductionLocked)}
          onChange={(event) => update({ introductionLocked: event.target.checked })} />
        Protéger l’introduction
      </label>
      {logistiqueStoryModules(story).filter((code) => modules.includes(code)).map((code) => {
        const passage = value.passages?.[code]
        function updatePassage(patch: { text?: string; locked?: boolean }) {
          update({ passages: { ...value.passages, [code]: { text: passage?.text ?? '', locked: passage?.locked, ...patch } } })
        }
        return <details key={code}>
          <summary>Passage du module {code}</summary>
          <label>
            Transition du module {code}
            <textarea className="libre-line-input is-textarea" rows={2} maxLength={500}
              placeholder="Transition automatique"
              value={passage?.text ?? ''} onChange={(event) => updatePassage({ text: event.target.value })} />
          </label>
          <label className="logistique-bank-question">
            <input type="checkbox" checked={Boolean(passage?.locked)}
              onChange={(event) => updatePassage({ locked: event.target.checked })} />
            Protéger la transition du module {code}
          </label>
        </details>
      })}
      {local && <p role="alert" className="access-error">{local.error}</p>}
    </details>
  )
}
