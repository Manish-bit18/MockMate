import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiClock,
  HiTrash,
  HiEye,
  HiOutlineExclamationCircle,
} from 'react-icons/hi'
import { historyService } from '../services/historyService'
import { formatDate, getScoreColor } from '../utils/helpers'
import Toast from '../components/Toast'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import SearchBar from '../components/SearchBar'
import Modal from '../components/Modal'

export default function InterviewHistory() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' })
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchHistory()
  }, [])

  async function fetchHistory() {
    setLoading(true)
    try {
      const response = await historyService.getAll()
      setHistory(response.data.history || response.data || [])
    } catch {
      setToast({ show: true, message: 'Failed to load history.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await historyService.delete(deleteTarget._id || deleteTarget.id)
      setHistory((prev) =>
        prev.filter((item) => (item._id || item.id) !== (deleteTarget._id || deleteTarget.id))
      )
      setToast({ show: true, message: 'Interview deleted.', type: 'success' })
    } catch {
      setToast({ show: true, message: 'Failed to delete.', type: 'error' })
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }

  const filteredHistory = history.filter((item) => {
    const role = (item.role || '').toLowerCase()
    const type = (item.type || '').toLowerCase()
    const query = search.toLowerCase()
    return role.includes(query) || type.includes(query)
  })

  return (
    <div className="space-y-6">
      <Toast
        isVisible={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-white">Interview History</h1>
          <p className="text-dark-400 text-sm mt-1">
            View your past interviews and performance
          </p>
        </div>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by role or type..."
        />
      </motion.div>

      {loading ? (
        <Loader text="Loading history..." />
      ) : filteredHistory.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-3"
        >
          {filteredHistory.map((item, idx) => (
            <motion.div
              key={item._id || item.id || idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-dark-600 transition-all duration-200"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-white">
                  {item.role || 'Interview'}
                </h3>
                <div className="flex items-center space-x-3 text-xs text-dark-400 mt-1">
                  <span>{item.type || 'Technical'}</span>
                  <span>&middot;</span>
                  <span className="flex items-center space-x-1">
                    <HiClock className="w-3.5 h-3.5" />
                    <span>{formatDate(item.createdAt || item.date)}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-4 w-full sm:w-auto">
                {item.score !== undefined && (
                  <span className={`text-lg font-bold ${getScoreColor(item.score)}`}>
                    {item.score}%
                  </span>
                )}

                <div className="flex items-center space-x-2">
                  <Link
                    to={`/report/${item._id || item.id}`}
                    className="p-2 text-dark-400 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-all duration-200"
                    title="View Report"
                  >
                    <HiEye className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="p-2 text-dark-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-200"
                    title="Delete"
                  >
                    <HiTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <EmptyState
          icon={HiClock}
          title={search ? 'No matching interviews' : 'No interviews yet'}
          description={
            search
              ? 'Try a different search term.'
              : 'Complete your first mock interview to see it here.'
          }
          actionLabel={!search ? 'Start Interview' : undefined}
          actionTo={!search ? '/generate' : undefined}
        />
      )}

      {/* Delete Confirmation */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Interview"
      >
        <div className="flex items-start space-x-3 mb-4">
          <HiOutlineExclamationCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-dark-300">
            Are you sure you want to delete this interview? This action cannot be undone.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setDeleteTarget(null)}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="btn-danger flex-1"
          >
            {deleting ? <Loader size="sm" text="" /> : 'Delete'}
          </button>
        </div>
      </Modal>
    </div>
  )
}
