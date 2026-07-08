import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiSparkles, HiCollection } from 'react-icons/hi'
import { useQuestion } from '../hooks/useQuestion'
import { ROLES, EXPERIENCE_LEVELS, TECH_STACKS } from '../utils/constants'
import QuestionCard from '../components/QuestionCard'
import Toast from '../components/Toast'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import Pagination from '../components/Pagination'

const ITEMS_PER_PAGE = 5

export default function PracticeQuestions() {
  const { questions, loading, generateQuestions, clearQuestions } = useQuestion()
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' })
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState({
    role: '',
    experience: '',
    technology: '',
  })

  const totalPages = Math.ceil(questions.length / ITEMS_PER_PAGE)
  const paginatedQuestions = questions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  function handleFilterChange(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  async function handleGenerate(e) {
    e.preventDefault()
    if (!filters.role || !filters.experience || !filters.technology) {
      setToast({ show: true, message: 'Please select all filter options.', type: 'error' })
      return
    }
    setCurrentPage(1)
    await generateQuestions(filters)
  }

  return (
    <div className="space-y-8">
      <Toast
        isVisible={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">Practice Questions</h1>
        <p className="text-dark-400 text-sm mt-1">
          Generate practice questions for your target role
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-6"
      >
        <form onSubmit={handleGenerate} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-dark-300 mb-1.5">Role</label>
            <select name="role" value={filters.role} onChange={handleFilterChange} className="input-field">
              <option value="">Select Role</option>
              {ROLES.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-dark-300 mb-1.5">Experience</label>
            <select name="experience" value={filters.experience} onChange={handleFilterChange} className="input-field">
              <option value="">Select Level</option>
              {EXPERIENCE_LEVELS.map((exp) => (
                <option key={exp.value} value={exp.value}>{exp.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-dark-300 mb-1.5">Technology</label>
            <select name="technology" value={filters.technology} onChange={handleFilterChange} className="input-field">
              <option value="">Select Tech</option>
              {TECH_STACKS.map((tech) => (
                <option key={tech} value={tech}>{tech}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <Loader size="sm" text="" />
              ) : (
                <>
                  <HiSparkles className="w-4 h-4" />
                  <span>Generate</span>
                </>
              )}
            </button>
          </div>
        </form>
        {questions.length > 0 && (
          <div className="mt-4 flex justify-end">
            <button
              onClick={clearQuestions}
              className="text-xs text-dark-400 hover:text-dark-200 transition-colors"
            >
              Clear questions
            </button>
          </div>
        )}
      </motion.div>

      {/* Questions List */}
      {loading ? (
        <Loader text="Generating questions..." />
      ) : questions.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-dark-400">
              {questions.length} question{questions.length !== 1 ? 's' : ''} generated
            </p>
          </div>
          <div className="space-y-4">
            {paginatedQuestions.map((q, i) => (
              <QuestionCard
                key={q._id || i}
                question={q}
                index={(currentPage - 1) * ITEMS_PER_PAGE + i}
              />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </motion.div>
      ) : (
        <EmptyState
          icon={HiCollection}
          title="Generate Questions"
          description="Select your role, experience, and technology to generate practice questions."
        />
      )}
    </div>
  )
}
