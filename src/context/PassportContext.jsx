import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { loadPassport, savePassport } from '../services/storageService'
import { getRecipeById } from '../services/dataService'

const PassportContext = createContext(null)

export function PassportProvider({ children }) {
  const [visitedCountryIds, setVisited] = useState(loadPassport)

  // Marks the recipe's country as visited (does nothing if already visited).
  const markCooked = useCallback((recipeId) => {
    const recipe = getRecipeById(recipeId)
    if (!recipe) return
    setVisited((prev) => {
      if (prev.includes(recipe.countryId)) return prev
      const next = [...prev, recipe.countryId]
      savePassport(next)
      return next
    })
  }, [])

  const resetPassport = useCallback(() => {
    setVisited([])
    savePassport([])
  }, [])

  const value = useMemo(
    () => ({ visitedCountryIds, markCooked, resetPassport, hasVisited: (id) => visitedCountryIds.includes(id) }),
    [visitedCountryIds, markCooked, resetPassport]
  )
  return <PassportContext.Provider value={value}>{children}</PassportContext.Provider>
}

export function usePassport() {
  const ctx = useContext(PassportContext)
  if (!ctx) throw new Error('usePassport must be used inside PassportProvider')
  return ctx
}
