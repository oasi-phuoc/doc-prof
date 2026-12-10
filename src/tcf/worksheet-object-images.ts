import sources from './worksheet-object-images.generated.json'
import objects from './object-images.json'
import { tcfImageSrc } from './media'

const paths = new Set(sources.map(tcfImageSrc))
for (const object of objects) {
  paths.add(tcfImageSrc(object.image))
  for (const variant of object.variants ?? []) paths.add(tcfImageSrc(variant.image))
}

// Isolated subjects that use a warmer, more shaded studio backdrop.
const warmBackdrop = new Set([
  '/lib/images/tcf/qcm-audit/qcm-b1-legumes-accompagnement.png',
  ...[
    'pates-fraiches-030c', 'tarte-aux-pommes-031a', 'flan-au-caramel-031c', 'gateau-au-chocolat-033b',
    'assiette-de-charcuteries-034a', 'salade-de-laitue-034b', 'assiette-de-crudites-034c',
    'pates-fraiches-036a', 'flan-au-caramel-037a', 'assiette-plate-vide-038c',
    'gateau-aux-pommes-et-au-chocolat-140b',
  ].map(name => `/lib/images/tcf/qcm-audit/cfr/${name}.webp`),
])

export function hasWarmTcfObjectBackdrop(src: string): boolean {
  return warmBackdrop.has(src.split(/[?#]/, 1)[0]!)
}

export function isTcfObjectImage(src: string): boolean {
  const path = src.split(/[?#]/, 1)[0]!
  return paths.has(path) || warmBackdrop.has(path) || path.startsWith('/lib/images/tcf/co/objets/')
}
