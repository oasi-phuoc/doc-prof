export function waitForProgressPaint(): Promise<void> {
  return new Promise(resolve => {
    if (document.hidden) {
      setTimeout(resolve, 0)
      return
    }
    // The fallback also runs if the tab goes into the background before the next frame.
    const fallback = setTimeout(() => { cancelAnimationFrame(frame); resolve() }, 60)
    const frame = requestAnimationFrame(() => {
      clearTimeout(fallback)
      setTimeout(resolve, 0)
    })
  })
}
