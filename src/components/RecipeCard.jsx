import { Link } from 'react-router-dom'
import { FaClock, FaFire, FaUsers, FaHeart } from 'react-icons/fa'
import { getCountryById } from '../services/dataService'
import { useFavorites } from '../context/FavoritesContext'
import RecipeImage from './RecipeImage'
import Flag from './Flag'

export default function RecipeCard({ recipe }) {
  const country = getCountryById(recipe.countryId)
  const { isFavorite } = useFavorites()
  return (
    <Link to={`/recipe/${recipe.id}`} className="recipe-card" style={{ '--accent': country?.color }}>
      <div className="rc-media">
        <RecipeImage recipe={recipe} />
        <span className="rc-country"><Flag code={recipe.countryId} size={22} label={country?.name} /> {country?.name}</span>
        {isFavorite(recipe.id) && <span className="rc-heart" aria-label="In your favorites"><FaHeart /></span>}
      </div>
      <div className="rc-body">
        <h3>{recipe.name}</h3>
        <p className="muted">{recipe.description}</p>
        <div className="rc-meta">
          <span><FaClock aria-hidden="true" /> {recipe.prepMinutes} min</span>
          <span><FaFire aria-hidden="true" /> {recipe.difficulty}</span>
          <span><FaUsers aria-hidden="true" /> {recipe.servings}</span>
        </div>
      </div>
    </Link>
  )
}
