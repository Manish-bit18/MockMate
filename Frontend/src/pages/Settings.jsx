import { motion } from 'framer-motion'
import { HiSun, HiMoon, HiInformationCircle, HiCode } from 'react-icons/hi'
import { useTheme } from '../hooks/useTheme'

export default function Settings() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-dark-400 text-sm mt-1">
          Customize your experience
        </p>
      </motion.div>

      {/* Theme */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {isDark ? (
              <HiMoon className="w-6 h-6 text-primary-400" />
            ) : (
              <HiSun className="w-6 h-6 text-yellow-400" />
            )}
            <div>
              <h3 className="font-semibold text-white">Theme</h3>
              <p className="text-sm text-dark-400">
                {isDark ? 'Dark mode is active' : 'Light mode is active'}
              </p>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
              isDark ? 'bg-primary-500' : 'bg-dark-600'
            }`}
          >
            <div
              className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                isDark ? 'translate-x-7' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </motion.div>

      {/* About */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <HiInformationCircle className="w-6 h-6 text-primary-400" />
          <h3 className="font-semibold text-white">About</h3>
        </div>
        <div className="space-y-4">
          <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
            <p className="text-sm font-medium text-white mb-1">MockMate v1.0.0</p>
            <p className="text-sm text-dark-400">
              AI-powered mock interview preparation platform.
            </p>
          </div>
          <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
            <p className="text-sm font-medium text-white mb-1">How it works</p>
            <p className="text-sm text-dark-400">
              MockMate generates interview questions based on your target role,
              experience level, and tech stack. Answer questions using voice or
              text, and get detailed AI-powered feedback on your performance.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Developer Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <HiCode className="w-6 h-6 text-primary-400" />
          <h3 className="font-semibold text-white">Developer Information</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
            <p className="text-xs text-dark-500 mb-1">Technology</p>
            <p className="text-sm text-dark-200">React + Vite + Tailwind CSS</p>
          </div>
          <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
            <p className="text-xs text-dark-500 mb-1">APIs</p>
            <p className="text-sm text-dark-200">REST API with Axios</p>
          </div>
          <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
            <p className="text-xs text-dark-500 mb-1">State Management</p>
            <p className="text-sm text-dark-200">React Context API</p>
          </div>
          <div className="p-4 bg-dark-800 rounded-xl border border-dark-700">
            <p className="text-xs text-dark-500 mb-1">Purpose</p>
            <p className="text-sm text-dark-200">Final Year Project</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
