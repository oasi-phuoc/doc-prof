import { openInteractive } from '@/interactive/navigation'
import { openCurrent, sessionKey } from '@/interactive/figaro/current'
import { subject } from '@/interactive/figaro/policy'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ACCESS_DOMAIN_OPTIONS } from '@/access'
import { Header } from '@/components/generator/Header'
import { SelectBox } from '@/components/generator/SelectBox'
import { DEFAULT_INSTITUTIONAL } from '@/components/math/PrintDocumentChrome'
import { BookStudio, type BookRequest } from '@/livres/BookStudio'
import {
  deleteFiche,
  fichesApiConfigured,
  isFicheSessionError,
  listLibraryFiches,
  type LibraryFiche,
} from '@/fiches/api'
import { ficheLoginHref } from './routing'
import { stageFicheNavigation, UNAVAILABLE_GRAMMAR_NOTICE, type SavedFiche } from '@/fiches/recipe'
import { canReuseLogistiqueEvaluation, reuseLogistiqueEvaluation } from '@/logistique/model'
import { randomSeed } from '@/math/rng'
import type { Domain } from '@/math/types'
import { LoadingScreen } from '@/components/LoadingScreen'
import { isTpfFamilyDomain } from '@/tcf/catalog'

type Library = 'fiches' | 'tcf' | 'tpm' | 'alpha' | 'soutien'

type LibraryView = {
  scope: string
  entry: string
  library: Library
  query: string
  domainFilter: Domain | 'tous'
  sort: 'domaine' | 'nom' | 'date'
  position: number
}

// Only an opaque history marker survives outside this component. Neither
// the search text nor the source fiche belongs in the URL or game history.
let lastView: LibraryView | undefined
const pilot = import.meta.env.VITE_FIGARO_PILOT === 'true'

const TPM_DOMAINS = new Set<Domain>(['tpm', 'tcm-csc', 'tcm-cfr'])

function ficheLibrary(fiche: LibraryFiche): Library {
  if (!fiche.recipe) return 'fiches'
  if (fiche.recipe.bookKind === 'alpha' || fiche.recipe.bookKind === 'soutien') return fiche.recipe.bookKind
  const domains = fiche.domains
  if (domains.length > 0 && domains.every(isTpfFamilyDomain)) return 'tcf'
  if (domains.length > 0 && domains.every((domain) => TPM_DOMAINS.has(domain))) return 'tpm'
  return 'fiches'
}

function domainLabel(domain: string): string {
  return ACCESS_DOMAIN_OPTIONS.find((option) => option.id === domain)?.label ?? domain
}

function formatUpdated(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('fr-CH', { day: 'numeric', month: 'long', year: 'numeric' })
}

function emptyCopy(library: Library, fiches: LibraryFiche[], query: string): string {
  const hasAny = fiches.some((fiche) => ficheLibrary(fiche) === library)
  const searching = query.trim().length > 0 || hasAny
  if (library === 'alpha' || library === 'soutien') {
    return searching ? 'Aucun livre ne correspond à la recherche.' : 'Aucun livre enregistré pour le moment.'
  }
  if (library === 'tcf') {
    return searching
      ? 'Aucune fiche TPF / TCF ne correspond à la recherche.'
      : 'Aucune fiche TPF / TCF enregistrée pour le moment.'
  }
  if (library === 'tpm') {
    return searching ? 'Aucune fiche TCM ne correspond à la recherche.' : 'Aucune fiche TCM enregistrée pour le moment.'
  }
  return searching ? 'Aucune fiche ne correspond à la recherche.' : 'Aucune fiche enregistrée pour le moment.'
}

export function SavedFichesPage({
  onOpenGenerator,
  onLogout,
}: {
  onOpenGenerator: () => void
  onLogout: () => void
}) {
  const [configured] = useState(fichesApiConfigured)
  const [fiches, setFiches] = useState<LibraryFiche[]>([])
  const [view] = useState(() => pilot && lastView && history.state?.figaroLibrary === lastView.entry &&
    sessionKey() === lastView.scope ? lastView : undefined)
  const [query, setQuery] = useState(view?.query ?? '')
  const [selectedDomain, setDomainFilter] = useState<LibraryView['domainFilter']>(view?.domainFilter ?? 'tous')
  const [sort, setSort] = useState<LibraryView['sort']>(view?.sort ?? 'domaine')
  const [library, setLibrary] = useState<Library>(view?.library ?? 'fiches')
  const [opening, setOpening] = useState<string>()
  const mounted = useRef(false)
  const restored = useRef(false)
  const [bookRequest, setBookRequest] = useState<BookRequest | null>(null)
  const [loading, setLoading] = useState(configured)
  const [listRevision, setListRevision] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [pendingDelete, setPendingDelete] = useState<string | null>(null)
  const [modelError, setModelError] = useState<{ id: string; message: string } | null>(null)
  const [loginHref, setLoginHref] = useState<string | null>(null)

  useEffect(() => {
    mounted.current = true
    lastView = undefined
    return () => { mounted.current = false }
  }, [])

  useEffect(() => {
    if (!loading && view && !restored.current) {
      restored.current = true
      window.scrollTo({ top: view.position, behavior: 'instant' })
    }
  }, [view, loading])

  useEffect(() => {
    if (!configured) return
    const reconnect = ficheLoginHref('fiches')
    const controller = new AbortController()
    const { signal } = controller
    // La liste attend aussi les modules nécessaires à la lecture des anciennes fiches.
    // En cas de blocage, ignorer leur résultat tardif, y compris après une nouvelle tentative.
    const timer = window.setTimeout(() => {
      controller.abort()
      setLoading(false)
      setError('Le chargement des fiches prend trop de temps. Vérifiez votre connexion.')
    }, 30000)
    void listLibraryFiches(signal)
      .then(rows => {
        if (!signal.aborted) setFiches(rows)
      })
      .catch(caught => {
        if (signal.aborted) return
        if (isFicheSessionError(caught)) {
          setFiches([])
          setLoginHref(reconnect)
        }
        setError(caught instanceof Error ? caught.message : 'La liste n’a pas pu être chargée.')
      })
      .finally(() => {
        window.clearTimeout(timer)
        if (!signal.aborted) setLoading(false)
      })
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [configured, listRevision])

  const domainOptions = useMemo(() => {
    const present = new Set<Domain>()
    for (const fiche of fiches) {
      if (ficheLibrary(fiche) !== library) continue
      for (const domain of fiche.domains) present.add(domain)
    }
    return ACCESS_DOMAIN_OPTIONS.filter((option) => present.has(option.id))
  }, [fiches, library])

  const domainFilter = domainOptions.some(option => option.id === selectedDomain) ? selectedDomain : 'tous'

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const rows = fiches.filter((fiche) => {
      const inLibrary = ficheLibrary(fiche) === library
      if (!inLibrary) return false
      const nameOk = !needle || `${fiche.name} ${fiche.recipe?.savedBy ?? ''}`.toLowerCase().includes(needle)
      const domainOk =
        library === 'alpha' || library === 'soutien' || domainFilter === 'tous' || fiche.domains.includes(domainFilter)
      return nameOk && domainOk
    })
    rows.sort((a, b) => {
      if (sort === 'date') return b.updatedAt.localeCompare(a.updatedAt)
      if (sort === 'nom') return a.name.localeCompare(b.name, 'fr')
      const byDomain = domainLabel(a.domains[0] ?? '').localeCompare(domainLabel(b.domains[0] ?? ''), 'fr')
      if (byDomain !== 0) return byDomain
      return a.name.localeCompare(b.name, 'fr')
    })
    return rows
  }, [domainFilter, fiches, library, query, sort])

  const chooseLibrary = (next: Library) => {
    setLibrary(next)
    setDomainFilter('tous')
  }

  const play = async (fiche: SavedFiche) => {
    if (!pilot || !(fiche.domains.some(subject) || fiche.recipe.pages.some(page => subject(page.domain)))) {
      return openInteractive(fiche.recipe, fiche.name, fiche.id)
    }
    if (opening) return
    setOpening(fiche.id)
    setModelError(null)
    const scope = sessionKey()
    try {
      const { prepareSaved } = await import('@/interactive/figaro/transfer')
      if (!mounted.current) return
      const copy = await prepareSaved(fiche, scope)
      if (!mounted.current || scope !== sessionKey()) return
      const entry = crypto.getRandomValues(new Uint32Array(2)).join('-')
      lastView = { scope, entry, library, query, sort, domainFilter, position: window.scrollY }
      history.replaceState({ ...history.state, figaroLibrary: entry }, '')
      openCurrent(copy)
    } catch {
      lastView = undefined
      if (mounted.current) setModelError({ id: fiche.id, message: 'Impossible d’ouvrir cette copie. Actualisez la liste et vérifiez vos droits.' })
    } finally {
      if (mounted.current) setOpening(undefined)
    }
  }

  const openFiche = (fiche: SavedFiche) => {
    stageFicheNavigation({
      id: fiche.readOnly ? null : fiche.id,
      name: fiche.name,
      recipe: fiche.recipe,
      ...(fiche.readOnly && { notice: 'Cette fiche est partagée en lecture. Vous pouvez enregistrer une copie.' }),
    })
    onOpenGenerator()
  }

  const reuseEvaluation = (fiche: SavedFiche) => {
    const draw = reuseLogistiqueEvaluation(fiche.recipe, randomSeed())
    if ('error' in draw) {
      setModelError({ id: fiche.id, message: draw.error })
      return
    }
    const name = `${fiche.name.slice(0, 62).trimEnd()} — nouveau tirage`
    stageFicheNavigation({ id: null, name, recipe: draw.recipe, notice: draw.notice })
    onOpenGenerator()
  }

  const confirmDelete = async (fiche: LibraryFiche) => {
    const reconnect = ficheLoginHref('fiches')
    setError(null)
    try {
      await deleteFiche(fiche.id)
      setFiches((current) => current.filter((item) => item.id !== fiche.id))
      setPendingDelete(null)
    } catch (caught) {
      if (isFicheSessionError(caught)) {
        setFiches([])
        setLoginHref(reconnect)
      }
      setError(caught instanceof Error ? caught.message : 'La suppression n’a pas abouti.')
    }
  }

  return (
    <div className="fiches-page">
      <Header
        generator
        showCreate
        onCreate={onOpenGenerator}
        onLogout={onLogout}
      />
      <main className="fiches-main">
        {!configured ? (
          <section className="access-card fiches-card">
            <p className="eyebrow">Fiches enregistrées</p>
            <h1>Synchronisation à brancher</h1>
            <p className="access-lead">
              L’adresse de l’API n’est pas encore indiquée sur ce site. Les fiches pourront être
              enregistrées et retrouvées dès qu’elle le sera.
            </p>
          </section>
        ) : loginHref ? (
          <section className="access-card fiches-card">
            <h1>Fiches enregistrées</h1>
            <p className="access-error" role="alert">{error}</p>
            <a className="text-link" href={loginHref}>Se reconnecter</a>
          </section>
        ) : (
          <section className="fiches-panel">
            <header className="fiches-intro">
              <p className="eyebrow">Bibliothèque</p>
              <h1>Fiches enregistrées</h1>
              <p className="access-lead">
                {library === 'alpha' || library === 'soutien'
                  ? 'Retrouvez un livre déjà généré et enregistrez à nouveau son dossier.'
                  : 'Ouvrez une fiche pour retrouver la même configuration, puis imprimez-la.'}
              </p>
            </header>
            <div className="mode-toggle is-tabs fiches-libraries" role="tablist" aria-label="Bibliothèque">
              <button type="button" className={library === 'fiches' ? 'active' : ''} onClick={() => chooseLibrary('fiches')}>
                Fiches
              </button>
              <button type="button" className={library === 'tcf' ? 'active' : ''} onClick={() => chooseLibrary('tcf')}>
                TPF
              </button>
              <button type="button" className={library === 'tpm' ? 'active' : ''} onClick={() => chooseLibrary('tpm')}>
                TCM
              </button>
              <button type="button" className={library === 'alpha' ? 'active' : ''} onClick={() => chooseLibrary('alpha')}>
                Alpha
              </button>
              <button type="button" className={library === 'soutien' ? 'active' : ''} onClick={() => chooseLibrary('soutien')}>
                Soutien
              </button>
            </div>
            <div className="fiches-toolbar">
              <label className="access-field fiches-search">
                <span>Rechercher une fiche</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Nom de la fiche ou de la personne"
                />
              </label>
              <SelectBox
                label="Domaine"
                value={domainFilter}
                onChange={(value) => setDomainFilter(value as Domain | 'tous')}
              >
                <option value="tous">Tous les domaines</option>
                {domainOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </SelectBox>
              <SelectBox
                label="Trier"
                value={sort}
                onChange={(value) => setSort(value as 'domaine' | 'nom' | 'date')}
              >
                <option value="domaine">Domaine</option>
                <option value="nom">Nom</option>
                <option value="date">Date</option>
              </SelectBox>
            </div>
            {error ? (
              <p className="access-error" role="alert">
                {error}{' '}
                <button className="text-link" type="button" onClick={() => {
                  setLoading(true)
                  setError(null)
                  setListRevision(current => current + 1)
                }}>
                  Réessayer
                </button>
              </p>
            ) : null}
            {loading ? <LoadingScreen variant="panel" title="Chargement des fiches" description="Votre bibliothèque arrive…" /> : null}
            {!loading && !error && visible.length === 0 ? (
              <p className="fiches-empty">
                {emptyCopy(library, fiches, query)}
              </p>
            ) : null}
            <ul className="fiches-list">
              {visible.map((fiche) => (
                <li key={fiche.id} className="fiches-row">
                  <div className="fiches-row-text">
                    <strong>{fiche.name}</strong>
                    {fiche.readOnly && <span>Partagée en lecture</span>}
                    {!fiche.recipe && <span className="access-error">{UNAVAILABLE_GRAMMAR_NOTICE}</span>}
                    {(fiche.recipe?.pages[0]?.customMathAssessment || fiche.recipe?.pages[0]?.customFrenchAssessment) && <span>Évaluation personnalisée</span>}
                    {fiche.recipe?.savedBy && <span>Enregistré par {fiche.recipe.savedBy}</span>}
                    <span>
                      {fiche.domains.map(domainLabel).join(' · ')}
                      {formatUpdated(fiche.updatedAt) ? ` — ${formatUpdated(fiche.updatedAt)}` : ''}
                    </span>
                    {modelError?.id === fiche.id && <span className="access-error" role="status">{modelError.message}</span>}
                  </div>
                  <div className="fiches-row-actions">
                    {pendingDelete === fiche.id ? (
                      <>
                        <button className="button small" type="button" onClick={() => void confirmDelete(fiche)}>
                          Supprimer
                        </button>
                        <button className="topbar-text-btn" type="button" onClick={() => setPendingDelete(null)}>
                          Annuler
                        </button>
                      </>
                    ) : (
                      <>
                        {!fiche.recipe ? null : library === 'alpha' || library === 'soutien' ? (
                          <button
                            className="button small"
                            type="button"
                            onClick={() =>
                              setBookRequest({
                                kind: library,
                                seed: fiche.recipe.seed,
                                institutional: { ...DEFAULT_INSTITUTIONAL, ...fiche.recipe.institutional },
                                evalMode: fiche.recipe.evalMode,
                                pointsPerQuestion: fiche.recipe.pointsPerQuestion,
                                saveCopy: false,
                              })
                            }
                          >
                            Enregistrer le dossier
                          </button>
                        ) : (
                          <button className="button small" type="button" onClick={() => openFiche(fiche)}>
                            Ouvrir
                          </button>
                        )}
                        {fiche.recipe && library === 'fiches' && canReuseLogistiqueEvaluation(fiche.recipe) && (
                          <button type="button" className="button small" onClick={() => reuseEvaluation(fiche)}>
                            Nouveau tirage
                          </button>
                        )}
                        {fiche.recipe && <button className="button small" type="button" disabled={!!opening} onClick={() => void play(fiche)}>
                          {opening === fiche.id ? 'Vérification de la fiche…' : 'Jouer cette fiche'}
                        </button>}
                        {!fiche.readOnly && (
                          <button className="topbar-text-btn" type="button" onClick={() => setPendingDelete(fiche.id)}>
                            Supprimer
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <BookStudio request={bookRequest} onClose={() => setBookRequest(null)} />
    </div>
  )
}
