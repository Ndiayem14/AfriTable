import { useRecipes } from '../hooks/useRecipes'
import { useFilters } from '../hooks/useFilters'
import SearchBar from '../components/SearchBar'
import FilterPanel from '../components/FilterPanel'
import RecipeCard from '../components/RecipeCard'
import EmptyState from '../components/EmptyState'

export default function Search() {
  const { recipes, countries } = useRecipes()
  const f = useFilters(recipes)
  const active = f.query || f.countryId || f.ingredient

  return (
    <div className="container main">
      <div className="page-head">
        <h1>Search recipes</h1>
        <p className="muted">Find a dish by name, country, or an ingredient you have at home.</p>
      </div>
      <div className="filters panel">
        <SearchBar value={f.query} onChange={f.setQuery} />
        <FilterPanel countries={countries} countryId={f.countryId} onCountry={f.setCountryId} ingredient={f.ingredient} onIngredient={f.setIngredient} />
        {active && <button type="button" className="btn ghost" onClick={f.clearFilters}>Clear</button>}
      </div>
      <p className="muted result-count" aria-live="polite">{f.results.length} recipe{f.results.length === 1 ? '' : 's'} found</p>
      {f.results.length === 0 ? (
        <EmptyState title="No recipes match" message="Try a different word, or remove a filter." actionLabel="Clear filters" onAction={f.clearFilters} />
      ) : (
        <div className="grid">
          {f.results.map((r) => <RecipeCard key={r.id} recipe={r} />)}
        </div>
      )}
    </div>
  )
}
