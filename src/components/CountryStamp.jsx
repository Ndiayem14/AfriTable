import Flag from './Flag'

export default function CountryStamp({ country, visited, count }) {
  return (
    <div className={visited ? 'stamp visited' : 'stamp'} style={{ '--accent': country.color }}>
      <Flag code={country.id} size={64} label={country.name} />
      <div className="stamp-name">{country.name}</div>
      <div className="stamp-status">
        {visited ? 'Stamped ✓' : `${count} recipe${count === 1 ? '' : 's'} to try`}
      </div>
    </div>
  )
}
