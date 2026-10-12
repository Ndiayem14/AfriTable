import { useMemo, useState } from 'react'
import { scaleIngredients } from '../lib/logic'

export function useServingScale(recipe) {
  const [servings, setServingsRaw] = useState(recipe.servings)

  // Ignore invalid values: keep the size between 1 and 50.
  const setServings = (n) => {
    const v = Math.round(Number(n))
    if (Number.isFinite(v) && v >= 1 && v <= 50) setServingsRaw(v)
  }

  const scaledIngredients = useMemo(
    () => scaleIngredients(recipe.ingredients, recipe.servings, servings),
    [recipe, servings]
  )

  return { servings, setServings, scaledIngredients }
}
