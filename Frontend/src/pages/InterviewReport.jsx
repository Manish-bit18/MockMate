import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiArrowLeft,
  HiChartBar,
  HiCheckCircle,
  HiXCircle,
  HiLightBulb,
  HiTrendingUp,
} from 'react-icons/hi'
import { HiExclamationTriangle } from 'react-icons/hi2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
} from 'chart.js'
import { Radar } from 'react-chartjs-2'
import { useReport } from '../hooks/useReport'
import ScoreCard from '../components/ScoreCard'
import Loader from '../components/Loader'
import ErrorPage from '../components/ErrorPage'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler
)

export default function InterviewReport() {
  const { id } = useParams()
  const { report, loading, error, fetchReport } = useReport()

  useEffect(() => {
    if (id) fetchReport(id)
  }, [id, fetchReport])

  if (loading) return <Loader text="Loading report..." />
  if (error) return <ErrorPage status={500} message={error} onRetry={() => fetchReport(id)} />
  if (!report) return <Loader text="Preparing report..." />

  const overallScore = report.score || report.overallScore || 0
  const questionScores = report.questionScores || report.questions || []
  const strengths = report.strengths || report.strongAreas || []
  const weaknesses = report.weaknesses || report.weakAreas || []
  const suggestedAnswers = report.suggestedAnswers || []
  const missingTopics = report.missingTopics || []
  const feedback = report.feedback || report.aiFeedback || ''

  const radarData = {
    labels: (report.categories || ['Problem Solving', 'Technical Knowledge', 'Communication', 'System Design', 'Data Structures']),
    datasets: [
      {
        label: 'Performance',
        data: (report.categoryScores || [80, 65, 90, 55, 75]),
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(99, 102, 241, 1)',
        pointBorderColor: '#fff',
      },
    ],
  }

  const radarOptions = {
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
        ticks: {
          stepSize: 20,
          color: '#94a3b8',
          backdropColor: 'transparent',
        },
        pointLabels: {
          color: '#cbd5e1',
          font: { size: 11 },
        },
      },
    },
    plugins: {
      legend: { display: false },
    },
    maintainAspectRatio: false,
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back Button */}
      <Link
        to="/dashboard"
        className="inline-flex items-center space-x-2 text-sm text-dark-400 hover:text-white transition-colors"
      >
        <HiArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 bg-gradient-to-br from-primary-500/10 via-purple-500/10 to-pink-500/10 border-primary-500/20"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-bold text-white mb-1">
              {report.role || 'Interview'} Report
            </h1>
            <p className="text-dark-400 text-sm">
              {report.type || 'Technical'} &middot; {report.experience || 'Mid'} Level
            </p>
          </div>
          <ScoreCard label="Overall Score" score={overallScore} size="lg" />
        </div>
      </motion.div>

      {/* Score Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <ScoreCard
          label="Technical"
          score={report.technicalScore || 75}
          size="sm"
        />
        <ScoreCard
          label="Communication"
          score={report.communicationScore || 80}
          size="sm"
        />
        <ScoreCard
          label="Problem Solving"
          score={report.problemSolvingScore || 70}
          size="sm"
        />
        <ScoreCard
          label="Confidence"
          score={report.confidenceScore || 85}
          size="sm"
        />
      </div>

      {/* Radar Chart & Strengths/Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card p-6"
        >
          <h2 className="text-lg font-semibold text-white mb-4">Performance Overview</h2>
          <div className="h-64">
            <Radar data={radarData} options={radarOptions} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          {strengths.length > 0 && (
            <div className="card p-5">
              <div className="flex items-center space-x-2 mb-3">
                <HiCheckCircle className="w-5 h-5 text-green-400" />
                <h3 className="font-semibold text-white">Strengths</h3>
              </div>
              <ul className="space-y-2">
                {strengths.map((s, i) => (
                  <li key={i} className="flex items-start space-x-2 text-sm text-dark-300">
                    <span className="text-green-400 mt-0.5">•</span>
                    <span>{typeof s === 'string' ? s : s.name || s.area}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {weaknesses.length > 0 && (
            <div className="card p-5">
              <div className="flex items-center space-x-2 mb-3">
                <HiXCircle className="w-5 h-5 text-red-400" />
                <h3 className="font-semibold text-white">Weaknesses</h3>
              </div>
              <ul className="space-y-2">
                {weaknesses.map((w, i) => (
                  <li key={i} className="flex items-start space-x-2 text-sm text-dark-300">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>{typeof w === 'string' ? w : w.name || w.area}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </div>

      {/* AI Feedback */}
      {feedback && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <HiLightBulb className="w-5 h-5 text-yellow-400" />
            <h2 className="text-lg font-semibold text-white">AI Feedback</h2>
          </div>
          <p className="text-dark-300 text-sm leading-relaxed">{feedback}</p>
        </motion.div>
      )}

      {/* Suggested Answers */}
      {suggestedAnswers.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <HiTrendingUp className="w-5 h-5 text-primary-400" />
            <h2 className="text-lg font-semibold text-white">Suggested Answers</h2>
          </div>
          <div className="space-y-4">
            {suggestedAnswers.map((sa, i) => (
              <div key={i} className="p-4 bg-dark-800 rounded-xl border border-dark-700">
                <p className="text-sm font-medium text-dark-200 mb-2">
                  Q{sa.questionIndex !== undefined ? sa.questionIndex + 1 : i + 1}: {sa.question || ''}
                </p>
                <p className="text-sm text-dark-400">
                  <span className="text-green-400 font-medium">Suggested: </span>
                  {sa.answer || sa.suggestedAnswer || ''}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Missing Topics */}
      {missingTopics.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <HiExclamationTriangle className="w-5 h-5 text-orange-400" />
            <h2 className="text-lg font-semibold text-white">Topics to Improve</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {missingTopics.map((topic, i) => (
              <span
                key={i}
                className="px-3 py-1.5 text-xs font-medium bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-xl"
              >
                {typeof topic === 'string' ? topic : topic.name || topic.topic}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Question-wise Scores */}
      {questionScores.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <HiChartBar className="w-5 h-5 text-primary-400" />
            <h2 className="text-lg font-semibold text-white">Question-wise Scores</h2>
          </div>
          <div className="space-y-3">
            {questionScores.map((qs, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 bg-dark-800 rounded-xl border border-dark-700"
              >
                <div className="flex-1 mr-4">
                  <p className="text-sm text-dark-200">
                    Q{i + 1}: {qs.question || qs.text || ''}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-dark-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        (qs.score || qs.marks || 0) >= 80
                          ? 'bg-green-500'
                          : (qs.score || qs.marks || 0) >= 60
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${qs.score || qs.marks || 0}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-dark-200 w-10 text-right">
                    {qs.score || qs.marks || 0}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
