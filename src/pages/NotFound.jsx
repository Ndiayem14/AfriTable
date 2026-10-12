import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'

export default function NotFound() {
  return (
    <EmptyState title="Page not found" message="We couldn’t find what you were looking for.">
      <Link to="/" className="btn">Back to Browse</Link>
    </EmptyState>
  )
}
