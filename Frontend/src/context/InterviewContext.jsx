import { createContext, useState, useCallback } from 'react'
import { interviewService } from '../services/interviewService'

export const InterviewContext = createContext(null)

export function InterviewProvider({ children }) {
  const [interviews, setInterviews] = useState([])
  const [currentInterview, setCurrentInterview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchInterviews = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await interviewService.getAll()
      const responseData = response.data.data
      setInterviews(Array.isArray(responseData) ? responseData : [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch interviews.')
    } finally {
      setLoading(false)
    }
  }, [])

  const generateInterview = useCallback(async (data) => {
    setLoading(true)
    setError(null)
    try {
      const payload = {
        role: data.role,
        experience: data.experience,
        difficulty: data.difficulty,
        technologies: data.techStack,
        numberOfQuestions: data.questionsCount,
        interviewType: data.type,
      }
      const response = await interviewService.generate(payload)
      const interview = response.data.data
      setCurrentInterview(interview)
      return { success: true, interview }
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to generate interview.'
      setError(message)
      return { success: false, message }
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchInterviewById = useCallback(async (id) => {
    setLoading(true)
    setError(null)
    try {
      const response = await interviewService.getById(id)
      setCurrentInterview(response.data.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch interview.')
    } finally {
      setLoading(false)
    }
  }, [])

  const submitInterview = useCallback(async (id, data) => {
    setLoading(true)
    setError(null)
    try {
      const response = await interviewService.submit(id, data)
      return { success: true, data: response.data }
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to submit interview.'
      setError(message)
      return { success: false, message }
    } finally {
      setLoading(false)
    }
  }, [])

  const clearError = useCallback(() => setError(null), [])

  const value = {
    interviews,
    currentInterview,
    loading,
    error,
    fetchInterviews,
    generateInterview,
    fetchInterviewById,
    submitInterview,
    clearError,
  }

  return (
    <InterviewContext.Provider value={value}>{children}</InterviewContext.Provider>
  )
}
