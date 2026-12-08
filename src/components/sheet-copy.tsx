import { mathColorNames, mathInstructionLines, mathInstructionVerbs } from '@/math/instructions'
import { Fragment, type ReactNode } from 'react'

/** Icône sonnerie (consignes CO : [[bell]]). */
function InstructionBellIcon() {
  return (
    <svg
      className="tcf-bell-icon"
      viewBox="0 0 24 24"
      width="1.15em"
      height="1.15em"
      aria-hidden
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm8-6v-5a8 8 0 1 0-16 0v5l-2 2v1h20v-1l-2-2z"
      />
    </svg>
  )
}

type ListLine = { marker: string; rest: string; em: boolean }

const EM_ITEM =
  /^\[\[em\]\](\d{1,3}[.)]|\(\d{1,3}\)|[•·]|[-–—])\[\[\/em\]\]\s*([\s\S]*)$/
const PLAIN_NUM = /^(\d{1,3}[.)]|\(\d{1,3}\))\s+([\s\S]*)$/
const PLAIN_BULLET = /^([•·]|[-–—])\s+([\s\S]*)$/
const instructionVerbs = [
  'accordez', 'ajoutez', 'associez', 'barrez', 'calculez', 'changez', 'cherchez', 'choisissez', 'classez',
  'cochez', 'coloriez', 'commence', 'comparez', 'complétez', 'comptez', 'conjuguez', 'construisez', 'contient',
  'convertissez', 'copiez', 'corrigez', 'décomposez', 'décrivez', 'dessinez', 'dites', 'écoutez', 'écrivez',
  'entend(?:ez)?', 'entourez', 'estimez', 'évaluez', 'expliquez', 'faites', 'formez', 'identifiez', 'indiquez',
  'justifiez', 'légendez', 'lisez', 'mesurez', 'mettez', 'nommez', 'notez', 'observez', 'ordonnez', 'placez',
  'posez', 'préparez', 'prononcez', 'racontez', 'rangez', 'réécrivez', 'regardez', 'reliez', 'remettez',
  'remplacez', 'remplissez', 'repérez', 'répétez', 'répondez', 'reproduisez', 'résolvez', 'séparez',
  'simplifiez', 'soulignez', 'tracez', 'transformez', 'trouvez', 'utilisez', 'vérifiez', 'vient',
]
const INSTRUCTION_VERBS = new RegExp(`(?<!\\p{L})(${instructionVerbs.join('|')})(?!\\p{L})`, 'giu')

/** Ligne qui commence par une puce ou une numérotation (`1.` , `(2)`, `[[em]]3.[[/em]]`). */
export function parseListLine(line: string): ListLine | null {
  const em = EM_ITEM.exec(line)
  if (em) return { marker: em[1], rest: em[2], em: true }
  const num = PLAIN_NUM.exec(line)
  if (num) return { marker: num[1], rest: num[2], em: false }
  const bullet = PLAIN_BULLET.exec(line)
  if (bullet) return { marker: bullet[1], rest: bullet[2], em: false }
  return null
}

/** Marqueurs `[[em]]` et `[[bell]]` dans une consigne ou un texte. */
function renderInline(text: string, boldVerbs = false, math = false): ReactNode {
  const plain = (value: string) => math ? renderMathInstructionWords(value)
    : boldVerbs ? value.split(INSTRUCTION_VERBS).map((part, index) =>
      index % 2 ? <strong key={index}>{part}</strong> : part) : value
  if (!text.includes('[[')) return plain(text)
  const parts: ReactNode[] = []
  const re = /\[\[em\]\]([\s\S]*?)\[\[\/em\]\]|\[\[b\]\]([\s\S]*?)\[\[\/b\]\]|\[\[c\]\]([\s\S]*?)\[\[\/c\]\]|\[\[bell\]\]/g
  let last = 0
  let match: RegExpExecArray | null
  let key = 0
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(<Fragment key={`text-${key++}`}>{plain(text.slice(last, match.index))}</Fragment>)
    if (match[0] === '[[bell]]') {
      parts.push(<InstructionBellIcon key={`bell-${key++}`} />)
    } else if (match[2] != null) {
      parts.push(<strong key={`b-${key++}`}>{match[2]}</strong>)
    } else if (match[3] != null) {
      parts.push(<strong className="csc-symbol" key={`c-${key++}`}>{match[3]}</strong>)
    } else {
      parts.push(
        <span className="det-choice" key={`em-${key++}`}>
          {match[1]}
        </span>,
      )
    }
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(<Fragment key={`text-${key++}`}>{plain(text.slice(last))}</Fragment>)
  return <>{parts}</>
}

/**
 * Consigne ou texte : les lignes numérotées ou à puces deviennent une liste
 * à taquet (numéro à droite, texte aligné, retour à la ligne sous le texte).
 */
export function renderSheetCopy(text: string, boldVerbs = false): ReactNode {
  const determinant = 'Complétez avec les déterminants '
  if (text.startsWith(determinant) && !text.includes('[[')) {
    return (
      <>
        {renderInline(determinant, boldVerbs)}
        <span className="det-choice">l’</span>, <span className="det-choice">le</span>,{' '}
        <span className="det-choice">la</span> ou <span className="det-choice">les</span>.
      </>
    )
  }
  const lines = text.split('\n')
  const parsed = lines.map(parseListLine)
  if (!parsed.some(Boolean)) return renderInline(text, boldVerbs)

  const out: ReactNode[] = []
  let i = 0
  let key = 0
  while (i < lines.length) {
    if (!parsed[i]) {
      const start = i
      while (i < lines.length && !parsed[i]) i += 1
      const chunk = lines.slice(start, i).join('\n')
      if (chunk.trim()) {
        out.push(
          <span className="sheet-copy-line" key={`t-${key++}`}>
            {renderInline(chunk, boldVerbs)}
          </span>,
        )
      }
      continue
    }
    const items: ListLine[] = []
    while (i < lines.length && parsed[i]) {
      items.push(parsed[i]!)
      i += 1
    }
    out.push(
      <span className="sheet-num-list" key={`l-${key++}`}>
        {items.map((item, j) => (
          <span className="sheet-num-li" key={j}>
            <span className={`sheet-num-marker${item.em ? ' det-choice' : ''}`}>{item.marker}</span>
            <span className="sheet-num-text">{renderInline(item.rest, boldVerbs)}</span>
          </span>
        ))}
      </span>,
    )
  }
  return <Fragment>{out}</Fragment>
}

export function renderMathInstructionWords(text: string): ReactNode {
  return text.split(/(\p{L}+)/u).map((part, index) => {
    const word = part.toLowerCase()
    const color = Object.hasOwn(mathColorNames, word) ? mathColorNames[word] : undefined
    return color || mathInstructionVerbs.has(word)
      ? <strong key={index} data-instruction-color={color}>{part}</strong>
      : part
  })
}

export function renderMathInstruction(text: string): ReactNode {
  return mathInstructionLines(text).map((line, index) => <Fragment key={index}>
    {index > 0 && <br />}{renderInline(line, true, true)}
  </Fragment>)
}

export function SheetCopy({ text, boldVerbs }: { text: string; boldVerbs?: boolean }) {
  return <>{renderSheetCopy(text, boldVerbs)}</>
}
