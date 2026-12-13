const PREFIX = 'winter_wonderland_'

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(`${PREFIX}${key}`)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(`${PREFIX}${key}`)
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}
