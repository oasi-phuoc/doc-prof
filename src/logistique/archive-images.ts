const archivedImage = /^(\.?\/(?:[a-zA-Z0-9._-]+\/)*assets\/logistique\/\d{3}\/\d{3}\/(?:commun|afp|cfc)\/[a-z0-9-]+?)(\.svg|-archive\.webp)$/

export function logistiqueRasterImagePath(src: string): string {
  return src.replace(archivedImage, '$1-archive.webp')
}

export function logistiqueArchiveImageAlias(src: string): string {
  return src.replace(archivedImage, (_, stem: string, suffix: string) =>
    stem + (suffix === '.svg' ? '-archive.webp' : '.svg'))
}
