import { Link } from 'react-router-dom'
import { HiClock, HiChartBar, HiChevronRight } from 'react-icons/hi'
import { formatDate, getScoreColor } from '../utils/helpers'

export default function InterviewCard({ interview }) {
  const scoreColor = interview.score ? getScoreColor(interview.score) : 'text-dark-400'

  return (
    <Link
      to={`/report/${interview._id || interview.id}`}
      className="card p-5 hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors">
            {interview.role || 'Interview'}
          </h3>
          <p className="text-sm text-dark-400 mt-0.5">
            {interview.type || 'Technical'} &middot; {interview.experience || 'Mid'}
          </p>
        </div>
        {interview.score !== undefined && (
          <div className={`text-lg font-bold ${scoreColor}`}>
            {interview.score}%
          </div>
        )}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-xs text-dark-400">
          <span className="flex items-center space-x-1">
            <HiClock className="w-3.5 h-3.5" />
            <span>{formatDate(interview.createdAt || interview.date)}</span>
          </span>
          {interview.questionsCount && (
            <span className="flex items-center space-x-1">
              <HiChartBar className="w-3.5 h-3.5" />
              <span>{interview.questionsCount} questions</span>
            </span>
          )}
        </div>
        <HiChevronRight className="w-4 h-4 text-dark-500 group-hover:text-primary-400 transition-colors" />
      </div>
    </Link>
  )
}
