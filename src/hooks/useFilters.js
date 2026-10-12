import { useMemo, useState } from 'react'
import { filterRecipes } from '../lib/logic'

export function useFilters(recipes) {
  const [query, setQuery] = useState('')
  const [countryId, setCountryId] = useState('')
  const [ingredient, setIngredient] = useState('')

  const results = useMemo(
    () => filterRecipes(recipes, { query, countryId, ingredient }),
    [recipes, query, countryId, ingredient]
  )

  const clearFilters = () => {
    setQuery('')
    setCountryId('')
    setIngredient('')
  }

  return { query, setQuery, countryId, setCountryId, ingredient, setIngredient, results, clearFilters }
}
