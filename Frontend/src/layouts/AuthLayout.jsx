import { Outlet, Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-dark-900">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-purple-400 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-2xl font-bold gradient-text">MockMate</span>
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </div>
      </div>
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary-500/20 via-purple-500/20 to-pink-500/20 items-center justify-center p-12">
        <div className="max-w-md">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ace Your Next Interview
          </h2>
          <p className="text-dark-300 mb-8">
            Practice with AI-powered mock interviews tailored to your role,
            experience, and tech stack. Get instant feedback and improve.
          </p>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center">
                <span className="text-primary-400 text-lg">✓</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">AI-Generated Questions</p>
                <p className="text-xs text-dark-400">Smart questions based on your profile</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center">
                <span className="text-primary-400 text-lg">✓</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">Real-time Feedback</p>
                <p className="text-xs text-dark-400">Instant evaluation of your answers</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center">
                <span className="text-primary-400 text-lg">✓</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">Detailed Reports</p>
                <p className="text-xs text-dark-400">Comprehensive performance analysis</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
