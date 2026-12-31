const PASSWORD_KEY = 'clairfle-fiche-sync'
const SESSION_KEY = 'clairfle-login-session'

// A random login marker ties temporary console grants to this sign-in,
// without duplicating the login credential in tab storage.
export function accessSessionId(create = false): string | null {
  try {
    const current = window.localStorage.getItem(SESSION_KEY)
    if (current && /^[a-f0-9]{32}$/.test(current)) return current
    if (!create || !readAccessPassword()) return null
    const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('')
    window.localStorage.setItem(SESSION_KEY, id)
    return id
  } catch { return null }
}

export function readAccessPassword(): string | null {
  try {
    const value = window.localStorage.getItem(PASSWORD_KEY)
    return value && value.trim() ? value : null
  } catch {
    return null
  }
}

export function rememberAccessPassword(password: string) {
  const value = password.trim()
  if (!value) return
  try {
    window.localStorage.removeItem(SESSION_KEY)
    window.localStorage.setItem(PASSWORD_KEY, value)
  } catch {
    /* ignore */
  }
}

export function clearAccessPassword() {
  try {
    window.localStorage.removeItem(PASSWORD_KEY)
    window.localStorage.removeItem(SESSION_KEY)
  } catch {
    /* ignore */
  }
}
