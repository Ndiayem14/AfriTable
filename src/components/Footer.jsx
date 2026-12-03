import { Link } from 'react-router-dom'
import Logo from './Logo'
import Flag from './Flag'
import { getCountries } from '../services/dataService'

export default function Footer() {
  const countries = getCountries()
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">
            <Logo size={44} />
            <span className="brand-name">AfriTable</span>
          </div>
          <p className="footer-text">Explore African recipes country by country. Scale servings, find ingredient swaps, and collect Passport stamps.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul className="footer-links">
            <li><Link to="/recipes">All recipes</Link></li>
            <li><Link to="/search">Search</Link></li>
            <li><Link to="/passport">Culinary Passport</Link></li>
            <li><Link to="/quiz">Guess the Country</Link></li>
          </ul>
        </div>
        <div>
          <h4>Countries</h4>
          <div className="footer-flags">
            {countries.map((c) => (
              <Link key={c.id} to={`/recipes?country=${c.id}`} title={c.name}><Flag code={c.id} size={28} label={c.name} /></Link>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>AfriTable · CSC 493 Capstone · by Mustafa</span>
        <span>Recipes are simplified home versions of traditional dishes. Food photos: Wikimedia Commons contributors (credits on each recipe page). Flags: flag-icons (MIT).</span>
      </div>
    </footer>
  )
}
