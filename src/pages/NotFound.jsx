import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-6 py-24 text-center">
      <div className="text-7xl font-bold text-brand">404</div>
      <h1 className="mt-3 text-2xl font-semibold">Page not found</h1>
      <Link to="/" className="mt-6 inline-block btn-primary">Go home</Link>
    </div>
  )
}
