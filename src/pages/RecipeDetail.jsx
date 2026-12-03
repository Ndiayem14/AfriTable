import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft, FaCheck, FaClock, FaFire, FaUtensils } from 'react-icons/fa'
import { getCountryById, getRecipeById, getSubstitutions } from '../services/dataService'
import { useServingScale } from '../hooks/useServingScale'
import { usePassport } from '../context/PassportContext'
import IngredientList from '../components/IngredientList'
import StepList from '../components/StepList'
import SubstitutionList from '../components/SubstitutionList'
import ServingScaler from '../components/ServingScaler'
import FavoriteButton from '../components/FavoriteButton'
import RecipeImage from '../components/RecipeImage'
import Flag from '../components/Flag'
import ChatBox from '../components/ChatBox'
import NotFound from './NotFound'

export default function RecipeDetail() {
  const { id } = useParams()
  const recipe = getRecipeById(id)
  if (!recipe) return <div className="container main"><NotFound /></div>
  // key makes the serving size reset when you open a different recipe
  return <RecipeView key={recipe.id} recipe={recipe} />
}

function RecipeView({ recipe }) {
  const country = getCountryById(recipe.countryId)
  const subs = getSubstitutions(recipe.substitutionIds)
  const { servings, setServings, scaledIngredients } = useServingScale(recipe)
  const { hasVisited, markCooked } = usePassport()
  const stamped = hasVisited(recipe.countryId)

  return (
    <article className="detail" style={{ '--accent': country?.color }}>
      <div className="detail-hero">
        <div className="container detail-hero-inner">
          <div className="detail-copy">
            <Link to="/recipes" className="back"><FaArrowLeft aria-hidden="true" /> All recipes</Link>
            <p className="eyebrow"><Flag code={recipe.countryId} size={26} label={country?.name} /> {country?.name} · {country?.region}</p>
            <h1>{recipe.name}</h1>
            <p className="detail-desc">{recipe.description}</p>
            <div className="detail-meta">
              <span><FaClock aria-hidden="true" /> {recipe.prepMinutes} min</span>
              <span><FaFire aria-hidden="true" /> {recipe.difficulty}</span>
              <span><FaUtensils aria-hidden="true" /> Serves {recipe.servings}</span>
            </div>
            <div className="actions">
              <FavoriteButton recipeId={recipe.id} />
              <button type="button" className={stamped ? 'btn cooked on' : 'btn cooked'} onClick={() => markCooked(recipe.id)} disabled={stamped}>
                {stamped ? <><FaCheck aria-hidden="true" /> {country?.name} stamped</> : <><FaUtensils aria-hidden="true" /> Mark as cooked</>}
              </button>
            </div>
          </div>
          <RecipeImage recipe={recipe} className="detail-img" showCredit />
        </div>
      </div>

      <div className="container main">
        <div className="detail-cols">
          <section className="panel" aria-labelledby="ing">
            <h2 id="ing">Ingredients</h2>
            <ServingScaler servings={servings} onChange={setServings} />
            <IngredientList ingredients={scaledIngredients} />
          </section>
          <section className="panel" aria-labelledby="stp">
            <h2 id="stp">Steps</h2>
            <StepList steps={recipe.steps} />
          </section>
        </div>

        <section className="panel subs-section" aria-labelledby="sub">
          <h2 id="sub">Ingredient substitutions</h2>
          <SubstitutionList substitutions={subs} />
        </section>

        <ChatBox
          recipe={recipe}
          countryName={country?.name}
          title={`Ask about ${recipe.name}`}
          suggestions={['Can I make this spicier?', 'What can I serve with it?', 'Can I prepare it ahead?', 'What is the story of this dish?']}
        />
      </div>
    </article>
  )
}
