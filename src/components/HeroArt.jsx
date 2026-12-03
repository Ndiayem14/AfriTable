import { useState } from 'react'
import Flag from './Flag'
import Logo from './Logo'
import photos from '../data/photos.json'

const BADGES = [
  { code: 'NG', name: 'Nigeria', style: { top: '6%', left: '8%' } },
  { code: 'ET', name: 'Ethiopia', style: { top: '14%', right: '0%' } },
  { code: 'MA', name: 'Morocco', style: { top: '52%', left: '-2%' } },
  { code: 'SN', name: 'Senegal', style: { bottom: '8%', right: '8%' } },
  { code: 'ZA', name: 'South Africa', style: { bottom: '2%', left: '18%' } },
]

// Hero picture: a real photo of jollof rice (free photo from Wikimedia Commons).
// If it can't load, it shows the illustrated bowl instead. Flag badges float around it.
export default function HeroArt() {
  const [noPhoto, setNoPhoto] = useState(false)
  return (
    <div className="hero-art">
      <div className="hero-glow" />
      {!noPhoto ? (
        <img className="hero-photo" src={photos['ng-jollof-rice'].url} alt="A plate of jollof rice" onError={() => setNoPhoto(true)} />
      ) : (
        <div className="hero-bowl"><Logo size={230} /></div>
      )}
      {BADGES.map((b) => (
        <div key={b.code} className="hero-badge" style={b.style}>
          <Flag code={b.code} size={30} label={b.name} />
          <span>{b.name}</span>
        </div>
      ))}
    </div>
  )
}
