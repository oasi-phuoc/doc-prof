import type { Candidate } from './model'

export type SpreadsheetFormat = 'csv' | 'xlsx'
type Cell = string | number
type Sheet = { name: string; rows: Cell[][] }

export const rosterSpreadsheet = (candidates: Candidate[]) => ({ name: 'Candidats', rows: [
  ['Nom', 'Prénom', 'Classe', 'Niveau'],
  ...candidates.map(({ familyName, givenName, className, level }) => [familyName, givenName, className, level]),
] })

export function csvContent(rows: Cell[][], neutralize = true) {
  return rows.map(row => row.map(cell => {
    const value = String(cell)
    const safe = neutralize && typeof cell === 'string' && /^\s*[=+\-@]/u.test(value) ? "'" + value : value
    return '"' + safe.replaceAll('"', '""') + '"'
  }).join(';')).join('\r\n')
}

export async function excelContent(sheet: Sheet) {
  const { default: writeExcel } = await import('write-excel-file/universal')
  const [header, ...rows] = sheet.rows
  return writeExcel([header.map(value => ({ value: String(value), fontWeight: 'bold' as const })), ...rows], {
    sheet: sheet.name,
    stickyRowsCount: 1,
    columns: header.map((_, index) => ({ width: Math.min(44, Math.max(12, ...sheet.rows.map(row => String(row[index] ?? '').length + 2))) })),
  }).toBlob()
}

export async function readRosterExcel(buffer: ArrayBuffer) {
  const { default: readExcel } = await import('read-excel-file/universal')
  const sheets = await readExcel(buffer).catch(() => { throw Error('Le classeur Excel est illisible. Vérifiez qu’il s’ouvre et qu’il est au format .xlsx.') })
  const worksheet = sheets.find(entry => entry.sheet === 'Candidats') ?? sheets.find(entry => entry.data.some(row => row.some(cell => cell !== null)))
  if (!worksheet) throw Error('Le classeur Excel ne contient pas de liste.')
  if (worksheet.data.length > 3001) throw Error('La liste doit contenir au maximum 3 000 candidats.')
  const rows = worksheet.data.map(row => {
    const cells = row.slice(0, 5).map(cell => String(cell ?? '').replace(/[\r\n]+/g, ' '))
    while (cells.length && !cells[cells.length - 1].trim()) cells.pop()
    return cells
  })
  return csvContent(rows, false)
}

export async function downloadSpreadsheet(filename: string, format: SpreadsheetFormat, sheet: Sheet) {
  const blob = format === 'xlsx' ? await excelContent(sheet)
    : new Blob(['\uFEFF', csvContent(sheet.rows)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename + '.' + format
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
