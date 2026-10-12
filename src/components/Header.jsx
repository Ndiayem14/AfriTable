import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import { useFavorites } from '../context/FavoritesContext'

export default function Header() {
  const { favoriteIds } = useFavorites()
  const link = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand" aria-label="AfriTable home">
          <Logo size={38} />
          <span className="brand-name">AfriTable</span>
        </NavLink>
        <nav className="nav" aria-label="Main">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/recipes" className={link}>Recipes</NavLink>
          <NavLink to="/search" className={link}>Search</NavLink>
          <NavLink to="/favorites" className={link}>
            Favorites{favoriteIds.length > 0 && <span className="badge">{favoriteIds.length}</span>}
          </NavLink>
          <NavLink to="/passport" className={link}>Passport</NavLink>
          <NavLink to="/quiz" className={link}>Quiz</NavLink>
          <NavLink to="/assistant" className={link}>Ask AI</NavLink>
        </nav>
      </div>
    </header>
  )
}
