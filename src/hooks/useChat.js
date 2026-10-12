import { useState } from 'react'
import { sendChat, recipeForChat } from '../services/chatApi'

export function useChat(recipe, countryName) {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function ask(text) {
    const question = text.trim()
    if (!question || loading) return
    const next = [...messages, { role: 'user', content: question }]
    setMessages(next)
    setError('')
    setLoading(true)
    try {
      const reply = await sendChat(next, recipeForChat(recipe, countryName))
      setMessages([...next, { role: 'assistant', content: reply }])
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return { messages, loading, error, ask, clear: () => { setMessages([]); setError('') } }
}
