// Mesurer également dans la fenêtre d’impression, une fois les polices et les images chargées.
export function fitFleContent(box:HTMLElement) {
  const article = box.querySelector<HTMLElement>('article')
  if (!article || !box.clientHeight || !box.clientWidth) return
  article.style.removeProperty('zoom')
  const ratio = Math.min(1,box.clientHeight/article.scrollHeight,box.clientWidth/article.scrollWidth)
  if (ratio < 1) article.style.zoom = String(ratio * .995)
}
