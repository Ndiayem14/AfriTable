import { useSearchParams } from 'react-router-dom'
import { useRecipes } from '../hooks/useRecipes'
import RecipeCard from '../components/RecipeCard'
import Flag from '../components/Flag'

export default function Browse() {
  const { recipes, countries } = useRecipes()
  const [params, setParams] = useSearchParams()
  const selected = params.get('country') || ''

  const choose = (id) => {
    if (id) setParams({ country: id })
    else setParams({})
  }

  const visibleCountries = countries.filter((c) => !selected || c.id === selected)

  return (
    <div className="container main">
      <div className="page-head">
        <h1>All recipes</h1>
        <p className="muted">Browse {recipes.length} dishes from {countries.length} countries.</p>
      </div>

      <div className="chip-row" role="group" aria-label="Filter by country">
        <button type="button" className={!selected ? 'chip-btn on' : 'chip-btn'} onClick={() => choose('')}>All countries</button>
        {countries.map((c) => (
          <button key={c.id} type="button" className={selected === c.id ? 'chip-btn on' : 'chip-btn'} onClick={() => choose(c.id)}>
            <Flag code={c.id} size={20} label={c.name} /> {c.name}
          </button>
        ))}
      </div>

      {visibleCountries.map((country) => {
        const list = recipes.filter((r) => r.countryId === country.id)
        if (!list.length) return null
        return (
          <section key={country.id} className="country-section" aria-labelledby={`c-${country.id}`}>
            <div className="country-head" style={{ '--accent': country.color }}>
              <Flag code={country.id} size={56} label={country.name} />
              <div>
                <h2 id={`c-${country.id}`}>{country.name}</h2>
                <p className="muted">{country.description}</p>
              </div>
            </div>
            <div className="grid">
              {list.map((r) => <RecipeCard key={r.id} recipe={r} />)}
            </div>
          </section>
        )
      })}
    </div>
  )
}
