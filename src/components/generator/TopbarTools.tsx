import { ClassPlayLink } from './ClassPlayLink'
import { NumberEntry } from '@/components/generator/NumberEntry'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { CatalogMenu, CatalogNavigationLinks, SettingsIcon } from './CatalogNavigation'
import { RangeSetting } from './RangeSetting'
import { SheetFontSelect } from './SheetFontSelect'
import type { SheetFontId } from '@/typography/font-families'
import {
  TCF_OBJECT_BACKGROUNDS,
  THEME_COLORS,
  THEME_TONES,
  contrastOnTheme,
  hexToHue,
  hslToHex,
  hueFromPointer,
} from '@/components/generator/theme'
import { MAX_BASE_FONT_SIZE, MIN_BASE_FONT_SIZE } from '@/components/generator/typography'
import type { SheetMargin } from '@/components/generator/page-border'
import {
  SHEET_FORMAT_LABELS,
  type SheetFormat,
} from '@/components/generator/sheet-format'

function ColorSection({
  themeColor,
  onChange,
}: {
  themeColor: string
  onChange: (color: string) => void
}) {
  const [hue, setHue] = useState(() => hexToHue(themeColor))
  const [toneId, setToneId] = useState<(typeof THEME_TONES)[number]['id']>('vif')
  const [customOpen, setCustomOpen] = useState(false)
  const wheelRef = useRef<HTMLButtonElement>(null)
  const dragging = useRef(false)
  const toneRef = useRef(toneId)
  const onChangeRef = useRef(onChange)
  const isPreset = THEME_COLORS.some((swatch) => swatch.color === themeColor)

  useEffect(() => {
    toneRef.current = toneId
  }, [toneId])
  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  const applyHueTone = (nextHue: number, nextTone: (typeof THEME_TONES)[number]['id']) => {
    const tone = THEME_TONES.find((item) => item.id === nextTone) ?? THEME_TONES[2]
    onChangeRef.current(hslToHex(nextHue, tone.s, tone.l))
  }

  const pickFromPointer = (clientX: number, clientY: number) => {
    const wheel = wheelRef.current
    if (!wheel) return
    const nextHue = hueFromPointer(wheel, clientX, clientY)
    setHue(nextHue)
    applyHueTone(nextHue, toneRef.current)
  }

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (!dragging.current) return
      pickFromPointer(event.clientX, event.clientY)
    }
    const stop = () => {
      dragging.current = false
    }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerup', stop)
    return () => {
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerup', stop)
    }
  }, [])

  const knobStyle = {
    left: `${50 + 38 * Math.sin((hue * Math.PI) / 180)}%`,
    top: `${50 - 38 * Math.cos((hue * Math.PI) / 180)}%`,
    background: hslToHex(hue, 84, 48),
  } as CSSProperties

  return (
    <div className="settings-section" role="group" aria-label="Couleur du thème">
      <p className="settings-section-title">Couleur du thème</p>
      <div className="theme-color-choices is-compact">
        {THEME_COLORS.map((swatch) => (
          <button
            key={swatch.id}
            type="button"
            aria-pressed={themeColor === swatch.color}
            aria-label={swatch.label}
            title={swatch.label}
            className={`theme-color-swatch${themeColor === swatch.color ? ' active' : ''}`}
            style={{ background: swatch.color }}
            onClick={() => {
              onChange(swatch.color)
              setCustomOpen(false)
            }}
          />
        ))}
        <button
          type="button"
          aria-pressed={!isPreset}
          aria-expanded={customOpen}
          aria-label="Autre couleur"
          title="Autre couleur"
          className={`theme-color-swatch theme-color-other${!isPreset ? ' active' : ''}`}
          style={!isPreset ? { background: themeColor } : undefined}
          onClick={() => {
            setHue(hexToHue(themeColor))
            setCustomOpen((v) => !v)
          }}
        />
      </div>
      {customOpen ? (
        <div className="theme-color-picker" role="dialog" aria-label="Cercle chromatique">
          <button
            ref={wheelRef}
            type="button"
            className="theme-hue-wheel"
            aria-label="Choisir une teinte"
            onPointerDown={(event) => {
              dragging.current = true
              event.currentTarget.setPointerCapture(event.pointerId)
              pickFromPointer(event.clientX, event.clientY)
            }}
          >
            <span className="theme-hue-knob" style={knobStyle} />
          </button>
          <div className="theme-tone-row" role="group" aria-label="Ton de la couleur">
            {THEME_TONES.map((tone) => (
              <button
                key={tone.id}
                type="button"
                className={`theme-tone-chip${toneId === tone.id ? ' active' : ''}`}
                style={{
                  background: hslToHex(hue, tone.s, tone.l),
                  color: contrastOnTheme(hslToHex(hue, tone.s, tone.l)),
                }}
                onClick={() => {
                  setToneId(tone.id)
                  applyHueTone(hue, tone.id)
                }}
              >
                {tone.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

function ExerciseGapSection({
  value,
  onChange,
}: {
  value: number
  onChange: (gap: number) => void
}) {
  const [draft, setDraft] = useState(String(value))
  useEffect(() => {
    setDraft(String(value))
  }, [value])
  const apply = (raw: string, restore: boolean) => {
    if (!/^\d+$/.test(raw)) {
      if (restore) setDraft(String(value))
      return
    }
    const next = Number(raw)
    if (next <= 80) onChange(next)
    else if (restore) setDraft(String(value))
  }
  return (
    <div className="settings-section" role="group" aria-label="Espace entre les exercices">
      <label className="settings-gap-label" htmlFor="exercise-gap">
        <span>Espace entre les exercices</span>
        <NumberEntry
          id="exercise-gap"
          inputMode="numeric"
          min={0}
          max={80}
          step={1}
          value={draft}
          onChange={(event) => {
            const raw = event.currentTarget.value
            setDraft(raw)
            apply(raw, false)
          }}
          onBlur={() => apply(draft, true)}
        />
      </label>
      <p className="settings-gap-hint">En pixels, entre les exercices d’une même page. Le premier n’en a pas.</p>
    </div>
  )
}

function FontSizeSection({
  fontSize,
  sheetFont,
  onSheetFontChange,
  onChange,
}: {
  fontSize: number
  sheetFont: SheetFontId
  onSheetFontChange: (font: SheetFontId) => void
  onChange: (size: number) => void
}) {
  return (
    <div className="settings-section" role="group" aria-label="Police et taille du texte">
      <SheetFontSelect value={sheetFont} onChange={onSheetFontChange} />
      <RangeSetting label="Taille du corps du texte" min={MIN_BASE_FONT_SIZE} max={MAX_BASE_FONT_SIZE}
        value={fontSize} onChange={onChange} />
    </div>
  )
}

function FormatSection({
  sheetFormat,
  onChange,
  portraitOnly,
}: {
  sheetFormat: SheetFormat
  onChange: (format: SheetFormat) => void
  portraitOnly?: boolean
}) {
  if (portraitOnly) return <p className="settings-section-title">Format de page · A4 portrait</p>
  const formats: SheetFormat[] = ['a4-portrait', 'a5-double-landscape']
  return (
    <div className="settings-section" role="radiogroup" aria-label="Format de page">
      <p className="settings-section-title">Format de page</p>
      <div className="settings-format-list">
        {formats.map((format) => (
          <button
            key={format}
            type="button"
            role="radio"
            aria-checked={sheetFormat === format}
            className={`settings-format-option${sheetFormat === format ? ' active' : ''}`}
            onClick={() => onChange(format)}
          >
            <span className="settings-format-radio" aria-hidden="true" />
            <span className="settings-format-copy">
              <strong>{SHEET_FORMAT_LABELS[format]}</strong>
              {format === 'a5-double-landscape' ? (
                <span>A4 paysage coupée en deux mini-fiches A5</span>
              ) : (
                <span>Feuille A4 verticale classique</span>
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function PageBorderSection({
  pageBorder,
  onChange,
}: {
  pageBorder: boolean
  onChange: (on: boolean) => void
}) {
  const options = [
    { on: true, title: 'Avec bordure', hint: 'Cadre autour de la feuille' },
    { on: false, title: 'Sans bordure', hint: 'Pas de cadre sur la feuille' },
  ]
  return (
    <div className="settings-section" role="radiogroup" aria-label="Bordure de page">
      <p className="settings-section-title">Bordure de page</p>
      <div className="settings-format-list">
        {options.map((option) => (
          <button
            key={option.title}
            type="button"
            role="radio"
            aria-checked={pageBorder === option.on}
            className={`settings-format-option${pageBorder === option.on ? ' active' : ''}`}
            onClick={() => onChange(option.on)}
          >
            <span className="settings-format-radio" aria-hidden="true" />
            <span className="settings-format-copy">
              <strong>{option.title}</strong>
              <span>{option.hint}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function MarginSection({
  sheetMargin,
  onChange,
}: {
  sheetMargin: SheetMargin
  onChange: (margin: SheetMargin) => void
}) {
  const options: Array<{ id: SheetMargin; title: string; hint: string }> = [
    { id: 'facing', title: 'Vis-à-vis, 3 cm et 1 cm', hint: '3 cm côté reliure, 1 cm à l’extérieur' },
    { id: 'symmetric', title: '2 cm à gauche et à droite', hint: 'Même marge des deux côtés, à l’écran et à l’impression' },
  ]
  return (
    <div className="settings-section" role="radiogroup" aria-label="Marges">
      <p className="settings-section-title">Marges</p>
      <div className="settings-format-list">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={sheetMargin === option.id}
            className={`settings-format-option${sheetMargin === option.id ? ' active' : ''}`}
            onClick={() => onChange(option.id)}
          >
            <span className="settings-format-radio" aria-hidden="true" />
            <span className="settings-format-copy">
              <strong>{option.title}</strong>
              <span>{option.hint}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function PrintCorrectionsSection({
  printCorrections,
  onChange,
}: {
  printCorrections: boolean
  onChange: (include: boolean) => void
}) {
  return (
    <div className="settings-section" role="radiogroup" aria-label="Correction à l’impression">
      <p className="settings-section-title">Correction à l’impression</p>
      <div className="settings-format-list">
        {[true, false].map((include) => (
          <button
            key={String(include)}
            type="button"
            role="radio"
            aria-checked={printCorrections === include}
            className={`settings-format-option${printCorrections === include ? ' active' : ''}`}
            onClick={() => onChange(include)}
          >
            <span className="settings-format-radio" aria-hidden="true" />
            <span className="settings-format-copy">
              <strong>{include ? 'Avec correction' : 'Sans correction'}</strong>
              <span>{include ? 'Deux PDF séparés, fiche élève et corrigé' : 'Un PDF pour la fiche élève'}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function SheetChromeSettings({
  hideChrome,
  onChange,
  heading = true,
  pqHeader,
  onPqHeaderChange,
}: {
  pqHeader?: boolean
  onPqHeaderChange?: (show: boolean) => void
  hideChrome: boolean
  onChange: (hide: boolean) => void
  heading?: boolean
}) {
  return (
    <div className="settings-section" role="group" aria-label="En-tête et pied de page">
      {heading && <p className="settings-section-title">En-tête et pied de page</p>}
      {pqHeader !== undefined && <button type="button" role="switch" aria-checked={!hideChrome && !pqHeader}
        className={`settings-format-option${!hideChrome && !pqHeader ? ' active' : ''}`}
        onClick={() => { onChange(false); onPqHeaderChange?.(false) }}>
        <span className="settings-format-radio" aria-hidden="true" />
        <span className="settings-format-copy">
          <strong>Pied de page seulement</strong>
          <span>Sans en-tête, avec les numéros de page</span>
        </span>
      </button>}
      <button
        type="button"
        role="switch"
        aria-checked={!hideChrome && pqHeader !== false}
        className={`settings-format-option${!hideChrome && pqHeader !== false ? ' active' : ''}`}
        onClick={() => {
          onChange(false)
          if (pqHeader !== undefined) onPqHeaderChange?.(true)
        }}
      >
        <span className="settings-format-radio" aria-hidden="true" />
        <span className="settings-format-copy">
          <strong>Avec en-tête et pied</strong>
          <span>En-tête institutionnel et pied de page</span>
        </span>
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={hideChrome}
        className={`settings-format-option${hideChrome ? ' active' : ''}`}
        onClick={() => onChange(true)}
      >
        <span className="settings-format-radio" aria-hidden="true" />
        <span className="settings-format-copy">
          <strong>Exercices seulement</strong>
          <span>Sans en-tête ni pied de page</span>
        </span>
      </button>
    </div>
  )
}

export type SheetSettingsProps = {
  themeColor: string
  onThemeColor: (color: string) => void
  tcfObjectBackground: string
  onTcfObjectBackgroundChange: (color: string) => void
  fontSize: number
  onFontSizeChange: (size: number) => void
  sheetFont: SheetFontId
  onSheetFontChange: (font: SheetFontId) => void
  sheetFormat: SheetFormat
  onSheetFormatChange: (format: SheetFormat) => void
  portraitOnly?: boolean
  printCorrections: boolean
  onPrintCorrectionsChange: (include: boolean) => void
  hideChrome: boolean
  onHideChromeChange: (hide: boolean) => void
  exerciseGap?: number
  onExerciseGapChange?: (gap: number) => void
  pageBorder: boolean
  onPageBorderChange: (on: boolean) => void
  sheetMargin: SheetMargin
  onSheetMarginChange: (margin: SheetMargin) => void
}

export function SheetSettings({
  themeColor,
  onThemeColor,
  tcfObjectBackground,
  onTcfObjectBackgroundChange,
  fontSize,
  onFontSizeChange,
  sheetFont,
  onSheetFontChange,
  sheetFormat,
  onSheetFormatChange,
  portraitOnly,
  printCorrections,
  onPrintCorrectionsChange,
  hideChrome,
  onHideChromeChange,
  exerciseGap,
  onExerciseGapChange,
  pageBorder,
  onPageBorderChange,
  sheetMargin,
  onSheetMarginChange,
  showChromeControls = true,
}: SheetSettingsProps & { showChromeControls?: boolean }) {
  return (
    <>
      <FontSizeSection fontSize={fontSize} onChange={onFontSizeChange} sheetFont={sheetFont} onSheetFontChange={onSheetFontChange} />
      <ColorSection themeColor={themeColor} onChange={onThemeColor} />
      <div className="settings-section" role="group" aria-label="Fond des objets TCF">
        <p className="settings-section-title">Fond des objets TCF</p>
        <div className="theme-color-choices is-compact tcf-background-choices">
          {TCF_OBJECT_BACKGROUNDS.map(({ color, label }) => (
            <button key={color} type="button" aria-pressed={color === tcfObjectBackground}
              aria-label={label} title={label}
              className={`theme-color-swatch${color === tcfObjectBackground ? ' active' : ''}`}
              style={{ background: color }} onClick={() => onTcfObjectBackgroundChange(color)} />
          ))}
        </div>
      </div>
      <FormatSection sheetFormat={sheetFormat} onChange={onSheetFormatChange} portraitOnly={portraitOnly} />
      <PageBorderSection pageBorder={pageBorder} onChange={onPageBorderChange} />
      <MarginSection sheetMargin={sheetMargin} onChange={onSheetMarginChange} />
      <PrintCorrectionsSection printCorrections={printCorrections} onChange={onPrintCorrectionsChange} />
      {showChromeControls && <SheetChromeSettings hideChrome={hideChrome} onChange={onHideChromeChange} />}
      {exerciseGap != null && onExerciseGapChange ? (
        <ExerciseGapSection value={exerciseGap} onChange={onExerciseGapChange} />
      ) : null}
    </>
  )
}

function AccountMenu({ onLogout }: { onLogout: () => void }) {
  const label = 'Compte'
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (event: MouseEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="topbar-account-wrap" ref={boxRef}>
      <button
        type="button"
        className={`topbar-icon-btn${open ? ' active' : ''}`}
        aria-label={label}
        title={label}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        <SettingsIcon />
      </button>
      {open ? (
        <div className="topbar-account-menu" role="menu" aria-label={label}>
          <p className="settings-menu-heading">{label}</p>
          <button
            type="button"
            className="settings-logout-btn"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              onLogout()
            }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <path
                fill="currentColor"
                d="M10 4v2H6v12h4v2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4zm7.6 5.4L15 7l-1.4 1.4 2.6 2.6H10v2h6.2l-2.6 2.6L15 17l2.6-2.6L20.2 12l-2.6-2.6z"
              />
            </svg>
            Se déconnecter
          </button>
        </div>
      ) : null}
    </div>
  )
}

export function WorksheetCorrectionButton({ mode, onToggle }: {
  mode: 'student' | 'answers'
  onToggle: () => void
}) {
  const isCorrige = mode === 'answers'
  const label = isCorrige ? 'Corrigé (cliquer pour fiche élève)' : 'Fiche élève (cliquer pour corrigé)'
  return (
    <button type="button" className="print-chip is-icon" aria-label={label} title={label}
      aria-pressed={isCorrige} data-mobile-label={isCorrige ? 'Voir la fiche élève' : 'Voir le corrigé'} onClick={onToggle}>
      {isCorrige ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <path
            fill="currentColor"
            d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <path
            fill="currentColor"
            d="M6 2h9l5 5v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5zM8 12h8v2H8v-2zm0 4h8v2H8v-2zm0-8h4v2H8V8z"
          />
        </svg>
      )}
    </button>
  )
}

export function TopbarTools({ onLogout, compact = false }: { onLogout: () => void; compact?: boolean }) {
  if (compact) return (
    <nav className="generator-mobile-site-links" aria-label="Navigation ClairFLE">
      <ClassPlayLink compact/>
      <CatalogNavigationLinks />
      <button type="button" onClick={onLogout}>Se déconnecter</button>
    </nav>
  )
  return (
    <div className="topbar-tools">
      <CatalogMenu />
      <AccountMenu onLogout={onLogout} />
    </div>
  )
}
