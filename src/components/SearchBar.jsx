export default function SearchBar({ value, onChange }) {
  return (
    <label className="field grow">
      <span className="field-label">Search by recipe name</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. jollof, tagine, kedjenou"
      />
    </label>
  )
}
