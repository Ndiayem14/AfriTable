import { useRecipes } from '../hooks/useRecipes'
import { usePassport } from '../context/PassportContext'
import CountryStamp from '../components/CountryStamp'

export default function Passport() {
  const { recipes, countries } = useRecipes()
  const { visitedCountryIds, hasVisited, resetPassport } = usePassport()
  const total = countries.length
  const done = visitedCountryIds.length
  const pct = total ? Math.round((done / total) * 100) : 0

  return (
    <div className="container main">
      <div className="page-head">
        <h1>Culinary Passport</h1>
        <p className="muted">Cook a recipe from a country and mark it as cooked to earn that country’s stamp.</p>
      </div>

      <div className="panel progress-wrap">
        <div className="progress-label">
          <strong>{done} of {total} countries visited</strong>
          <span>{pct}%</span>
        </div>
        <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Passport progress">
          <div className="progress-bar" style={{ width: `${pct}%` }} />
        </div>
        {done === total && total > 0 && <p className="success">You’ve explored every country. Amazing!</p>}
      </div>

      <div className="stamps">
        {countries.map((c) => (
          <CountryStamp key={c.id} country={c} visited={hasVisited(c.id)} count={recipes.filter((r) => r.countryId === c.id).length} />
        ))}
      </div>

      {done > 0 && <button type="button" className="btn ghost" onClick={resetPassport}>Reset passport</button>}
    </div>
  )
}
