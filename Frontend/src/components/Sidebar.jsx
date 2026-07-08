import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiHome,
  HiCollection,
  HiClipboardList,
  HiChartBar,
  HiClock,
  HiUser,
  HiCog,
  HiPlusCircle,
} from 'react-icons/hi'

const sidebarLinks = [
  { to: '/dashboard', icon: HiHome, label: 'Dashboard' },
  { to: '/generate', icon: HiPlusCircle, label: 'New Interview' },
  { to: '/practice', icon: HiCollection, label: 'Practice' },
  { to: '/history', icon: HiClock, label: 'History' },
  { to: '/profile', icon: HiUser, label: 'Profile' },
  { to: '/settings', icon: HiCog, label: 'Settings' },
]

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : -280,
        }}
        className="fixed top-16 left-0 bottom-0 w-64 bg-dark-800 border-r border-dark-700 z-30 lg:translate-x-0 lg:static lg:z-auto overflow-y-auto"
      >
        <div className="p-4 space-y-1">
          {sidebarLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                    : 'text-dark-300 hover:text-white hover:bg-dark-700/50 border border-transparent'
                }`
              }
            >
              <link.icon className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">{link.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="card p-4 bg-gradient-to-br from-primary-500/10 to-purple-500/10 border-primary-500/20">
            <p className="text-sm font-medium text-dark-200 mb-1">
              Pro Tip
            </p>
            <p className="text-xs text-dark-400">
              Practice daily with mock interviews to build confidence and improve your skills.
            </p>
          </div>
        </div>
      </motion.aside>
    </>
  )
}
