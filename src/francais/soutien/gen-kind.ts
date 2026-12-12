import { soundMemoBatch } from './sound-memo'
/** Génération par kind Soutien FR (types 1–17) — extrait de generate.ts. */
import { pick, shuffle, type Rng } from '@/math/rng'
import { tagged } from '@/francais/phrase-sentences'
import type { Difficulty, MathItem, PhraseToken } from '@/math/types'
import { displayVocabLabel } from '@/francais/display-vocab-label'
import type { SoutienVowelBank } from './banks'
import { soutienAudioFor } from './audio'
import { audioOrderWordPool } from './audio-order'
import { completesFromType1Words } from './complete-blank'
import { soutienEntriesWithImages, soutienImageFor } from './images'
import type { SoutienKindId } from './kinds'
import {
  buildPhrasesForWord,
  soutienPhraseAudioPath,
} from './phrase-scramble-build'
import {
  compoundsForType1Words,
  countLessonPhonemeInText,
  lessonSoundGraphemes,
  lessonSyllableHits,
  lessonWordsBySound,
  lessonWordsForText,
  wordHasLessonLetter,
  wordHasLessonSound,
} from './phoneme'
import { buildWordSearch, wordSearchHitCells } from './word-search'
import { resolveGameImageSrc } from '@/jeux/image-resolve'
import { isSoutienType1Word, type1WordPool, type1Words } from './type1-words'
import { syllabifyFr } from './syllabify-fr'
import type { SoutienBatch, SoutienGenerateOptions } from './generate-options'
import { generateSoutienOrder, hasSoutienOrderFilters, SOUTIEN_ORDER_INSTRUCTION } from './order-options'
import { soutienPhrasesForSonOrAll, type SoutienLevelFilter, type SoutienPhraseLevel } from './phrases-data'
import { buildType10DetsFromWords } from './det-plurals'
import {
  AUDIO_ORDER_CLIPS,
  SOUTIEN_LISTEN_MAX,
  SOUTIEN_SYLLABLE_PAIR_MAX,
  buildSyllableReadingList,
  countSoundInPhrase,
  joinSoutienOrder,
  letterGrid,
  otherWords,
  syllableBlockRows,
} from './gen-kind-helpers'

const I_SOUND_CONTRASTS: Record<SoutienPhraseLevel, readonly string[]> = {
  a1: [
    'Le noyau roule près du banc.',
    'Yves lit près du crayon.',
    'Lina prend son stylo pour voyager.',
    'Nina range la feuille et le crayon.',
    'Le yoga commence à midi.',
    'Ce carton contient des noyaux.',
  ],
  a2: [
    'Lina écrit son prénom près du noyau avec son stylo.',
    'Nina range ses crayons avant de lire son livre de voyage.',
    'Yves sort du gymnase et retrouve le crayon de sa sœur.',
    'Le noyau tombe sur la feuille que Nina a posée.',
    'Au retour du yoga, Iris retrouve son cahier et son stylo.',
    'On range le noyau et la feuille dans le même carton.',
  ],
  b1: [
    'Yves lit son livre près du banc quand Lina dessine un noyau au crayon.',
    'Nina sort son stylo pour écrire le titre du carnet de voyage que Lina prépare.',
    'Après le yoga, Iris cherche son crayon pour finir le dessin du cygne à midi.',
    'Le noyau reste sur la feuille de Nina pendant que Lina range le matériel.',
    'Yves dessine le trajet du voyage, puis il donne son crayon et son stylo à Nina.',
    'On pose le noyau sur la feuille pour que Nina puisse le dessiner au crayon.',
  ],
}

/**
 * Types 12 / 14 : banque commune ; phrases avec au moins 3 fois le son de la fiche.
 * Repli : phrases banque locale / countPhrases / readPhrases.
 */
function curatedPhrases(
  bank: SoutienVowelBank,
  level: SoutienLevelFilter | undefined,
  rng: Rng,
  want: number,
): string[] | null {
  const minHits = 3
  /** Uniquement le fichier `phrases/<son>.json` de la fiche. */
  const candidates = soutienPhrasesForSonOrAll(bank.id, level)
  const pool = bank.id === 'e' || bank.sound === '/i/'
    ? candidates.filter(({ word }) => wordHasLessonLetter(word, bank))
    : candidates
  const rich = pool.filter((r) => countSoundInPhrase(r.sentence, bank) >= minHits)
  const source = rich.length > 0 ? rich : pool.filter((r) => countSoundInPhrase(r.sentence, bank) >= 1)
  if (source.length === 0) return null
  const unique = new Map<string, string>()
  for (const row of source) {
    if (!unique.has(row.sentence)) unique.set(row.sentence, row.sentence)
  }
  return shuffle(rng, [...unique.values()]).slice(0, want)
}

export function genKind(
  kind: SoutienKindId,
  bank: SoutienVowelBank,
  count: number,
  rng: Rng,
  _difficulty: Difficulty,
  options?: SoutienGenerateOptions,
): SoutienBatch {
  const n = Math.max(1, count)
  const soundLabel = bank.id === 'e' ? 'E (« e », « eu », « œu »)' : bank.sound

  switch (kind) {
    case 'memo-son': return soundMemoBatch(bank)
    case 'mots': {
      const libre =
        Boolean(options?.soutienMotsLibre) &&
        (options?.soutienMotsEntries?.some((e) => e.label.trim()) ?? false)
      const libreEntries = libre
        ? (options!.soutienMotsEntries ?? [])
            .filter((e) => e.label.trim())
            .slice(0, 16)
            .map((e, index) => {
              const raw = e.label.trim()
              const label = displayVocabLabel(raw)
              return {
                id: e.id || `soutien-libre-${index}`,
                label,
                imageSrc: e.imageHidden ? undefined : e.imageSrc || soutienImageFor(raw) || soutienImageFor(label),
                audioSrc: soutienAudioFor(raw) ?? soutienAudioFor(label),
              }
            })
        : null
      /** Alphabétisation : 3→9, 4→12 mots ; Soutien : jusqu’à 16. */
      const alphaCols = options?.alphaVocabCount != null
        ? Math.max(3, Math.min(4, Math.round(options.columns ?? 3) || 3))
        : null
      const alphaDefaultCount =
        alphaCols === 3 ? 9 : alphaCols === 4 ? 12 : null
      const vocabCap =
        options?.alphaVocabCount ??
        (alphaDefaultCount != null ? alphaDefaultCount : 16)
      const want = Math.max(1, Math.min(16, vocabCap))
      const rawWords = libreEntries
        ? libreEntries.map((e) => e.label)
        : type1Words(bank, rng, want)
      const entries = (
        libreEntries ??
        soutienEntriesWithImages(rawWords).map((e) => ({
          ...e,
          audioSrc: soutienAudioFor(e.label),
          label: displayVocabLabel(e.label),
        }))
      ).slice(0, want)
      const words = entries.map((e) => e.label)
      const total = Math.max(1, Math.min(want, entries.length))
      const cols =
        alphaCols != null
          ? alphaCols
          : total <= 4
            ? 2
            : total <= 6
              ? 3
              : 4
      const rows = Math.max(1, Math.ceil(total / cols))
      return {
        instruction: `On entend le son ${soundLabel} dans ces mots.`,
        preferredColumns: 1,
        items: [
          {
            layout: 'vocab-table',
            prompt: `On entend le son ${soundLabel} dans ces mots.`,
            vocabEntries: entries,
            vocabRows: rows,
            vocabCols: cols,
            labels: [...bank.graphemes],
            answer: words.join(' · '),
          },
        ],
      }
    }
    case 'lettres':
      return {
        instruction: `Entourez les lettres ${bank.letterUpper} ${bank.letterLower}.`,
        preferredColumns: 1,
        /** `count` = nombre de lignes du tableau de lettres. */
        items: [letterGrid(rng, bank, n)],
      }
    case 'syllabes': {
      /**
       * Deux blocs (script + Playwrite), même contenu.
       * `count` = lignes par bloc (défaut 3) ; moitié CV, moitié doubles sans nasal.
       */
      const cols = 5
      const rows = syllableBlockRows(n)
      const list = buildSyllableReadingList(rng, bank, cols * rows)
      return {
        instruction: 'Lisez les syllabes ci-dessous.',
        preferredColumns: 1,
        items: [
          {
            layout: 'syllable-table',
            prompt: 'Lisez les syllabes :',
            options: list,
            labels: [...bank.graphemes],
            answer: list.join(' · '),
            letterGridCols: cols,
          },
        ],
      }
    }
    case 'relier': {
      /**
       * Uniquement les mots du type 1 (même banque / tirage Voc) ;
       * défaut 12 mots en 2 colonnes.
       */
      const want = Math.max(1, Math.min(SOUTIEN_SYLLABLE_PAIR_MAX, n))
      const colCount = options?.columns === 1 ? 1 : 2
      const type1 = options?.type1Words ?? type1Words(bank, rng, options?.alphaVocabCount ?? 16)
      const pool = compoundsForType1Words(bank, type1)
      const compounds = shuffle(rng, pool).slice(0, Math.min(want, pool.length))
      const mid = colCount === 2 ? Math.ceil(compounds.length / 2) : compounds.length
      const groups =
        colCount === 2
          ? [compounds.slice(0, mid), compounds.slice(mid)]
          : [compounds]
      const left: string[] = []
      const right: string[] = []
      const pairs: Array<{ left: string; right: string }> = []
      for (const group of groups) {
        const gLeft = group.map((c) => c.parts[0])
        const gRight = shuffle(
          rng,
          group.map((c) => c.parts[1]),
        )
        left.push(...gLeft)
        right.push(...gRight)
        for (const c of group) pairs.push({ left: c.parts[0], right: c.parts[1] })
      }
      return {
        instruction: 'Reliez les parties et formez un mot.',
        preferredColumns: 1,
        bankQuestionCap: Math.min(SOUTIEN_SYLLABLE_PAIR_MAX, pool.length),
        items: [
          {
            layout: 'vocab-match',
            labels: left,
            options: right,
            vocabMatchMode: 'syllables',
            themeGraphemes: [...bank.graphemes],
            vocabPairs: pairs,
            letterGridCols: colCount,
            letterGridVariant: colCount === 2 ? 'table' : undefined,
            answer: compounds.map((c) => `${c.parts[0]} + ${c.parts[1]} → ${c.word}`).join(' · '),
          },
        ],
      }
    }
    case 'completer': {
      /** Grille image + Un/Une + trait CV/VC + QR ; mots = type 1 uniquement. */
      const cols = Math.max(1, Math.min(3, Math.round(options?.columns ?? 2) || 2))
      const libre =
        Boolean(options?.soutienCompleterLibre) &&
        (options?.soutienCompleterEntries?.some((e) => e.word.trim() && e.blank.trim()) ??
          false)
      const want = Math.max(1, Math.min(18, n))
      const pool = libre
        ? (options!.soutienCompleterEntries ?? [])
            .filter((e) => e.word.trim() && e.blank.trim())
            .slice(0, want)
            .map((row) => {
              const raw = row.word.trim()
              const word = displayVocabLabel(raw)
              return {
                article: row.article.trim() || 'Un',
                before: row.before,
                blank: row.blank.slice(0, 2),
                after: row.after,
                word,
                imageSrc: row.imageHidden ? undefined : row.imageSrc || soutienImageFor(raw) || soutienImageFor(word),
                audioSrc: soutienAudioFor(raw) ?? soutienAudioFor(word),
              }
            })
        : (() => {
            const type1 = type1Words(bank, rng, Math.max(18, want))
            const built = completesFromType1Words(bank, type1)
            return shuffle(rng, built)
              .map((row) => ({
                article: row.article,
                before: row.before,
                blank: row.blank,
                after: row.after,
                word: row.word,
                imageSrc: soutienImageFor(row.word) || resolveGameImageSrc(row.word),
                audioSrc: soutienAudioFor(row.word),
              }))
              .filter((row) => row.imageSrc && row.audioSrc)
              .slice(0, Math.min(want, built.length))
          })()
      const rows = Math.max(1, Math.ceil(pool.length / cols))
      return {
        instruction: 'Écoutez et Complétez les mots.',
        preferredColumns: 1,
        items: [
          {
            layout: 'syllable-complete',
            syllableCompletes: pool,
            answer: pool.map((row) => `${row.article} ${row.word}`).join(' · '),
            vocabRows: rows,
            vocabCols: cols,
            themeGraphemes: [...bank.graphemes],
          },
        ],
      }
    }
    case 'ecouter': {
      /** Grille : n° + case + trait (+ QR) ; positifs = son (au/eau admis pour /o/). */
      const cols = Math.max(1, Math.min(3, Math.round(options?.columns ?? 3) || 3))
      const need = Math.max(1, Math.min(SOUTIEN_LISTEN_MAX, n))
      const withAudio = (list: readonly string[]) => list.filter((w) => Boolean(soutienAudioFor(w)))
      const targetWords = lessonWordsBySound(bank)
      const soundPool = withAudio(targetWords)
      const negPool = withAudio(otherWords(bank))
      const posCount = Math.max(1, Math.min(need, Math.ceil(need * 0.55)))
      const negCount = Math.max(0, need - posCount)
      const positives = shuffle(rng, soundPool).slice(0, Math.min(posCount, soundPool.length))
      const negatives = shuffle(rng, negPool).slice(0, negCount)
      let optionsList = shuffle(rng, [...positives, ...negatives])
      if (optionsList.length < need) {
        const extra = shuffle(rng, [...soundPool, ...negPool]).filter(
          (w) => !optionsList.some((p) => p.toLowerCase() === w.toLowerCase()),
        )
        optionsList = [...optionsList, ...extra].slice(0, need)
      }
      // Repli si la banque audio est trop petite.
      if (optionsList.length < need) {
        const fallback = shuffle(rng, [...targetWords, ...otherWords(bank)]).filter(
          (w) => !optionsList.some((p) => p.toLowerCase() === w.toLowerCase()),
        )
        optionsList = [...optionsList, ...fallback].slice(0, need)
      }
      optionsList = optionsList.slice(0, need)
      const positiveSet = new Set(targetWords.map((w) => w.toLowerCase()))
      const checked = optionsList.filter((w) => positiveSet.has(w.toLowerCase()))
      const audios = optionsList.map((w) => soutienAudioFor(w))
      const shown = optionsList.map(displayVocabLabel)
      const shownChecked = checked.map(displayVocabLabel)
      return {
        instruction: `Écoutez les mots et cochez quand vous entendez le son ${soundLabel}.`,
        preferredColumns: 1,
        items: [
          {
            layout: 'listen-check',
            options: shown,
            optionAudioSrcs: audios.map((a) => a ?? ''),
            labels: shownChecked,
            answer: shownChecked.join(' · '),
            letterGridCols: cols,
            themeGraphemes: [...lessonSoundGraphemes(bank)],
          },
        ],
      }
    }
    case 'ecouter-image': {
      /** Grille images fluide ; positifs = son (au/eau admis pour /o/). Uniquement mots avec image fichier. */
      const cols = Math.max(3, Math.min(5, Math.round(options?.columns ?? 3) || 3))
      const need = Math.max(1, Math.min(SOUTIEN_LISTEN_MAX, n))
      const withImg = (list: readonly string[]) => list.filter((w) => isSoutienType1Word(w))
      const soundPool = lessonWordsBySound(bank)
      const posPool = withImg(soundPool)
      const negPool = withImg([
        ...otherWords(bank),
        ...bank.completes.map((c) => c.word).filter((w) => !wordHasLessonSound(w, bank)),
        ...bank.syllableItems
          .map((item) => item.word)
          .filter((w) => !wordHasLessonSound(w, bank)),
      ])
      const posCount = Math.max(1, Math.min(need, Math.ceil(need * 0.55)))
      const positives = shuffle(rng, posPool).slice(0, Math.min(posCount, posPool.length))
      const negatives = shuffle(
        rng,
        negPool.filter((w) => !positives.some((p) => p.toLowerCase() === w.toLowerCase())),
      ).slice(0, Math.max(0, need - positives.length))
      let pool = shuffle(rng, [...positives, ...negatives])
      if (pool.length < need) {
        const extra = withImg([...soundPool, ...otherWords(bank)]).filter(
          (w) => !pool.some((p) => p.toLowerCase() === w.toLowerCase()),
        )
        pool = [...pool, ...shuffle(rng, extra)].slice(0, need)
      }
      // Alignement strict : un mot = une image fichier (sinon on retire le couple).
      const paired = pool
        .filter((w) => isSoutienType1Word(w))
        .map((w) => ({
          w,
          img: resolveGameImageSrc(w) || soutienImageFor(w) || '',
        }))
        .filter((row): row is { w: string; img: string } => Boolean(row.img))
        .slice(0, need)
      pool = paired.map((p) => p.w)
      const finalImages = paired.map((p) => p.img)
      const audios = pool.map((w) => soutienAudioFor(w))
      const positiveSet = new Set(soundPool.map((w) => w.toLowerCase()))
      const checked = pool.filter((w) => positiveSet.has(w.toLowerCase()))
      const shown = pool.map(displayVocabLabel)
      const shownChecked = checked.map(displayVocabLabel)
      return {
        instruction: `Écoutez les mots et cochez quand vous entendez le son ${soundLabel}.`,
        preferredColumns: 1,
        items: [
          {
            layout: 'listen-check',
            options: shown,
            optionImages: finalImages,
            optionAudioSrcs: audios.map((a) => a ?? ''),
            imagesAvailable: true,
            labels: shownChecked,
            answer: shownChecked.join(' · '),
            letterGridCols: cols,
            themeGraphemes: [...lessonSoundGraphemes(bank)],
          },
        ],
      }
    }
    case 'syllabe-son': {
      /** Grille fluide ; count = nb de cartes ; colonnes 1–3 ; ≥ 2 syllabes orales avec le son. */
      const cols = Math.max(1, Math.min(3, Math.round(options?.columns ?? 3) || 3))
      const need = Math.max(1, Math.min(18, n))
      const pool = shuffle(
        rng,
        bank.syllableItems.filter(
          (item) =>
            syllabifyFr(item.word).length >= 2 &&
            (wordHasLessonLetter(item.word, bank) || wordHasLessonSound(item.word, bank)),
        ),
      )
      let chosen = pool.filter((item) => {
        const raw = item.word.trim()
        const word = displayVocabLabel(raw)
        return Boolean(
          resolveGameImageSrc(raw) || soutienImageFor(raw) || soutienImageFor(word),
        )
      })
      if (chosen.length < need) {
        const rest = bank.syllableItems.filter(
          (item) =>
            syllabifyFr(item.word).length >= 2 &&
            !chosen.some((t) => t.word.toLowerCase() === item.word.toLowerCase()) &&
            Boolean(
              resolveGameImageSrc(item.word) ||
                soutienImageFor(item.word) ||
                soutienImageFor(displayVocabLabel(item.word)),
            ),
        )
        chosen = [...chosen, ...shuffle(rng, rest)]
      }
      chosen = chosen.slice(0, need)
      return {
        instruction: `À quelle syllabe entendez-vous le son ${soundLabel} ?`,
        preferredColumns: 1,
        items: [
          {
            layout: 'syllable-sound',
            syllableSoundItems: chosen.map((item) => {
              const raw = item.word.trim()
              const word = displayVocabLabel(raw)
              const parts = syllabifyFr(word)
              const hitIndices = lessonSyllableHits(parts, bank)
              const imageSrc =
                resolveGameImageSrc(raw) ||
                soutienImageFor(raw) ||
                soutienImageFor(word) ||
                soutienImageFor(raw.toLowerCase())
              return {
                word,
                parts,
                hitIndex: hitIndices[0] ?? -1,
                hitIndices,
                imageSrc,
                audioSrc: soutienAudioFor(raw) ?? soutienAudioFor(word),
              }
            }),
            answer: chosen
              .map((item) => {
                const word = displayVocabLabel(item.word)
                const parts = syllabifyFr(word)
                const hits = lessonSyllableHits(parts, bank).map((i) => parts[i]!)
                return hits.length ? `${word} → ${hits.join(' · ')}` : word
              })
              .join(' · '),
            letterGridCols: cols,
            themeGraphemes: [...bank.graphemes],
          },
        ],
      }
    }
    case 'lettres-phrase': {
      /** Phrases illustratives ; exclut mots types 1 et 5 ; lettres sous le trait. */
      const want = Math.max(1, Math.min(16, n))
      const exclude = new Set(
        (options?.excludeWords ?? []).map((w) => displayVocabLabel(w).toLowerCase()),
      )
      const isTarget = (raw: string) => {
        const word = displayVocabLabel(raw)
        return isSoutienType1Word(raw) &&
          wordHasLessonSound(raw, bank) && wordHasLessonLetter(word, bank) && countLessonPhonemeInText(word, bank) > 0
      }
      type ScrambleRow = { sentence: string; word: string; letters: string }
      const byWord = new Map<string, ScrambleRow[]>()
      const enoughNewWords = () => [...byWord.keys()].filter((word) => !exclude.has(word)).length >= want
      /** Fichier `phrases/<son>.json` du son de la fiche uniquement. */
      const curatedRows = soutienPhrasesForSonOrAll(bank.id, options?.level)
      for (const row of curatedRows) {
        if (!isTarget(row.word)) continue
        const scramble: ScrambleRow = { sentence: row.sentence, word: row.word, letters: '' }
        const key = displayVocabLabel(row.word).toLowerCase()
        const list = byWord.get(key) ?? []
        list.push(scramble)
        byWord.set(key, list)
      }
      if (!enoughNewWords()) {
        const fromBank = bank.scrambles.filter(({ word }) => isTarget(word))
        for (const row of shuffle(rng, fromBank)) {
          if (enoughNewWords()) break
          const key = displayVocabLabel(row.word).toLowerCase()
          if (byWord.has(key)) continue
          byWord.set(key, [row])
        }
      }
      if (!enoughNewWords()) {
        const extraWords = type1WordPool(bank).filter(isTarget)
        for (const raw of shuffle(rng, extraWords)) {
          if (enoughNewWords()) break
          const key = displayVocabLabel(raw).toLowerCase()
          if (byWord.has(key)) continue
          const phrases = buildPhrasesForWord(raw, bank.sound, byWord.size)
          if (phrases.length === 0) continue
          byWord.set(
            key,
            phrases.map((sentence) => ({
              sentence,
              word: displayVocabLabel(raw),
              letters: '',
            })),
          )
        }
      }
      const wordKeys = shuffle(rng, [...byWord.keys()])
      const chosenKeys = [...wordKeys.filter((word) => !exclude.has(word)), ...wordKeys.filter((word) => exclude.has(word))].slice(0, want)
      const rows = chosenKeys
        .map((key) => {
          const variants = byWord.get(key) ?? []
          if (variants.length === 0) return null
          return pick(rng, variants)
        })
        .filter((row): row is NonNullable<typeof row> => Boolean(row))
      return {
        instruction: bank.id === 'e'
          ? `Écrivez le mot à l’aide des lettres. On entend le son ${soundLabel} dans ce mot.`
          : `Écrivez le mot à l’aide des lettres. Le mot contient « ${bank.letterUpper} ». On entend ${bank.sound}.`,
        preferredColumns: 1,
        items: [
          {
            layout: 'phrase-scramble',
            phraseScrambles: rows.map((row) => {
              const word = displayVocabLabel(row.word)
              const lower = row.sentence.toLowerCase()
              const w = word.toLowerCase()
              const idx = lower.indexOf(w)
              const before = idx >= 0 ? row.sentence.slice(0, idx) : `${row.sentence} `
              const after =
                idx >= 0 ? row.sentence.slice(idx + word.length) : ''
              const letters = shuffle(
                rng,
                [...word.toLocaleUpperCase('fr-FR')].filter((ch) => /\p{L}/u.test(ch)),
              ).join(' ')
              const sentence =
                idx >= 0 ? row.sentence : `${before}${word}${after}`.trim()
              return {
                before,
                after,
                word,
                letters,
                imageSrc: soutienImageFor(row.word) || soutienImageFor(word),
                audioSrc: soutienPhraseAudioPath(sentence),
                sentence,
              }
            }),
            answer: rows.map((row) => displayVocabLabel(row.word)).join(' · '),
            themeGraphemes: [...lessonSoundGraphemes(bank)],
          },
        ],
      }
    }
    case 'determinants': {
      /**
       * Type 10 : mots du type 5 → phrases banque 9+12.
       * Trait seulement sur le déterminant du mot type 5 ([sing] / [plur]).
       * Sur 8 : ≥ 5 singulier, ≥ 2 pluriel, reste aléatoire.
       */
      const want = Math.max(1, Math.min(16, n))
      const articleByWord = new Map(
        bank.completes.map((c) => [displayVocabLabel(c.word).toLowerCase(), c.article as string]),
      )
      const poolWords = options?.type5Words != null
        ? options.type5Words.map((word) => ({ word, article: options.type5Articles?.[word.toLowerCase()] ??
          articleByWord.get(displayVocabLabel(word).toLowerCase()) }))
        : genKind('completer', bank, 12, rng, _difficulty, options).items[0]?.syllableCompletes ?? []
      /** Type 10 : phrases du son de la fiche (mot type 5) ; repli tous sons si vide. */
      const bankPhrases = soutienPhrasesForSonOrAll(bank.id, options?.level)
      const rows = buildType10DetsFromWords(poolWords, rng, want, bankPhrases)
      return {
        instruction: 'Complétez avec les déterminants l’, le, la ou les.',
        preferredColumns: 1,
        items: [
          {
            layout: 'determinant-fill',
            determinantFills: rows,
            answer: rows.map((row) => row.sentence).join(' · '),
            themeGraphemes: [...bank.graphemes],
          },
        ],
      }
    }
    case 'dictee': {
      /** Grille 2 colonnes ; count = nb de mots ; trait continu, sans bordure.
       * Même bassin que le type 1 (mots + images de la fiche). */
      const want = Math.max(1, Math.min(16, n))
      const fromFiche = (options?.type1Words ?? []).filter((w) => w.trim())
      const pool = fromFiche.length > 0 ? fromFiche : type1Words(bank, rng, Math.max(16, want))
      const words = shuffle(rng, [...pool])
        .slice(0, Math.min(want, pool.length))
        .map(displayVocabLabel)
      return {
        instruction: 'Dictée. Écrivez les mots correctement !',
        preferredColumns: 1,
        items: [
          {
            layout: 'dictee-grid',
            dicteeWords: words,
            answer: words.join(' · '),
            themeGraphemes: [...bank.graphemes],
          },
        ],
      }
    }
    case 'compter': {
      /** Phrases (9 par défaut) + compter le son (≥ 3 fois le son de la fiche). */
      const want = Math.max(1, Math.min(12, n))
      const contrastPool = options?.level && options.level !== 'all'
        ? I_SOUND_CONTRASTS[options.level]
        : Object.values(I_SOUND_CONTRASTS).flat()
      const contrasts = bank.sound === '/i/'
        ? shuffle(rng, [...contrastPool]).slice(0, Math.max(1, Math.floor(want / 3)))
        : []
      const regularCount = want - contrasts.length
      const phrases =
        curatedPhrases(bank, options?.level, rng, regularCount) ??
        shuffle(
          rng,
          bank.countPhrases.filter((p) => countSoundInPhrase(p, bank) >= 3),
        ).slice(0, regularCount)
      const fallback =
        phrases.length > 0
          ? phrases
          : shuffle(rng, [...bank.countPhrases]).slice(0, regularCount)
      const rows = contrasts.length > 0 ? shuffle(rng, [...fallback, ...contrasts]) : fallback
      const items = rows.map((phrase) => ({
        phrase,
        count: countSoundInPhrase(phrase, bank),
      }))
      return {
        instruction: `Combien de fois entendez-vous le son ${soundLabel} ?`,
        preferredColumns: 1,
        items: [
          {
            layout: 'count-sound',
            countSoundItems: items,
            answer: items.map((it) => String(it.count)).join(' · '),
          },
        ],
      }
    }
    case 'ordre': {
      /** Pastilles Gattegno uniquement (pas de coloriage des lettres du son). */
      const want = Math.max(1, Math.min(12, n))
      const filters = options?.orderFilters
      if (filters && hasSoutienOrderFilters(filters)) {
        return generateSoutienOrder(bank, want, rng, filters)
      }
      const rows = shuffle(rng, [...bank.orderSentences]).slice(
        0,
        Math.min(want, bank.orderSentences.length),
      )
      return {
        instruction: SOUTIEN_ORDER_INSTRUCTION,
        preferredColumns: 1,
        items: rows.map((taggedParts) => {
          const ordered: PhraseToken[] = tagged(taggedParts.join(' '))
          const scrambled = shuffle(rng, [...ordered])
          const sentence = joinSoutienOrder(ordered)
          return {
            layout: 'phrase-order' as const,
            tokens: scrambled,
            labels: ordered.map((t) => t.text),
            answer: sentence,
            responseAnswer: sentence,
          }
        }),
      }
    }
    case 'lire': {
      /** Phrases (19 par défaut) ; ≥ 3 fois le son ; voyelle du thème en couleur. */
      const want = Math.max(1, Math.min(20, n))
      const curated = curatedPhrases(bank, options?.level, rng, want)
      const fromBank = shuffle(
        rng,
        bank.readPhrases.filter((p) => countSoundInPhrase(p, bank) >= 3),
      ).slice(0, want)
      const phrases =
        curated && curated.length > 0
          ? curated
          : fromBank.length > 0
            ? fromBank
            : shuffle(rng, [...bank.readPhrases]).slice(0, Math.min(want, bank.readPhrases.length))
      return {
        instruction: 'Lisez les phrases.',
        preferredColumns: 1,
        items: [
          {
            layout: 'read-phrases',
            readPhrases: phrases,
            answer: phrases.join(' · '),
            themeGraphemes: [...bank.graphemes],
          },
        ],
      }
    }
    case 'associer-audio':
    case 'associer-image': {
      /**
       * Types 14 (mots) / 15 (images) :
       * count = nb de séries (1–3) ; chaque série = 4 QR + 4 cases.
       * Aucun mot / image répété d’une série à l’autre.
       * Type 14 : uniquement des mots avec audio (QR).
       */
      const seriesCount = Math.max(1, Math.min(3, n))
      const mode = kind === 'associer-image' ? 'images' : 'words'
      const exclude = new Set(
        (options?.excludeWords ?? []).map((w) => w.toLowerCase()),
      )
      const used = new Set<string>()

      const takeWords = (pool: string[], want: number): string[] => {
        const available = pool.filter((w) => {
          const key = w.toLowerCase()
          return !used.has(key) && !exclude.has(key)
        })
        if (available.length < want) return []
        const picked = shuffle(rng, available).slice(0, want)
        for (const w of picked) used.add(w.toLowerCase())
        return picked
      }

      const pool = audioOrderWordPool(bank, mode, options)

      const items: MathItem[] = []
      for (let s = 0; s < seriesCount; s++) {
        const rawWords = takeWords(pool, AUDIO_ORDER_CLIPS)
        if (rawWords.length < AUDIO_ORDER_CLIPS) break
        const clips = rawWords.map((word) => ({
          word: displayVocabLabel(word),
          audioSrc: soutienAudioFor(word) ?? undefined,
        }))
        const slotSource = clips.map((clip, i) => ({
          word: mode === 'words' ? clip.word : undefined,
          imageSrc:
            mode === 'images'
              ? soutienImageFor(rawWords[i]!) || undefined
              : undefined,
          correctNum: i + 1,
        }))
        const slots = shuffle(rng, slotSource)
        items.push({
          layout: 'audio-order',
          audioOrder: { mode, clips, slots },
          answer: clips.map((c, i) => `${i + 1} → ${c.word}`).join(' · '),
          themeGraphemes: [...bank.graphemes],
        })
      }

      return {
        instruction:
          mode === 'images'
            ? 'Écoutez et classez les images dans l’ordre.'
            : 'Écoutez et classez les mots dans l’ordre.',
        preferredColumns: 1,
        items,
      }
    }
    case 'mots-meles': {
      /** Liste 12 mots + grille 15×15 (H/V) ; lettres sans accents ni ligatures.
       * Image non requise : bassin texte (banque + lecture + Voc). */
      const textPool = lessonWordsForText(bank).map(displayVocabLabel)
      const searchPool = [
        ...bank.wordSearchWords.map(displayVocabLabel),
        ...textPool,
      ]
      const puzzle = buildWordSearch(rng, searchPool)
      const hits = [...wordSearchHitCells(puzzle.placements)]
      return {
        instruction: 'Entourez les mots dans la grille.',
        preferredColumns: 1,
        items: [
          {
            layout: 'word-search',
            wordSearch: {
              ...puzzle,
              hitCells: hits,
            },
            answer: puzzle.words.join(' · '),
            themeGraphemes: [...bank.graphemes],
          },
        ],
      }
    }
    default:
      return { instruction: 'Complétez.', items: [] }
  }
}
