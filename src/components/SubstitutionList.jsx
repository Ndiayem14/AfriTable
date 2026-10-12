export default function SubstitutionList({ substitutions }) {
  if (!substitutions.length) {
    return <p className="muted">No substitutions needed. This recipe uses common ingredients.</p>
  }
  return (
    <ul className="subs">
      {substitutions.map((s) => (
        <li key={s.id}>
          <div><strong>{s.original}</strong> → {s.replacement}</div>
          <div className="muted small">{s.note}</div>
        </li>
      ))}
    </ul>
  )
}
