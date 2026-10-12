import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { getRecipeById } from '../services/dataService'
import RecipeCard from '../components/RecipeCard'
import EmptyState from '../components/EmptyState'

export default function Favorites() {
  const { favoriteIds } = useFavorites()
  // Skip IDs whose recipe no longer exists
  const recipes = favoriteIds.map(getRecipeById).filter(Boolean)

  return (
    <div className="container main">
      <div className="page-head">
        <h1>Your favorites</h1>
        <p className="muted">Recipes you saved are kept in this browser.</p>
      </div>
      {recipes.length === 0 ? (
        <EmptyState title="No favorites yet" message="Open a recipe and tap “Save to favorites” to keep it here.">
          <Link to="/recipes" className="btn">Browse recipes</Link>
        </EmptyState>
      ) : (
        <div className="grid">
          {recipes.map((r) => <RecipeCard key={r.id} recipe={r} />)}
        </div>
      )}
    </div>
  )
}
