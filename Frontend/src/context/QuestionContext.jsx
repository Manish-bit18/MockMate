import { createContext, useState, useCallback } from 'react'
import { questionService } from '../services/questionService'

export const QuestionContext = createContext(null)

export function QuestionProvider({ children }) {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const generateQuestions = useCallback(async (data) => {
    setLoading(true)
    setError(null)
    try {
      const response = await questionService.generate(data)
      const generated = response.data.data
      setQuestions(generated)
      return { success: true, questions: generated }
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to generate questions.'
      setError(message)
      return { success: false, message }
    } finally {
      setLoading(false)
    }
  }, [])

  const clearQuestions = useCallback(() => {
    setQuestions([])
    setError(null)
  }, [])

  const value = {
    questions,
    loading,
    error,
    generateQuestions,
    clearQuestions,
  }

  return (
    <QuestionContext.Provider value={value}>{children}</QuestionContext.Provider>
  )
}
