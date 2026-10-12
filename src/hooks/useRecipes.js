import { useMemo } from 'react'
import { getAllRecipes, getCountries } from '../services/dataService'

export function useRecipes() {
  return useMemo(() => ({ recipes: getAllRecipes(), countries: getCountries() }), [])
}
