import { createContext } from 'react'
import type { TcfTypeReponse } from '@/tcf/types'

type Forms = {
  modes?: readonly (TcfTypeReponse | undefined)[]
  change?: (index:number, form:TcfTypeReponse)=>void
  questionStart?:number
  toggleBreak?:(before:number)=>void
  support?:'only'|'after'
  manualStart?:boolean
  start:number
}
export const FleForms = createContext<Forms | undefined>(undefined)

export const QuestionEditorPanel = createContext<{
  target: HTMLDivElement | null
  detail?: {
    target: HTMLDivElement | null
    selected: ReadonlySet<string>
    open: (key:string)=>void
    close: ()=>void
    shown?: number
  }
  current: boolean
  scope: string
  show: (section: 'exercise' | 'content') => void
} | null>(null)
