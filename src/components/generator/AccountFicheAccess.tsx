import { useState } from 'react'
import { ACCESS_DOMAIN_OPTIONS } from '@/access'
import { FichesApiError, listFicheAccess, setFicheFullAccess, type FicheAccess } from '@/fiches/api'

export function AccountFicheAccess({ onAuthError }: { onAuthError: (error: FichesApiError) => void }) {
  const [shown, setShown] = useState(false)
  const [fiches, setFiches] = useState<FicheAccess[] | null>(null)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const showError = (caught: unknown, fallback: string) => {
    if (caught instanceof FichesApiError && (caught.code === 'password' || caught.code === 'unauthorized')) {
      onAuthError(caught)
      return
    }
    setError(caught instanceof Error ? caught.message : fallback)
  }

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      setFiches(await listFicheAccess())
    } catch (caught) {
      showError(caught, 'La liste des fiches n’a pas pu être chargée.')
    } finally {
      setLoading(false)
    }
  }

  const changeAccess = async (fiche: FicheAccess) => {
    setSaving(fiche.id)
    setError('')
    setMessage('')
    try {
      const updated = await setFicheFullAccess(fiche.id, !fiche.sharedWithFull)
      setFiches((current) => current?.map((item) => item.id === updated.id ? updated : item) ?? null)
      setMessage(updated.sharedWithFull
        ? `Le compte Full peut ouvrir « ${updated.name} ».`
        : `L’accès Full à « ${updated.name} » a été retiré.`)
    } catch (caught) {
      showError(caught, 'Le partage n’a pas pu être modifié.')
    } finally {
      setSaving(null)
    }
  }

  const visible = fiches?.filter((fiche) => fiche.name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <section className="access-card account-domain-card" aria-labelledby="account-fiche-access-title">
      <h2 id="account-fiche-access-title">Accès aux fiches pour le compte Full</h2>
      <p>Choisissez les fiches personnelles que le compte Full peut ouvrir en lecture. Seuls les domaines autorisés pour Full sont accessibles.</p>
      <button
        className="button"
        type="button"
        aria-expanded={shown}
        aria-controls="account-fiche-access-list"
        onClick={() => {
          setShown(!shown)
          if (!shown && !fiches && !loading) void load()
        }}
      >
        {shown ? 'Masquer les fiches' : 'Afficher les fiches'}
      </button>
      <div id="account-fiche-access-list" hidden={!shown}>
        {loading && <p role="status">Chargement des fiches…</p>}
        {error && <p className="access-error" role="alert">
          {error}{' '}
          {!fiches && <button className="text-link" type="button" onClick={() => void load()}>Réessayer</button>}
        </p>}
        {message && <p role="status">{message}</p>}
        {fiches && fiches.length > 0 && (
          <label className="access-field">
            <span>Rechercher une fiche</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
        )}
        {visible?.length === 0 && <p>{fiches?.length ? 'Aucune fiche ne correspond à la recherche.' : 'Aucune fiche enregistrée.'}</p>}
        {visible && visible.length > 0 && (
          <ul className="fiches-list">
            {visible.map((fiche) => {
              const action = fiche.sharedWithFull ? 'Retirer l’accès Full' : 'Donner l’accès Full'
              return (
                <li key={fiche.id} className="fiches-row">
                  <div className="fiches-row-text">
                    <strong>{fiche.name}</strong>
                    <span>{fiche.domains.map((domain) => ACCESS_DOMAIN_OPTIONS.find((option) => option.id === domain)?.label ?? domain).join(' · ')}</span>
                    {!fiche.fullDomainAccess && <span>Un domaine ou un thème est réservé.</span>}
                    {!fiche.personal && fiche.fullDomainAccess && <span>Déjà accessible au compte Full.</span>}
                    {fiche.personal && fiche.sharedWithFull && fiche.fullDomainAccess && <span>Partagée en lecture.</span>}
                  </div>
                  {fiche.personal && (fiche.fullDomainAccess || fiche.sharedWithFull) && (
                    <button
                      className="button small"
                      type="button"
                      aria-label={`${action} pour « ${fiche.name} »`}
                      disabled={saving !== null}
                      onClick={() => void changeAccess(fiche)}
                    >
                      {saving === fiche.id ? 'Enregistrement…' : action}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
