import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-900 border-t border-dark-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-purple-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-xl font-bold gradient-text">MockMate</span>
            </Link>
            <p className="text-dark-400 text-sm max-w-md">
              AI-powered mock interview platform that helps you prepare for your dream job.
              Practice with real interview questions and get instant feedback.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-dark-400 hover:text-primary-400 transition-colors">
                Home
              </Link>
              <Link to="/dashboard" className="block text-sm text-dark-400 hover:text-primary-400 transition-colors">
                Dashboard
              </Link>
              <Link to="/generate" className="block text-sm text-dark-400 hover:text-primary-400 transition-colors">
                Start Interview
              </Link>
              <Link to="/practice" className="block text-sm text-dark-400 hover:text-primary-400 transition-colors">
                Practice Questions
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <div className="space-y-2">
              <Link to="/settings" className="block text-sm text-dark-400 hover:text-primary-400 transition-colors">
                Settings
              </Link>
              <a href="#" className="block text-sm text-dark-400 hover:text-primary-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block text-sm text-dark-400 hover:text-primary-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-dark-700/50 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-dark-500 text-sm">
            &copy; {currentYear} MockMate. All rights reserved.
          </p>
          <p className="text-dark-500 text-sm mt-2 sm:mt-0">
            Built with React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
