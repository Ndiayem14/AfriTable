// Talks to our own serverless function (/api/chat), never to Anthropic directly.
// Throws an Error with a friendly message when something goes wrong.
export async function sendChat(messages, recipe) {
  let res
  try {
    res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, recipe }),
    })
  } catch {
    throw new Error('Could not reach the assistant. Check your connection.')
  }
  let data = null
  try {
    data = await res.json()
  } catch {
    /* not JSON (e.g. the function is not deployed) */
  }
  if (!res.ok || !data?.reply) {
    throw new Error(data?.error || 'The assistant is not available here yet.')
  }
  return data.reply
}

// Shrinks a recipe to just what the assistant needs.
export function recipeForChat(recipe, countryName) {
  if (!recipe) return null
  return {
    name: recipe.name,
    country: countryName,
    ingredients: recipe.ingredients,
    steps: recipe.steps,
  }
}
