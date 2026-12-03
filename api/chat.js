// Vercel serverless function: POST /api/chat
// The Anthropic API key lives ONLY here (an environment variable on the server).
// It is never sent to the browser.

const API_URL = 'https://api.anthropic.com/v1/messages'
const MAX_MESSAGES = 12
const MAX_CHARS = 1500

const SYSTEM_PROMPT = `You are the AfriTable cooking assistant, a friendly guide to African home cooking.
Help with: recipes, ingredient substitutions, cooking steps and techniques, serving sizes, and the culture and history of African dishes.
Rules:
- Keep answers short (under 150 words) and practical. Use plain language.
- Write plain text only. Do not use Markdown symbols like ** or #. For lists, use simple dashes or numbers.
- If a recipe is provided in the context, answer about that recipe first.
- If a question is not about food or cooking, politely steer back to cooking.
- Never invent health or allergy guarantees; suggest checking labels for allergies.`

function clean(messages) {
  if (!Array.isArray(messages)) return []
  return messages
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
}

function recipeContext(recipe) {
  if (!recipe || typeof recipe.name !== 'string') return ''
  const ings = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.slice(0, 30).map((i) => `${i.amount ?? ''} ${i.unit ?? ''} ${i.name ?? ''}`.trim()).join('; ')
    : ''
  const steps = Array.isArray(recipe.steps) ? recipe.steps.slice(0, 20).join(' ') : ''
  return `\n\nThe user is viewing this recipe:\nName: ${recipe.name.slice(0, 100)}\nCountry: ${String(recipe.country || '').slice(0, 60)}\nIngredients: ${ings.slice(0, 1500)}\nSteps: ${steps.slice(0, 2000)}`
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') return JSON.parse(req.body)
  const chunks = []
  for await (const c of req) chunks.push(c)
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
}

function send(res, status, obj) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(obj))
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' })

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) return send(res, 503, { error: 'The assistant is not set up yet (missing API key on the server).' })

  let body
  try {
    body = await readBody(req)
  } catch {
    return send(res, 400, { error: 'Invalid request.' })
  }

  const messages = clean(body.messages)
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return send(res, 400, { error: 'Please send a question.' })
  }

  try {
    const r = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-5',
        max_tokens: 500,
        system: SYSTEM_PROMPT + recipeContext(body.recipe),
        messages,
      }),
    })
    if (!r.ok) return send(res, 502, { error: 'The assistant is unavailable right now. Please try again.' })
    const data = await r.json()
    const reply = (data.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim()
    if (!reply) return send(res, 502, { error: 'The assistant sent an empty answer.' })
    return send(res, 200, { reply })
  } catch {
    return send(res, 502, { error: 'Could not reach the assistant. Please try again.' })
  }
}
