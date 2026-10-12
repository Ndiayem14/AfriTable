export default function ScoreBoard({ round, total, score }) {
  return (
    <div className="scoreboard" aria-live="polite">
      <span>Question {Math.min(round, total)} of {total}</span>
      <span>Score: <strong>{score}</strong></span>
    </div>
  )
}
