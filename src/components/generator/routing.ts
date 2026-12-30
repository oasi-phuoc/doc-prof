import { hasAccessCookie, readAccessAccount } from '@/access'
import { readAccessPassword } from '@/fiches/password'
import { readStudentToken } from '@/logistique-online/student-api'
import { onlineLogistiquePath } from '@/logistique-online/model'

export type AppRoute = 'accounts' | 'landing' | 'access' | 'generator' | 'fiches' | 'interactive' | 'images' | 'audios' | 'results' | 'logistique-online' | 'logistique-student'

export function ficheLoginHref(returnTo: 'generateur' | 'fiches'): string {
  const token = readAccessPassword()
  const account = readAccessAccount()
  const mode = token?.startsWith('cfl_') || account === 'log' ? 'logistique'
    : token?.startsWith('cfu_') || !account ? 'login' : 'legacy'
  return `/acces?reconnexion=${mode}&retour=${returnTo}`
}

export function pathFromLocation(): AppRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/interactif' || path.startsWith('/interactif/')) return 'interactive'
  if (path === '/generateur') return 'generator'
  if (path === '/comptes') return 'accounts'
  if (path === '/fiches') return 'fiches'
  if (path === '/images') return 'images'
  if (path === '/audios') return 'audios'
  if (path === '/resultats') return 'results'
  if (path === `${onlineLogistiquePath}/eleve`) return 'logistique-student'
  if (path === onlineLogistiquePath) return 'logistique-online'
  if (path === '/acces') return 'access'
  return 'landing'
}

export function navigateTo(path: string) {
  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path)
  }
}

export function resolveRoute(): AppRoute {
  const initial = pathFromLocation()
  if (readStudentToken() && initial !== 'logistique-student') {
    window.history.replaceState({}, '', `${onlineLogistiquePath}/eleve`)
    return 'logistique-student'
  }
  const publicCompetition = /^\/interactif\/rejoindre(?:\/\d{6})?\/?$/.test(window.location.pathname)
  if ((initial === 'accounts' || initial === 'generator' || initial === 'fiches' || initial === 'images' || initial === 'audios' || initial === 'results' || initial === 'logistique-online' || initial === 'interactive' && !publicCompetition) && !hasAccessCookie()) {
    if (typeof window !== 'undefined') {
      window.history.replaceState({}, '', initial === 'results' ? '/acces?reconnexion=login&retour=resultats'
        : /^\/interactif\/figaro\/?$/.test(window.location.pathname) && !window.location.search && !window.location.hash
          ? '/acces?reconnexion=login&retour=figaro'
        : initial === 'logistique-online' ? '/acces?reconnexion=login&retour=logistique-en-ligne' : '/acces')
    }
    return 'access'
  }
  const params = new URLSearchParams(window.location.search)
  if (initial === 'access' && !params.has('verification') && !params.has('reconnexion') && hasAccessCookie()) {
    if (typeof window !== 'undefined') {
      window.history.replaceState({}, '', '/generateur')
    }
    return 'generator'
  }
  return initial
}
