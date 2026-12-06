import type { ComponentPropsWithoutRef } from 'react'
import './study-theory.css'
import './guided-grammar-theory.css'
import './black-grammar-frames.css'

export function StudyTheorySheet({ className, ...props }: ComponentPropsWithoutRef<'article'>) {
  return <article {...props} className={`addition-theory study-theory${className ? ` ${className}` : ''}`} data-black-frames />
}
