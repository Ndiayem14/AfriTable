import { useId } from 'react'

// Illustrated plate used when a recipe has no photo yet.
// Add a photo at public/images/recipes/<recipe-id>.jpg and it replaces this automatically.
export default function PlateArt({ color = '#b5451b', label = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const bg = `bg${uid}`
  const pat = `pat${uid}`
  return (
    <svg className="plate-art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label ? `${label} (illustration)` : 'Dish illustration'}>
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.95" />
          <stop offset="1" stopColor="#2a1410" stopOpacity="0.95" />
        </linearGradient>
        <pattern id={pat} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 40 L20 0 L40 40" fill="none" stroke="#fff" strokeOpacity="0.09" strokeWidth="3" />
          <circle cx="20" cy="30" r="2.5" fill="#fff" fillOpacity="0.12" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${bg})`} />
      <rect width="400" height="300" fill={`url(#${pat})`} />
      {/* plate */}
      <circle cx="200" cy="158" r="98" fill="#fff" fillOpacity="0.96" />
      <circle cx="200" cy="158" r="80" fill="none" stroke={color} strokeOpacity="0.35" strokeWidth="3" />
      <circle cx="200" cy="158" r="62" fill={color} fillOpacity="0.22" />
      {/* food mound */}
      <path d="M140 168c6-34 30-52 60-52s54 18 60 52c-18 12-42 18-60 18s-42-6-60-18z" fill={color} fillOpacity="0.85" />
      <circle cx="182" cy="150" r="7" fill="#fff" fillOpacity="0.7" />
      <circle cx="214" cy="142" r="6" fill="#fff" fillOpacity="0.55" />
      <circle cx="232" cy="162" r="5" fill="#fff" fillOpacity="0.6" />
      {/* steam */}
      <path d="M170 96c-8-12 8-18 0-30M200 90c-8-12 8-18 0-30M230 96c-8-12 8-18 0-30" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="4" strokeLinecap="round" />
      {/* fork and spoon */}
      <path d="M72 70v70M62 70v28c0 8 5 12 10 12s10-4 10-12V70" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="4" strokeLinecap="round" />
      <path d="M72 110v120" stroke="#fff" strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="332" cy="92" rx="13" ry="22" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="4" />
      <path d="M332 114v116" stroke="#fff" strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
