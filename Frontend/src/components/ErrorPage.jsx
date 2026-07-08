import { Link } from 'react-router-dom'
import { HiExclamationTriangle } from 'react-icons/hi2'

export default function ErrorPage({ status = 404, message, onRetry }) {
  const defaultMessages = {
    404: 'The page you are looking for does not exist.',
    500: 'Something went wrong on our end. Please try again.',
    403: 'You do not have permission to access this page.',
  }

  const displayMessage = message || defaultMessages[status] || 'An unexpected error occurred.'

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-red-500/20">
          <HiExclamationTriangle className="w-10 h-10 text-red-400" />
        </div>
        <h1 className="text-6xl font-bold gradient-text mb-4">{status}</h1>
        <h2 className="text-xl font-semibold text-white mb-2">
          {status === 404 ? 'Page Not Found' : 'Error'}
        </h2>
        <p className="text-dark-400 mb-8">{displayMessage}</p>
        <div className="flex items-center justify-center space-x-4">
          {onRetry && (
            <button onClick={onRetry} className="btn-primary">
              Try Again
            </button>
          )}
          <Link to="/" className="btn-secondary">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}
