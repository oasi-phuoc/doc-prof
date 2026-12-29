import { useContext, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { QuestionEditorPanel } from './forms'

export function ContentFields({children,enabled=true}:{children:ReactNode,enabled?:boolean}) {
  const panel=useContext(QuestionEditorPanel)
  return enabled && panel?.target ? createPortal(children,panel.target) : children
}
