import { describe, expect, it } from 'vitest'
import { buildQuestion, filterRecipes, formatAmount, scaleIngredients } from './logic'
import recipes from '../data/recipes.json'
import countries from '../data/countries.json'
import substitutions from '../data/substitutions.json'

describe('data integrity', () => {
  it('every recipe points to a real country and real substitutions', () => {
    const countryIds = new Set(countries.map((c) => c.id))
    const subIds = new Set(substitutions.map((s) => s.id))
    for (const r of recipes) {
      expect(countryIds.has(r.countryId), `${r.id} country`).toBe(true)
      for (const id of r.substitutionIds) expect(subIds.has(id), `${r.id} -> ${id}`).toBe(true)
    }
  })
  it('recipe IDs are unique', () => {
    expect(new Set(recipes.map((r) => r.id)).size).toBe(recipes.length)
  })
})

describe('serving scale', () => {
  const ing = [{ name: 'rice', amount: 2, unit: 'cups' }]
  it('doubles amounts when servings double', () => {
    expect(scaleIngredients(ing, 4, 8)[0].amount).toBe(4)
  })
  it('does not change the original list', () => {
    scaleIngredients(ing, 4, 8)
    expect(ing[0].amount).toBe(2)
  })
  it('formats fractions nicely', () => {
    expect(formatAmount(0.5)).toBe('½')
    expect(formatAmount(1.5)).toBe('1 ½')
    expect(formatAmount(3)).toBe('3')
  })
})

describe('search and filter', () => {
  it('finds by name, case-insensitive', () => {
    expect(filterRecipes(recipes, { query: 'JOLLOF' }).map((r) => r.id)).toEqual(['ng-jollof-rice'])
  })
  it('filters by country', () => {
    const r = filterRecipes(recipes, { countryId: 'ET' })
    expect(r.length).toBeGreaterThan(0)
    expect(r.every((x) => x.countryId === 'ET')).toBe(true)
  })
  it('filters by ingredient', () => {
    const r = filterRecipes(recipes, { ingredient: 'lentils' })
    expect(r.map((x) => x.id)).toContain('ma-harira')
  })
  it('returns empty when nothing matches', () => {
    expect(filterRecipes(recipes, { query: 'zzzz' })).toEqual([])
  })
})

describe('quiz', () => {
  it('builds a question with the right answer among 4 choices', () => {
    const q = buildQuestion(recipes, countries)
    expect(q.choices).toHaveLength(4)
    expect(q.choices.some((c) => c.id === q.correctId)).toBe(true)
    expect(new Set(q.choices.map((c) => c.id)).size).toBe(4)
  })
  it('returns null when there is not enough data', () => {
    expect(buildQuestion([], countries)).toBeNull()
    expect(buildQuestion(recipes, [countries[0]])).toBeNull()
  })
})
