import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa'
import { useQuiz, ROUND_LENGTH } from '../hooks/useQuiz'
import QuestionCard from '../components/QuestionCard'
import ScoreBoard from '../components/ScoreBoard'
import EmptyState from '../components/EmptyState'
import Flag from '../components/Flag'

export default function Quiz() {
  const quiz = useQuiz()

  if (!quiz.question) {
    return (
      <div className="container main">
        <h1>Guess the Country</h1>
        <EmptyState title="Quiz unavailable" message="There isn’t enough recipe data to build a question yet." />
      </div>
    )
  }

  if (quiz.finished) {
    const pct = Math.round((quiz.score / ROUND_LENGTH) * 100)
    return (
      <div className="container main">
        <div className="page-head"><h1>Guess the Country</h1></div>
        <div className="result panel">
          <h2>Round complete!</h2>
          <p className="big">{quiz.score} / {ROUND_LENGTH}</p>
          <p className="muted">{pct >= 80 ? 'You really know your African cuisine!' : pct >= 50 ? 'Nice work. Keep exploring the recipes.' : 'Browse a few more recipes and try again.'}</p>
          <button type="button" className="btn" onClick={quiz.restart}>Play again</button>
        </div>
      </div>
    )
  }

  const correctCountry = quiz.question.choices.find((c) => c.id === quiz.question.correctId)

  return (
    <div className="container main quiz-page">
      <div className="page-head">
        <h1>Guess the Country</h1>
        <p className="muted">Look at the dish and pick the country it comes from.</p>
      </div>
      <ScoreBoard round={quiz.round} total={ROUND_LENGTH} score={quiz.score} />
      <QuestionCard question={quiz.question} selectedId={quiz.selectedId} onAnswer={quiz.answer} />
      {quiz.answered && (
        <div className={quiz.correct ? 'feedback good' : 'feedback bad'} role="status">
          <p className="feedback-title">
            {quiz.correct ? <><FaCheckCircle aria-hidden="true" /> Correct!</> : <><FaTimesCircle aria-hidden="true" /> Not quite. It’s from {correctCountry.name}.</>}
          </p>
          {quiz.fact && <p className="small"><Flag code={correctCountry.id} size={20} label={correctCountry.name} /> {quiz.fact}</p>}
          <button type="button" className="btn" onClick={quiz.nextQuestion}>
            {quiz.round >= ROUND_LENGTH ? 'See results' : 'Next question →'}
          </button>
        </div>
      )}
    </div>
  )
}
