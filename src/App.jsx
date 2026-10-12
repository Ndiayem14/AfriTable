import { HashRouter, Route, Routes } from 'react-router-dom'
import { FavoritesProvider } from './context/FavoritesContext'
import { PassportProvider } from './context/PassportContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Browse from './pages/Browse'
import RecipeDetail from './pages/RecipeDetail'
import Search from './pages/Search'
import Favorites from './pages/Favorites'
import Passport from './pages/Passport'
import Quiz from './pages/Quiz'
import Assistant from './pages/Assistant'
import NotFound from './pages/NotFound'
import ScrollToTop from './components/ScrollToTop'

// HashRouter keeps the links working on any static host (e.g. GitHub Pages, Vercel).
export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <FavoritesProvider>
        <PassportProvider>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<Browse />} />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="/search" element={<Search />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/passport" element={<Passport />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="*" element={<div className="container main"><NotFound /></div>} />
          </Routes>
          <Footer />
        </PassportProvider>
      </FavoritesProvider>
    </HashRouter>
  )
}
