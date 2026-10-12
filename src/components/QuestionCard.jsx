import RecipeImage from './RecipeImage'
import Flag from './Flag'

export default function QuestionCard({ question, selectedId, onAnswer }) {
  const answered = selectedId !== null
  const classFor = (c) => {
    if (!answered) return 'choice'
    if (c.id === question.correctId) return 'choice correct'
    if (c.id === selectedId) return 'choice wrong'
    return 'choice dim'
  }
  return (
    <div className="quiz-card">
      <RecipeImage recipe={question.recipe} className="quiz-img" />
      <div className="quiz-body">
        <h2>{question.recipe.name}</h2>
        <p className="muted">
          Main ingredients: {question.recipe.ingredients.slice(0, 4).map((i) => i.name.split(',')[0]).join(', ')}
        </p>
        <p className="quiz-q">Which country is this dish from?</p>
        <div className="choices">
          {question.choices.map((c) => (
            <button key={c.id} type="button" className={classFor(c)} onClick={() => onAnswer(c.id)} disabled={answered}>
              <Flag code={c.id} size={28} label={c.name} /> {c.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
