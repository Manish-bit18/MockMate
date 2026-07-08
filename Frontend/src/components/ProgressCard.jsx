import { getScoreColor } from '../utils/helpers'

export default function ProgressCard({ label, value, max = 100, color }) {
  const percentage = Math.min((value / max) * 100, 100)
  const barColor = color || getScoreColor(value).replace('text-', 'bg-')

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-dark-300">{label}</span>
        <span className={`text-sm font-semibold ${getScoreColor(value)}`}>
          {value}/{max}
        </span>
      </div>
      <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
