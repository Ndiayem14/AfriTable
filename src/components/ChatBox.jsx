import { useEffect, useRef, useState } from 'react'
import { FaPaperPlane, FaRedo, FaLeaf, FaExchangeAlt, FaGlobeAfrica, FaUtensils, FaRegLightbulb, FaClock } from 'react-icons/fa'
import { useChat } from '../hooks/useChat'
import Logo from './Logo'

// Icons shown on the suggestion cards (picked in order).
const SUGGESTION_ICONS = [FaUtensils, FaExchangeAlt, FaGlobeAfrica, FaLeaf, FaRegLightbulb, FaClock]

// Removes Markdown symbols (**bold**, # headings) so AI answers read as clean text.
function cleanReply(text) {
  return text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#{1,6}\s+/gm, '')
}

// Turns an AI answer into tidy paragraphs and lists.
// Lines starting with "- " become bullet points, lines starting with "1. " become numbered steps.
function FormattedReply({ text }) {
  const blocks = []
  for (const raw of cleanReply(text).split('\n')) {
    const line = raw.trim()
    if (!line) continue
    const bullet = line.match(/^[-•*]\s+(.*)/)
    const numbered = line.match(/^\d+[.)]\s+(.*)/)
    const type = bullet ? 'ul' : numbered ? 'ol' : 'p'
    const content = bullet?.[1] ?? numbered?.[1] ?? line
    const last = blocks[blocks.length - 1]
    if (type !== 'p' && last?.type === type) last.items.push(content)
    else blocks.push({ type, items: [content] })
  }
  return blocks.map((b, i) => {
    if (b.type === 'p') return <p key={i}>{b.items[0]}</p>
    const List = b.type
    return <List key={i}>{b.items.map((item, j) => <li key={j}>{item}</li>)}</List>
  })
}

// Small round avatar with the AfriTable logo, shown next to the assistant's messages.
function AssistantAvatar() {
  return (
    <span className="ai-avatar" aria-hidden="true">
      <Logo size={30} />
    </span>
  )
}

export default function ChatBox({ recipe, countryName, suggestions, title = 'AfriTable Assistant', tall = false }) {
  const { messages, loading, error, ask, clear } = useChat(recipe, countryName)
  const [text, setText] = useState('')
  const logRef = useRef(null)

  // Keep the newest message in view (scrolls only inside the chat, not the whole page).
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' })
  }, [messages, loading, error])

  function submit(e) {
    e.preventDefault()
    ask(text)
    setText('')
  }

  const isEmpty = messages.length === 0 && !loading && !error

  return (
    <section className={tall ? 'ai-chat tall' : 'ai-chat'} aria-label={title}>
      {/* Header bar */}
      <header className="ai-head">
        <AssistantAvatar />
        <div className="ai-head-text">
          <h2>{title}</h2>
          <p><span className="ai-dot" /> Online<span className="ai-powered"> · powered by Claude</span></p>
        </div>
        {messages.length > 0 && (
          <button type="button" className="ai-clear" onClick={clear} disabled={loading}>
            <FaRedo aria-hidden="true" /> New chat
          </button>
        )}
      </header>

      {/* Messages */}
      <div className="ai-log" ref={logRef} role="log" aria-live="polite">
        {isEmpty && (
          <div className="ai-welcome">
            <h3>Hi! What would you like to cook today?</h3>
            <p>Ask about ingredients, swaps, cooking steps, or the story behind a dish.</p>
            <div className="ai-suggestions">
              {suggestions.map((s, i) => {
                const Icon = SUGGESTION_ICONS[i % SUGGESTION_ICONS.length]
                return (
                  <button key={s} type="button" className="ai-suggestion" onClick={() => ask(s)}>
                    <Icon aria-hidden="true" />
                    <span>{s}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="ai-row me">
              <div className="ai-bubble me">{m.content}</div>
            </div>
          ) : (
            <div key={i} className="ai-row">
              <AssistantAvatar />
              <div className="ai-bubble bot"><FormattedReply text={m.content} /></div>
            </div>
          ),
        )}

        {loading && (
          <div className="ai-row">
            <AssistantAvatar />
            <div className="ai-bubble bot ai-typing" aria-label="The assistant is typing">
              <span /><span /><span />
            </div>
          </div>
        )}

        {error && <div className="ai-error" role="alert">{error}</div>}
      </div>

      {/* Input bar */}
      <form className="ai-form" onSubmit={submit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask about any African dish…"
          aria-label="Your question"
          maxLength={500}
        />
        <button type="submit" className="ai-send" disabled={loading || !text.trim()} aria-label="Send">
          <FaPaperPlane aria-hidden="true" />
        </button>
      </form>
      <p className="ai-note">AI answers can contain mistakes. Always check allergy information on labels.</p>
    </section>
  )
}
