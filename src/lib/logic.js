// Pure helper functions (no React) so they are easy to test.

// ---- Serving size scaling ----
export function formatAmount(n) {
  if (n === 0) return '0'
  const fractions = [
    [0.125, '⅛'], [0.25, '¼'], [0.333, '⅓'], [0.5, '½'],
    [0.667, '⅔'], [0.75, '¾'],
  ]
  const whole = Math.floor(n + 1e-9)
  const rest = n - whole
  if (rest < 0.04) return String(whole)
  const hit = fractions.find(([v]) => Math.abs(v - rest) < 0.04)
  if (hit) return whole ? `${whole} ${hit[1]}` : hit[1]
  return String(Math.round(n * 100) / 100)
}

export function scaleIngredients(ingredients, baseServings, servings) {
  const factor = servings / baseServings
  return ingredients.map((i) => ({
    ...i,
    amount: Math.round(i.amount * factor * 100) / 100,
  }))
}

// ---- Search and filter ----
export function filterRecipes(recipes, { query = '', countryId = '', ingredient = '' }) {
  const q = query.trim().toLowerCase()
  const ing = ingredient.trim().toLowerCase()
  return recipes.filter((r) => {
    if (countryId && r.countryId !== countryId) return false
    if (q && !r.name.toLowerCase().includes(q)) return false
    if (ing && !r.ingredients.some((i) => i.name.toLowerCase().includes(ing))) return false
    return true
  })
}

// ---- Quiz ----
function shuffle(list, rand = Math.random) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function buildQuestion(recipes, countries, rand = Math.random) {
  if (!recipes.length || countries.length < 2) return null
  const recipe = recipes[Math.floor(rand() * recipes.length)]
  const correct = countries.find((c) => c.id === recipe.countryId)
  if (!correct) return null
  const others = shuffle(countries.filter((c) => c.id !== correct.id), rand).slice(0, 3)
  const choices = shuffle([correct, ...others], rand)
  return { recipe, correctId: correct.id, choices }
}
