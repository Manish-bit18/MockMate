import { useState, useEffect, useCallback } from 'react'
import { HiClock } from 'react-icons/hi'
import { formatTime } from '../utils/helpers'

export default function Timer({ duration, onTimeUp, isRunning = true }) {
  const [timeLeft, setTimeLeft] = useState(duration)

  useEffect(() => {
    setTimeLeft(duration)
  }, [duration])

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          if (onTimeUp) onTimeUp()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, timeLeft, onTimeUp])

  const isWarning = timeLeft <= 60
  const isCritical = timeLeft <= 30

  return (
    <div
      className={`flex items-center space-x-2 px-4 py-2 rounded-xl border transition-all duration-300 ${
        isCritical
          ? 'bg-red-500/10 border-red-500/20 text-red-400'
          : isWarning
          ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
          : 'bg-dark-800 border-dark-700 text-dark-200'
      }`}
    >
      <HiClock className="w-4 h-4" />
      <span className="font-mono text-sm font-semibold">
        {formatTime(timeLeft)}
      </span>
    </div>
  )
}
