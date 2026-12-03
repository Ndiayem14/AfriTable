import { useEffect, useRef, useState } from 'react'
import { FaPaperPlane, FaRobot } from 'react-icons/fa'
import { useChat } from '../hooks/useChat'

// Removes Markdown symbols (**bold**, # headings) so AI answers read as clean text.
function cleanReply(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
}

export default function ChatBox({ recipe, countryName, suggestions, title = 'Ask the AfriTable assistant' }) {
  const { messages, loading, error, ask } = useChat(recipe, countryName)
  const [text, setText] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' })
  }, [messages, loading])

  function submit(e) {
    e.preventDefault()
    ask(text)
    setText('')
  }

  return (
    <section className="chat" aria-label={title}>
      <h2 className="chat-title"><FaRobot aria-hidden="true" /> {title}</h2>
      <div className="chat-log" role="log" aria-live="polite">
        {messages.length === 0 && (
          <div className="chat-hint">
            <p className="muted">Ask about ingredients, swaps, steps or the story of a dish.</p>
            <div className="chips">
              {suggestions.map((s) => (
                <button key={s} type="button" className="chip" onClick={() => ask(s)} disabled={loading}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'bubble me' : 'bubble ai'}>
            {m.role === 'user' ? m.content : cleanReply(m.content)}
          </div>
        ))}
        {loading && <div className="bubble ai typing">Thinking…</div>}
        {error && <div className="bubble err" role="alert">{error}</div>}
        <div ref={endRef} />
      </div>
      <form className="chat-form" onSubmit={submit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your question…"
          aria-label="Your question"
          maxLength={500}
        />
        <button type="submit" className="btn primary" disabled={loading || !text.trim()}>
          <FaPaperPlane aria-hidden="true" /> Send
        </button>
      </form>
      <p className="chat-note">AI answers can contain mistakes. Check allergy information on labels.</p>
    </section>
  )
}
