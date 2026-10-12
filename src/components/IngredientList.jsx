import { formatAmount } from '../lib/logic'

export default function IngredientList({ ingredients }) {
  return (
    <ul className="ingredients">
      {ingredients.map((i) => (
        <li key={i.name}>
          <strong>{formatAmount(i.amount)}{i.unit ? ` ${i.unit}` : ''}</strong> {i.name}
        </li>
      ))}
    </ul>
  )
}
