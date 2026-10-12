import { useState } from 'react'
import { getCountryById } from '../services/dataService'
import PlateArt from './PlateArt'

// Shows the recipe photo at public/images/recipes/<id>.jpg.
// If the photo is missing, it falls back to an illustrated plate in the country's color.
export default function RecipeImage({ recipe, className = '' }) {
  const [failed, setFailed] = useState(false)
  const country = getCountryById(recipe.countryId)

  if (failed) {
    return (
      <div className={`img-box ${className}`}>
        <PlateArt color={country?.color} label={recipe.name} />
      </div>
    )
  }
  return (
    <div className={`img-box ${className}`}>
      <img
        src={`./images/recipes/${recipe.id}.jpg`}
        alt={recipe.name}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
