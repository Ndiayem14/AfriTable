import { useId } from 'react'
import africa from '../data/africaMap.json'

// AfriTable logo: a plate with a colorful map of Africa, set between a fork and a spoon.
// "Africa on your table." The map shapes come from Natural Earth (public domain).
// The fork and spoon are cream, so the logo is made for dark backgrounds (header, footer, hero).
export default function Logo({ size = 40 }) {
  // Unique ids so several logos on one page don't share gradients
  const id = useId().replace(/:/g, '')
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="AfriTable logo">
      <defs>
        <radialGradient id={`rim${id}`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#fbf3e4" />
          <stop offset="1" stopColor="#cdbb9e" />
        </radialGradient>
        <radialGradient id={`shine${id}`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.15" />
        </radialGradient>
      </defs>

      {/* Fork (left) */}
      <g fill="#f6e7c8">
        <rect x="9" y="40" width="2.2" height="9" rx="1.1" />
        <rect x="12.4" y="40" width="2.2" height="9" rx="1.1" />
        <rect x="15.8" y="40" width="2.2" height="9" rx="1.1" />
        <path d="M9 47h9v2.5c0 2.6-1.6 4.2-3.2 4.8V76a1.3 1.3 0 0 1-2.6 0V54.3C10.6 53.7 9 52.1 9 49.5z" />
      </g>

      {/* Spoon (right) */}
      <g fill="#f6e7c8">
        <ellipse cx="86.5" cy="45.5" rx="4.6" ry="6.6" />
        <path d="M85.2 51h2.6v25a1.3 1.3 0 0 1-2.6 0z" />
      </g>

      {/* Plate: cream rim, dark center */}
      <circle cx="50" cy="50" r="31" fill={`url(#rim${id})`} />
      <circle cx="50" cy="50" r="27" fill="#3a1d14" />
      <circle cx="50" cy="50" r="27" fill={`url(#shine${id})`} />

      {/* Africa, one colored shape per country */}
      <g stroke="#3a1d14" strokeWidth="0.35" strokeLinejoin="round">
        {africa.map((shape, i) => (
          <path key={i} d={shape.d} fill={shape.c} />
        ))}
      </g>
    </svg>
  )
}
