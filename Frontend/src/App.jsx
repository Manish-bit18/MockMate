import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { InterviewProvider } from './context/InterviewContext'
import { ReportProvider } from './context/ReportContext'
import { QuestionProvider } from './context/QuestionContext'
import AppRouter from './routes/AppRouter'

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <InterviewProvider>
            <ReportProvider>
              <QuestionProvider>
                <AppRouter />
              </QuestionProvider>
            </ReportProvider>
          </InterviewProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
