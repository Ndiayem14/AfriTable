import ChatBox from '../components/ChatBox'

export default function Assistant() {
  return (
    <div className="container main">
      <h1>Ask AI</h1>
      <p className="muted">A cooking helper powered by Claude. Ask anything about African dishes.</p>
      <ChatBox
        tall
        suggestions={[
          'What is a good beginner African dish?',
          'What can I use instead of palm oil?',
          'How is jollof rice different in Ghana and Nigeria?',
          'Suggest a vegetarian meal from Ethiopia',
        ]}
      />
    </div>
  )
}
