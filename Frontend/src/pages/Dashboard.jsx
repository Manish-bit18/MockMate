import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiPlusCircle,
  HiCollection,
  HiChartBar,
  HiClock,
  HiArrowRight,
  HiTrendingUp,
  HiLightningBolt,
} from 'react-icons/hi'
import { useAuth } from '../hooks/useAuth'
import { useInterview } from '../hooks/useInterview'
import ScoreCard from '../components/ScoreCard'
import InterviewCard from '../components/InterviewCard'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'

export default function Dashboard() {
  const { user } = useAuth()
  const { interviews, loading, fetchInterviews } = useInterview()
  const [stats, setStats] = useState({
    totalInterviews: 0,
    averageScore: 0,
    recentScores: [],
    weakAreas: [],
    strongAreas: [],
  })

  useEffect(() => {
    fetchInterviews()
  }, [fetchInterviews])

  useEffect(() => {
    if (interviews.length > 0) {
      const scores = interviews
        .filter((i) => i.score !== undefined)
        .map((i) => i.score)
      const avg = scores.length > 0
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : 0

      setStats({
        totalInterviews: interviews.length,
        averageScore: avg,
        recentScores: scores.slice(-5),
        weakAreas: ['System Design', 'Algorithms'],
        strongAreas: ['JavaScript', 'React'],
      })
    }
  }, [interviews])

  const recentInterviews = interviews.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 bg-gradient-to-br from-primary-500/10 via-purple-500/10 to-pink-500/10 border-primary-500/20"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Welcome back, {user?.name?.split(' ')[0] || 'User'}
            </h1>
            <p className="text-dark-400 text-sm mt-1">
              Ready to practice for your next interview?
            </p>
          </div>
          <Link to="/generate" className="btn-primary flex items-center space-x-2 group">
            <HiPlusCircle className="w-5 h-5" />
            <span>New Interview</span>
          </Link>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ScoreCard label="Total Interviews" score={stats.totalInterviews} size="sm" subtitle="completed" />
        <ScoreCard label="Average Score" score={stats.averageScore} size="sm" />
        <div className="card p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center">
              <HiTrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-xs text-dark-400">Strong Areas</p>
              <p className="text-sm font-semibold text-green-400">
                {stats.strongAreas.length} areas
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stats.strongAreas.map((area) => (
              <span key={area} className="text-xs px-2 py-0.5 bg-green-500/10 text-green-400 rounded-lg">
                {area}
              </span>
            ))}
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center">
              <HiLightningBolt className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-xs text-dark-400">Weak Areas</p>
              <p className="text-sm font-semibold text-red-400">
                {stats.weakAreas.length} areas
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stats.weakAreas.map((area) => (
              <span key={area} className="text-xs px-2 py-0.5 bg-red-500/10 text-red-400 rounded-lg">
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/generate"
          className="card p-4 flex items-center space-x-4 hover:border-primary-500/30 transition-all duration-200 group"
        >
          <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
            <HiPlusCircle className="w-6 h-6 text-primary-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">Generate Interview</p>
            <p className="text-xs text-dark-400">Start a new mock interview</p>
          </div>
          <HiArrowRight className="w-4 h-4 text-dark-500 group-hover:text-primary-400 transition-colors" />
        </Link>
        <Link
          to="/practice"
          className="card p-4 flex items-center space-x-4 hover:border-primary-500/30 transition-all duration-200 group"
        >
          <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
            <HiCollection className="w-6 h-6 text-purple-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">Practice Questions</p>
            <p className="text-xs text-dark-400">Browse question library</p>
          </div>
          <HiArrowRight className="w-4 h-4 text-dark-500 group-hover:text-purple-400 transition-colors" />
        </Link>
        <Link
          to="/history"
          className="card p-4 flex items-center space-x-4 hover:border-primary-500/30 transition-all duration-200 group"
        >
          <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
            <HiClock className="w-6 h-6 text-blue-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">View History</p>
            <p className="text-xs text-dark-400">Check past interviews</p>
          </div>
          <HiArrowRight className="w-4 h-4 text-dark-500 group-hover:text-blue-400 transition-colors" />
        </Link>
      </div>

      {/* Recent Interviews */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Recent Interviews</h2>
          {interviews.length > 3 && (
            <Link to="/history" className="text-sm text-primary-400 hover:text-primary-300">
              View All
            </Link>
          )}
        </div>

        {loading ? (
          <Loader text="Loading interviews..." />
        ) : recentInterviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentInterviews.map((interview) => (
              <InterviewCard key={interview._id || interview.id} interview={interview} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={HiChartBar}
            title="No interviews yet"
            description="Start your first mock interview to see your performance here."
            actionLabel="Start Interview"
            actionTo="/generate"
          />
        )}
      </div>
    </div>
  )
}
