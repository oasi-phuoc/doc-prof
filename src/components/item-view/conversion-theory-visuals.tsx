import type { ReactNode } from 'react'
import { conversionPracticeItem, type ConversionTableData } from '@/math/conversion-practice'
import { ConversionShapeDiagram, ConversionTable, ConversionTimelineDiagram } from './conversion-practice'
import { MeasurementScale } from './measurement-practice'

function solvedTable(practice: ConversionTableData) {
  return <ConversionTable practice={practice} item={conversionPracticeItem(practice)} mode="answers" />
}

export const conversionTheoryVisuals: Readonly<Record<string, ReactNode>> = {
  conversions: solvedTable({ kind: 'table', family: 'longueur', value: 1.5, from: 'm', to: 'cm' }),
  'conversions-masses-theorie': <MeasurementScale scale={{ kind: 'mass', unit: 'kg', step: 0.25, tick: 7 }} />,
  'conversions-capacites-theorie': <MeasurementScale scale={{ kind: 'capacity', unit: 'mL', step: 100, tick: 5 }} />,
  'conversions-aires-theorie': <ConversionShapeDiagram shape={{ kind: 'area', sides: [1, 1, 1], unit: 'm' }} />,
  'conversions-volumes-theorie': <ConversionShapeDiagram shape={{ kind: 'volume', sides: [1, 1, 1], unit: 'dm' }} />,
  'conversions-volume-capacite-theorie': <div className="math-study-side-illustrations">
    <div><strong>1 dm³</strong><ConversionShapeDiagram shape={{ kind: 'volume', sides: [1, 1, 1], unit: 'dm' }} /></div>
    <div><strong>1 L = 1 000 mL</strong><MeasurementScale scale={{ kind: 'capacity', unit: 'mL', step: 125, tick: 8 }} /></div>
  </div>,
  'mesures-temps': <ConversionTimelineDiagram practice={{ kind: 'timeline', start: 840, duration: 75 }} showJumps />,
  'conversions-frise-theorie': <ConversionTimelineDiagram practice={{ kind: 'timeline', start: 875, duration: 45 }} showJumps />,
}
