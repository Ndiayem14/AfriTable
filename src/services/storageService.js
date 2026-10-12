// Saves favorites and passport progress in the browser (localStorage).
// Every call is wrapped so a blocked or corrupted store never crashes the app.
const KEYS = {
  favorites: 'afritable.favorites',
  passport: 'afritable.passport',
}

function loadList(key) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

function saveList(key, list) {
  try {
    window.localStorage.setItem(key, JSON.stringify(list))
  } catch {
    // Storage unavailable (e.g. private mode): the app still works for this session.
  }
}

export const loadFavorites = () => loadList(KEYS.favorites)
export const saveFavorites = (ids) => saveList(KEYS.favorites, ids)
export const loadPassport = () => loadList(KEYS.passport)
export const savePassport = (ids) => saveList(KEYS.passport, ids)
