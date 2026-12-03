import { useState } from 'react'
import { getCountryById } from '../services/dataService'
import photos from '../data/photos.json'
import PlateArt from './PlateArt'

// Shows a real photo of the dish.
// 1. Uses the free photo listed in src/data/photos.json (from Wikimedia Commons).
// 2. If that photo can't load (for example, no internet), it shows an illustrated plate instead.
// showCredit adds a small "Photo: author · license" label, which the photo licenses require.
export default function RecipeImage({ recipe, className = '', showCredit = false }) {
  const [failed, setFailed] = useState(false)
  const country = getCountryById(recipe.countryId)
  const photo = photos[recipe.id]
  const src = photo?.url ?? `./images/recipes/${recipe.id}.jpg`

  if (failed) {
    return (
      <div className={`img-box ${className}`}>
        <PlateArt color={country?.color} label={recipe.name} />
      </div>
    )
  }
  return (
    <div className={`img-box ${className}`}>
      <img src={src} alt={recipe.name} loading="lazy" onError={() => setFailed(true)} />
      {showCredit && photo && (
        <a className="photo-credit" href={photo.source} target="_blank" rel="noreferrer">
          Photo: {photo.artist} · {photo.license}
        </a>
      )}
    </div>
  )
}
