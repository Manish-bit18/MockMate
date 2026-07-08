import { HiMail, HiBriefcase, HiAcademicCap } from 'react-icons/hi'
import { getInitials } from '../utils/helpers'

export default function ProfileCard({ user, stats }) {
  return (
    <div className="card p-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-5">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-purple-400 rounded-2xl flex items-center justify-center">
          <span className="text-2xl font-bold text-white">
            {getInitials(user?.name)}
          </span>
        </div>
        <div className="text-center sm:text-left flex-1">
          <h2 className="text-xl font-bold text-white">{user?.name || 'User'}</h2>
          <p className="text-dark-400 text-sm mt-0.5">{user?.email}</p>
          {user?.role && (
            <div className="flex items-center justify-center sm:justify-start space-x-4 mt-3">
              <span className="flex items-center space-x-1.5 text-xs text-dark-400">
                <HiBriefcase className="w-3.5 h-3.5" />
                <span>{user.role}</span>
              </span>
              {user?.experience && (
                <span className="flex items-center space-x-1.5 text-xs text-dark-400">
                  <HiAcademicCap className="w-3.5 h-3.5" />
                  <span>{user.experience}</span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>
      {stats && (
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-dark-700">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{stats.totalInterviews || 0}</p>
            <p className="text-xs text-dark-400 mt-1">Interviews</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-400">
              {stats.averageScore || 0}%
            </p>
            <p className="text-xs text-dark-400 mt-1">Avg. Score</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">{stats.practiceQuestions || 0}</p>
            <p className="text-xs text-dark-400 mt-1">Questions</p>
          </div>
        </div>
      )}
    </div>
  )
}
