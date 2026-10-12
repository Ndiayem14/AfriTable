export default function ServingScaler({ servings, onChange }) {
  return (
    <div className="scaler" role="group" aria-label="Serving size">
      <button type="button" className="btn small" onClick={() => onChange(servings - 1)} disabled={servings <= 1} aria-label="Fewer servings">−</button>
      <span className="scaler-value" aria-live="polite">{servings} {servings === 1 ? 'serving' : 'servings'}</span>
      <button type="button" className="btn small" onClick={() => onChange(servings + 1)} disabled={servings >= 50} aria-label="More servings">+</button>
    </div>
  )
}
