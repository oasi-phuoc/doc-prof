/**
 * Vérifie les phrases Soutien FR (types 9 / 10 / 12 / 14) de `src/francais/soutien/phrases/*.json`.
 *
 * Par niveau : A1 5–7 mots / ≥ 2 sons · A2 8–12 mots / ≥ 3 sons · B1 13–15 mots / ≥ 4 sons.
 * Format courant : phrases → mot → variantes par niveau et nombre.
 * Le format historique type9/type10/type12/type14 reste vérifiable.
 *
 *   node scripts/check-soutien-phrases.mjs            → toutes les banques
 *   node scripts/check-soutien-phrases.mjs a ch ou    → banques choisies
 *   node scripts/check-soutien-phrases.mjs --summary  → compte seulement
 */
import { createServer } from 'vite'
import { readFileSync, readdirSync, existsSync } from 'fs'
import { join } from 'path'

const DIR = 'src/francais/soutien/phrases'
const RANGES = { a1: [5, 7, 2], a2: [8, 12, 3], b1: [13, 15, 4] }
const ELISION = /\b(l|d|j|n|m|t|s|c|qu|jusqu|lorsqu|puisqu)[’']/gi
const DET_BLANK = /^(l[’']|le|la|les)$/i

function wordCounts(sentence) {
  const base = sentence.trim().split(/\s+/).filter((t) => /\p{L}|\d/u.test(t)).length
  const elisions = (sentence.match(ELISION) ?? []).length
  return [base, base + elisions]
}

function joinParts(parts) {
  return parts
    .map((p) => ('blank' in p ? p.blank : p.t))
    .join('')
}

function checkGrouped(data, id, countSound, pluralize) {
  const errors = []
  const totals = { a1: 0, a2: 0, b1: 0 }
  const seen = new Set()
  if (data.son !== id) errors.push(`son attendu : « ${id} »`)
  if (!countSound) errors.push(`banque inconnue « ${id} »`)
  if (data.phrases.length === 0) errors.push('banque vide')

  for (const [wordIndex, entry] of data.phrases.entries()) {
    const { word, variants } = entry ?? {}
    const entryTag = `phrases[${wordIndex}]`
    if (typeof word !== 'string' || !word.trim() || !Array.isArray(variants) || !variants.length) {
      errors.push(`${entryTag} : mot ou variantes manquants`)
      continue
    }
    for (const [variantIndex, variant] of variants.entries()) {
      const { level, number, sentences } = variant ?? {}
      const tag = `${entryTag}.variants[${variantIndex}] (${word})`
      if (!Object.hasOwn(RANGES, level) || !Array.isArray(sentences) || !sentences.length) {
        errors.push(`${tag} : niveau ou phrases invalides`)
        continue
      }
      if (number != null && number !== 'sing' && number !== 'plur') errors.push(`${tag} : nombre invalide`)
      const forms = number === 'plur' ? [word, pluralize(word)] : [word]
      const targets = forms.map((form) => form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
      const containsWord = new RegExp(`(?<!\\p{L})(?:${targets})(?!\\p{L})`, 'iu')
      const [min, max, minSound] = RANGES[level]

      for (const [index, sentence] of sentences.entries()) {
        const location = `${tag}.sentences[${index}] (${level})`
        if (typeof sentence !== 'string' || !sentence.trim()) {
          errors.push(`${location} : phrase vide`)
          continue
        }
        const text = sentence.trim()
        totals[level] += 1
        if (!containsWord.test(text)) errors.push(`${location} : mot cible absent de « ${text} »`)
        if (!/^\p{Lu}.*[.!?»]$/u.test(text)) errors.push(`${location} : majuscule ou ponctuation manquante`)
        const key = text.toLocaleLowerCase('fr')
        if (seen.has(key)) errors.push(`${location} : doublon « ${text} »`)
        seen.add(key)
        if (!wordCounts(text).some((count) => count >= min && count <= max)) {
          errors.push(`${location} : longueur hors ${min}–${max} mots « ${text} »`)
        }
        const hits = countSound?.(text)
        if (hits != null && hits < minSound) errors.push(`${location} : son ×${hits} < ${minSound} « ${text} »`)
      }
    }
  }
  return { errors, totals }
}

const args = process.argv.slice(2)
const summaryOnly = args.includes('--summary')
const wanted = args.filter((a) => !a.startsWith('--'))

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
let totalErrors = 0
try {
  const { soutienBankById } = await server.ssrLoadModule('/src/francais/soutien/banks.ts')
  const { countLessonPhonemeInText } = await server.ssrLoadModule('/src/francais/soutien/phoneme.ts')
  const { eSoundSegments } = await server.ssrLoadModule('/src/francais/soutien/e-sound.ts')
  const { pluralizeFrNoun } = await server.ssrLoadModule('/src/francais/soutien/det-plurals.ts')

  const files = existsSync(DIR)
    ? readdirSync(DIR)
        .filter((f) => f.endsWith('.json'))
        .map((f) => f.replace(/\.json$/, ''))
        .filter((id) => wanted.length === 0 || wanted.includes(id))
        .sort()
    : []
  if (files.length === 0) console.log('Aucun fichier dans', DIR)

  for (const id of files) {
    const bank = soutienBankById(id)
    const errors = []
    let data
    try {
      data = JSON.parse(readFileSync(join(DIR, `${id}.json`), 'utf8'))
    } catch (e) {
      console.log(`✗ ${id}: JSON invalide — ${e.message}`)
      totalErrors += 1
      continue
    }
    if (Array.isArray(data.phrases)) {
      const countSound = bank ? (text) => countLessonPhonemeInText(text, bank)
        : id === 'eu' ? (text) => eSoundSegments(text, true).filter(({ hit }) => hit).length
          : undefined
      const result = checkGrouped(data, id, countSound, pluralizeFrNoun)
      const levels = Object.entries(result.totals).map(([level, n]) => `${level}=${n}`).join(' ')
      console.log(`${result.errors.length ? '✗' : '✓'} ${id}: ${levels}`)
      if (!summaryOnly) for (const error of result.errors) console.log('   -', error)
      totalErrors += result.errors.length
      continue
    }
    if (!bank) errors.push(`banque inconnue « ${id} »`)
    const seen = new Map()
    const stats = { type9: {}, type10: {}, type12: {}, type14: {} }
    const perWordLevels = new Map()

    for (const kind of ['type9', 'type12', 'type14']) {
      const rows = Array.isArray(data[kind]) ? data[kind] : null
      if (!rows) {
        errors.push(`${kind}: tableau manquant`)
        continue
      }
      rows.forEach((row, i) => {
        const tag = `${kind}[${i}]`
        if (!row || typeof row !== 'object') return errors.push(`${tag}: entrée invalide`)
        const { level, sentence, word } = row
        if (!RANGES[level]) return errors.push(`${tag}: niveau « ${level} » invalide`)
        if (typeof sentence !== 'string' || !sentence.trim()) {
          return errors.push(`${tag}: phrase vide`)
        }
        stats[kind][level] = (stats[kind][level] ?? 0) + 1
        const s = sentence.trim()
        const [min, max, minSound] = RANGES[level]
        const [c1, c2] = wordCounts(s)
        const inRange = (c) => c >= min && c <= max
        if (!inRange(c1) && !inRange(c2)) {
          errors.push(`${tag} (${level}) ${c1} mots hors ${min}–${max} : « ${s} »`)
        }
        if (!/^[A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇŒ«"]/.test(s)) errors.push(`${tag}: majuscule initiale : « ${s} »`)
        if (!/[.!?»]$/.test(s)) errors.push(`${tag}: ponctuation finale : « ${s} »`)
        if (bank) {
          const n = countLessonPhonemeInText(s, bank)
          if (n < minSound) {
            errors.push(`${tag} (${level}) son ×${n} < ${minSound} : « ${s} »`)
          }
        }
        const key = s.toLowerCase()
        if (seen.has(key)) errors.push(`${tag}: doublon de ${seen.get(key)} : « ${s} »`)
        else seen.set(key, tag)
        if (kind === 'type9') {
          if (typeof word !== 'string' || !word.trim()) return errors.push(`${tag}: mot vide`)
          const w = word.trim().toLowerCase()
          if (!s.toLowerCase().includes(w)) {
            errors.push(`${tag}: mot « ${word} » absent de « ${s} »`)
          }
          const levels = perWordLevels.get(w) ?? new Set()
          levels.add(level)
          perWordLevels.set(w, levels)
        }
      })
    }
    for (const [w, levels] of perWordLevels) {
      const missing = ['a1', 'a2', 'b1'].filter((l) => !levels.has(l))
      if (missing.length) errors.push(`type9: « ${w} » sans niveau ${missing.join(', ')}`)
    }

    const type10 = Array.isArray(data.type10) ? data.type10 : null
    if (!type10) {
      errors.push('type10: tableau manquant')
    } else {
      const seen10 = new Map()
      type10.forEach((row, i) => {
        const tag = `type10[${i}]`
        if (!row || typeof row !== 'object') return errors.push(`${tag}: entrée invalide`)
        const { level, sentence, parts } = row
        if (!RANGES[level]) return errors.push(`${tag}: niveau « ${level} » invalide`)
        if (typeof sentence !== 'string' || !sentence.trim()) {
          return errors.push(`${tag}: phrase vide`)
        }
        stats.type10[level] = (stats.type10[level] ?? 0) + 1
        const s = sentence.trim()
        const [min, max, minSound] = RANGES[level]
        const [c1, c2] = wordCounts(s)
        const inRange = (c) => c >= min && c <= max
        if (!inRange(c1) && !inRange(c2)) {
          errors.push(`${tag} (${level}) ${c1} mots hors ${min}–${max} : « ${s} »`)
        }
        if (!/^[A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇŒ«"]/.test(s)) errors.push(`${tag}: majuscule initiale : « ${s} »`)
        if (!/[.!?»]$/.test(s)) errors.push(`${tag}: ponctuation finale : « ${s} »`)
        if (bank) {
          const n = countLessonPhonemeInText(s, bank)
          if (n < minSound) {
            errors.push(`${tag} (${level}) son ×${n} < ${minSound} : « ${s} »`)
          }
        }
        const key = s.toLowerCase()
        if (seen10.has(key)) errors.push(`${tag}: doublon de ${seen10.get(key)} : « ${s} »`)
        else seen10.set(key, tag)
        if (!Array.isArray(parts) || parts.length === 0) {
          return errors.push(`${tag}: parts manquantes`)
        }
        let blanks = 0
        for (const p of parts) {
          if (!p || typeof p !== 'object') {
            errors.push(`${tag}: part invalide`)
            continue
          }
          if ('blank' in p) {
            if (typeof p.blank !== 'string' || !DET_BLANK.test(p.blank.trim())) {
              errors.push(`${tag}: blank invalide « ${p.blank} »`)
            }
            blanks += 1
          } else if (typeof p.t !== 'string') {
            errors.push(`${tag}: texte invalide`)
          }
        }
        if (blanks < 1) errors.push(`${tag}: aucun trou le/la/les/l’`)
        const joined = joinParts(parts)
        if (joined !== s) {
          errors.push(`${tag}: parts ≠ sentence`)
        }
      })
      for (const level of ['a1', 'a2', 'b1']) {
        const n = stats.type10[level] ?? 0
        if (n < 3) errors.push(`type10: seulement ${n}/3 phrases ${level}`)
      }
    }

    const fmt = (o) => ['a1', 'a2', 'b1'].map((l) => `${l}=${o[l] ?? 0}`).join(' ')
    const head = `${errors.length ? '✗' : '✓'} ${id}: type9 ${perWordLevels.size} mots (${fmt(stats.type9)}) · type10 ${fmt(stats.type10)} · type12 ${fmt(stats.type12)} · type14 ${fmt(stats.type14)}`
    console.log(head)
    if (!summaryOnly) for (const e of errors) console.log('   -', e)
    totalErrors += errors.length
  }
} finally {
  await server.close()
}
console.log(totalErrors ? `\n${totalErrors} problème(s).` : '\nOK — aucune erreur.')
process.exit(totalErrors ? 1 : 0)
