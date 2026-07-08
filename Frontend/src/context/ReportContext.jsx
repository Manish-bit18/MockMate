import { createContext, useState, useCallback } from 'react'
import { reportService } from '../services/reportService'

export const ReportContext = createContext(null)

export function ReportProvider({ children }) {
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchReport = useCallback(async (id) => {
    setLoading(true)
    setError(null)
    try {
      const response = await reportService.getById(id)
      setReport(response.data.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch report.')
    } finally {
      setLoading(false)
    }
  }, [])

  const clearReport = useCallback(() => {
    setReport(null)
    setError(null)
  }, [])

  const value = {
    report,
    loading,
    error,
    fetchReport,
    clearReport,
  }

  return (
    <ReportContext.Provider value={value}>{children}</ReportContext.Provider>
  )
}
