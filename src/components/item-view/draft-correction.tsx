import { useLayoutEffect, useRef, type ReactNode } from 'react'

export function DraftCorrection({ children }: { children: ReactNode }) {
  const area = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const box = area.current
    const body = content.current
    if (!box || !body) return
    const fit = () => {
      const width = box.clientWidth
      const height = box.clientHeight
      if (!width || !height) return
      const scale = Math.min(1, width / body.scrollWidth, height / body.scrollHeight)
      body.style.transform = scale < 1 ? `scale(${scale})` : ''
    }
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    observer.observe(body)
    window.addEventListener('beforeprint', fit)
    fit()
    return () => {
      observer.disconnect()
      window.removeEventListener('beforeprint', fit)
    }
  }, [children])

  return <div className="draft-correction-overlay" ref={area}>
    <div className="draft-correction-content" ref={content}>{children}</div>
  </div>
}
