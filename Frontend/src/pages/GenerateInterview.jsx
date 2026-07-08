import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiBriefcase,
  HiAcademicCap,
  HiCog,
  HiDocumentText,
  HiSparkles,
  HiArrowRight,
} from 'react-icons/hi'
import { useInterview } from '../hooks/useInterview'
import {
  ROLES,
  EXPERIENCE_LEVELS,
  TECH_STACKS,
  DIFFICULTIES,
  INTERVIEW_TYPES,
  QUESTION_COUNTS,
} from '../utils/constants'
import Toast from '../components/Toast'
import Loader from '../components/Loader'

export default function GenerateInterview() {
  const navigate = useNavigate()
  const { generateInterview, loading } = useInterview()
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' })
  const [formData, setFormData] = useState({
    role: '',
    experience: '',
    techStack: [],
    difficulty: 'medium',
    type: 'technical',
    questionsCount: 10,
  })

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  function toggleTechStack(tech) {
    setFormData((prev) => ({
      ...prev,
      techStack: prev.techStack.includes(tech)
        ? prev.techStack.filter((t) => t !== tech)
        : [...prev.techStack, tech],
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!formData.role || !formData.experience || formData.techStack.length === 0) {
      setToast({ show: true, message: 'Please fill in all required fields.', type: 'error' })
      return
    }

    const result = await generateInterview(formData)
    if (result.success) {
      navigate(`/interview/${result.interview._id || result.interview.id}`)
    } else {
      setToast({ show: true, message: result.message, type: 'error' })
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Toast
        isVisible={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-white">Generate Interview</h1>
        <p className="text-dark-400 text-sm mt-1">
          Configure your mock interview settings
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit}
        className="card p-6 space-y-6"
      >
        {/* Role & Experience */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">
              Target Role <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <HiBriefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="input-field pl-11 appearance-none"
              >
                <option value="">Select Role</option>
                {ROLES.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">
              Experience Level <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <HiAcademicCap className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="input-field pl-11 appearance-none"
              >
                <option value="">Select Experience</option>
                {EXPERIENCE_LEVELS.map((exp) => (
                  <option key={exp.value} value={exp.value}>{exp.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <label className="block text-sm font-medium text-dark-200 mb-2">
            Tech Stack <span className="text-red-400">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {TECH_STACKS.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => toggleTechStack(tech)}
                className={`px-3 py-1.5 text-xs font-medium rounded-xl border transition-all duration-200 ${
                  formData.techStack.includes(tech)
                    ? 'bg-primary-500/10 border-primary-500/30 text-primary-400'
                    : 'bg-dark-800 border-dark-600 text-dark-300 hover:border-dark-500'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty & Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">
              Difficulty
            </label>
            <div className="relative">
              <HiCog className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="input-field pl-11 appearance-none"
              >
                {DIFFICULTIES.map((diff) => (
                  <option key={diff.value} value={diff.value}>{diff.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-200 mb-2">
              Interview Type
            </label>
            <div className="relative">
              <HiDocumentText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="input-field pl-11 appearance-none"
              >
                {INTERVIEW_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Question Count */}
        <div>
          <label className="block text-sm font-medium text-dark-200 mb-2">
            Number of Questions
          </label>
          <div className="flex flex-wrap gap-2">
            {QUESTION_COUNTS.map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setFormData({ ...formData, questionsCount: count })}
                className={`px-4 py-2 text-sm font-medium rounded-xl border transition-all duration-200 ${
                  formData.questionsCount === count
                    ? 'bg-primary-500/10 border-primary-500/30 text-primary-400'
                    : 'bg-dark-800 border-dark-600 text-dark-300 hover:border-dark-500'
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3 flex items-center justify-center space-x-2 group"
        >
          {loading ? (
            <Loader size="sm" text="" />
          ) : (
            <>
              <HiSparkles className="w-5 h-5" />
              <span>Generate Interview</span>
              <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </motion.form>
    </div>
  )
}
