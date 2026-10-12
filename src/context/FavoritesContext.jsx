import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { loadFavorites, saveFavorites } from '../services/storageService'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(loadFavorites)

  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      saveFavorites(next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ favoriteIds, toggleFavorite, isFavorite: (id) => favoriteIds.includes(id) }),
    [favoriteIds, toggleFavorite]
  )
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used inside FavoritesProvider')
  return ctx
}
