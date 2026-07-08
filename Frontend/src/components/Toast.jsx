import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiCheckCircle, HiXCircle, HiInformationCircle, HiX } from 'react-icons/hi'

export default function Toast({ message, type = 'info', isVisible, onClose, duration = 4000 }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (isVisible) {
      setShow(true)
      const timer = setTimeout(() => {
        setShow(false)
        if (onClose) setTimeout(onClose, 300)
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  const icons = {
    success: HiCheckCircle,
    error: HiXCircle,
    info: HiInformationCircle,
  }

  const colors = {
    success: 'bg-green-500/10 border-green-500/20 text-green-400',
    error: 'bg-red-500/10 border-red-500/20 text-red-400',
    info: 'bg-primary-500/10 border-primary-500/20 text-primary-400',
  }

  const Icon = icons[type] || HiInformationCircle

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          className={`fixed top-20 left-1/2 z-50 flex items-center space-x-3 px-5 py-3 rounded-xl border shadow-lg ${colors[type]}`}
        >
          <Icon className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{message}</p>
          <button onClick={() => { setShow(false); if (onClose) setTimeout(onClose, 300) }} className="ml-2 p-0.5 hover:opacity-70">
            <HiX className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
