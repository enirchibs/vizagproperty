import { Link } from 'react-router-dom'
import { SEOHead } from '../components/SEOHead'

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-gray-50">
      <SEOHead
        title="Page not found | Vizag Property"
        description="The page you were looking for does not exist on Vizag Property."
        noindex
      />
      <div className="max-w-lg text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary-600 mb-2">404</p>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">We couldn't find that page</h1>
        <p className="text-gray-600 mb-8">
          The link may be old, or the page may have been moved. You can browse current listings or read our buying guides instead.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/properties" className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-5 py-2.5 rounded-xl">
            Browse properties
          </Link>
          <Link to="/guides" className="bg-white border border-gray-300 hover:border-primary-400 text-gray-800 font-bold px-5 py-2.5 rounded-xl">
            Buying guides
          </Link>
          <Link to="/" className="bg-white border border-gray-300 hover:border-primary-400 text-gray-800 font-bold px-5 py-2.5 rounded-xl">
            Home
          </Link>
        </div>
      </div>
    </div>
  )
}
