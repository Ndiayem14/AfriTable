export default function FilterPanel({ countries, countryId, onCountry, ingredient, onIngredient }) {
  return (
    <>
      <label className="field">
        <span className="field-label">Country</span>
        <select value={countryId} onChange={(e) => onCountry(e.target.value)}>
          <option value="">All countries</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="field-label">Ingredient</span>
        <input type="text" value={ingredient} onChange={(e) => onIngredient(e.target.value)} placeholder="e.g. chicken, lentils" />
      </label>
    </>
  )
}
