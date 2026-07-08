import { getScoreColor, getScoreBgColor } from '../utils/helpers'

export default function ScoreCard({ label, score, subtitle, size = 'md' }) {
  const scoreColor = getScoreColor(score)
  const bgColor = getScoreBgColor(score)

  const sizeClasses = {
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6',
  }

  const scoreSizeClasses = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-4xl',
  }

  return (
    <div className={`card ${bgColor} ${sizeClasses[size]} text-center`}>
      <p className="text-sm text-dark-400 mb-1">{label}</p>
      <p className={`${scoreSizeClasses[size]} font-bold ${scoreColor}`}>
        {score !== undefined ? `${score}%` : 'N/A'}
      </p>
      {subtitle && (
        <p className="text-xs text-dark-500 mt-1">{subtitle}</p>
      )}
    </div>
  )
}
