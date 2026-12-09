import replacements from './three-themes-images.json'
import cfrReplacements from './content/po-cfr-theme-replacements.json'
import { tcfImageSrc } from './media'
import type { TcfNiveau } from './types'

/** Les anciens supports PO gardent leur thème, avec les illustrations générées. */
export function threeThemeImageSrc(src: string, niveau?: TcfNiveau): string {
  const resolved = tcfImageSrc(src)
  const [, path = resolved, suffix = ''] = resolved.match(/^([^?#]+)(.*)$/) ?? []
  const shared = (replacements as Record<string, string>)[path] ?? path
  const cfr = niveau === 'A1-A2' ? (cfrReplacements as Partial<Record<string, { path: string }>>)[shared]?.path : undefined
  return (cfr ?? shared) + suffix
}
