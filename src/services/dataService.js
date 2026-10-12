// The ONLY module that reads the JSON data files.
// Every other part of the app goes through these functions.
import recipes from '../data/recipes.json'
import countries from '../data/countries.json'
import substitutions from '../data/substitutions.json'

export function getAllRecipes() {
  return recipes
}

export function getRecipeById(id) {
  return recipes.find((r) => r.id === id) ?? null
}

export function getRecipesByCountry(countryId) {
  return recipes.filter((r) => r.countryId === countryId)
}

export function getCountries() {
  return countries
}

export function getCountryById(id) {
  return countries.find((c) => c.id === id) ?? null
}

export function getSubstitutions(ids = []) {
  return ids.map((id) => substitutions.find((s) => s.id === id)).filter(Boolean)
}
