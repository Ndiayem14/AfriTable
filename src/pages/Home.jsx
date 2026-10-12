import { Link } from 'react-router-dom'
import { FaArrowRight, FaBookOpen, FaSlidersH, FaPassport, FaQuestion, FaSearch, FaHeart } from 'react-icons/fa'
import { useRecipes } from '../hooks/useRecipes'
import HeroArt from '../components/HeroArt'
import Flag from '../components/Flag'
import RecipeCard from '../components/RecipeCard'

const FEATURED = ['ng-jollof-rice', 'et-doro-wat', 'ma-chicken-tagine', 'sn-thieboudienne', 'ke-sukuma-ugali', 'za-bobotie']

export default function Home() {
  const { recipes, countries } = useRecipes()
  const featured = FEATURED.map((id) => recipes.find((r) => r.id === id)).filter(Boolean)

  const steps = [
    { icon: FaBookOpen, title: 'Browse by country', text: 'Pick a country and discover its signature dishes.' },
    { icon: FaSlidersH, title: 'Cook your way', text: 'Scale servings for any group and swap hard-to-find ingredients.' },
    { icon: FaPassport, title: 'Collect stamps', text: 'Cook a dish to stamp that country in your Culinary Passport.' },
  ]

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="kicker">African Recipe Cookbook</p>
            <h1>Taste Africa, one country at a time</h1>
            <p className="hero-lead">
              Explore {recipes.length} recipes from {countries.length} countries. Scale servings, find ingredient swaps, and test your food knowledge with the Culinary Passport and quiz.
            </p>
            <div className="hero-actions">
              <Link to="/recipes" className="btn amber">Explore recipes <FaArrowRight aria-hidden="true" /></Link>
              <Link to="/quiz" className="btn outline-light">Take the quiz</Link>
            </div>
            <dl className="hero-stats">
              <div><dt>{recipes.length}</dt><dd>Recipes</dd></div>
              <div><dt>{countries.length}</dt><dd>Countries</dd></div>
              <div><dt>6</dt><dd>Features</dd></div>
            </dl>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="section container" aria-labelledby="by-country">
        <div className="section-head">
          <p className="kicker dark">Explore</p>
          <h2 id="by-country">Choose a country</h2>
        </div>
        <div className="country-grid">
          {countries.map((c) => {
            const count = recipes.filter((r) => r.countryId === c.id).length
            return (
              <Link key={c.id} to={`/recipes?country=${c.id}`} className="country-card" style={{ '--accent': c.color }}>
                <Flag code={c.id} size={64} label={c.name} />
                <strong>{c.name}</strong>
                <span className="muted small">{c.region}</span>
                <span className="count">{count} recipe{count === 1 ? '' : 's'}</span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="band-light">
        <div className="section container" aria-labelledby="featured">
          <div className="section-head row">
            <div>
              <p className="kicker dark">Featured</p>
              <h2 id="featured">Popular dishes to start with</h2>
            </div>
            <Link to="/recipes" className="link-arrow">View all recipes <FaArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="grid">
            {featured.map((r) => <RecipeCard key={r.id} recipe={r} />)}
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="section container" aria-labelledby="how">
          <div className="section-head center">
            <p className="kicker">How it works</p>
            <h2 id="how" className="on-dark">From curiosity to kitchen in three steps</h2>
          </div>
          <div className="steps-grid">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="step-card">
                <div className="step-icon"><Icon aria-hidden="true" /></div>
                <span className="step-num">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="more">
        <div className="section-head center">
          <p className="kicker dark">And more</p>
          <h2 id="more">Built to make learning delicious</h2>
        </div>
        <div className="mini-grid">
          <Link to="/search" className="mini-card"><FaSearch aria-hidden="true" /><div><strong>Smart search</strong><span>Find by name, country, or ingredient</span></div></Link>
          <Link to="/favorites" className="mini-card"><FaHeart aria-hidden="true" /><div><strong>Favorites</strong><span>Save recipes you love in your browser</span></div></Link>
          <Link to="/quiz" className="mini-card"><FaQuestion aria-hidden="true" /><div><strong>Guess the Country</strong><span>A 10-question round on the dishes you have seen</span></div></Link>
        </div>
      </section>
    </>
  )
}
