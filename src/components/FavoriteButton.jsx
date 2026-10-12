import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useFavorites } from '../context/FavoritesContext'

export default function FavoriteButton({ recipeId }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(recipeId)
  return (
    <button type="button" className={fav ? 'btn fav on' : 'btn fav'} onClick={() => toggleFavorite(recipeId)} aria-pressed={fav}>
      {fav ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />} {fav ? 'Saved' : 'Save to favorites'}
    </button>
  )
}
