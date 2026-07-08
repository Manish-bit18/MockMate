import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import AuthLayout from '../layouts/AuthLayout'
import Loader from '../components/Loader'
import { useAuth } from '../hooks/useAuth'

const Home = lazy(() => import('../pages/Home'))
const Login = lazy(() => import('../pages/Login'))
const Register = lazy(() => import('../pages/Register'))
const Dashboard = lazy(() => import('../pages/Dashboard'))
const GenerateInterview = lazy(() => import('../pages/GenerateInterview'))
const InterviewRoom = lazy(() => import('../pages/InterviewRoom'))
const InterviewReport = lazy(() => import('../pages/InterviewReport'))
const PracticeQuestions = lazy(() => import('../pages/PracticeQuestions'))
const InterviewHistory = lazy(() => import('../pages/InterviewHistory'))
const Profile = lazy(() => import('../pages/Profile'))
const Settings = lazy(() => import('../pages/Settings'))
const NotFound = lazy(() => import('../pages/NotFound'))

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) return <Loader text="Checking authentication..." />
  if (!isAuthenticated) return <Navigate to="/login" replace />

  return children
}

function PublicRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) return <Loader text="Loading..." />
  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  return children
}

function SuspenseWrapper({ children }) {
  return (
    <Suspense fallback={<Loader text="Loading page..." />}>
      {children}
    </Suspense>
  )
}

export default function AppRouter() {
  return (
    <Routes>
      {/* Home Page */}
      <Route
        path="/"
        element={
          <SuspenseWrapper>
            <Home />
          </SuspenseWrapper>
        }
      />

      {/* Auth Routes */}
      <Route
        path="/"
        element={
          <PublicRoute>
            <AuthLayout />
          </PublicRoute>
        }
      >
        <Route
          path="login"
          element={
            <SuspenseWrapper>
              <Login />
            </SuspenseWrapper>
          }
        />
        <Route
          path="register"
          element={
            <SuspenseWrapper>
              <Register />
            </SuspenseWrapper>
          }
        />
      </Route>

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="dashboard"
          element={
            <SuspenseWrapper>
              <Dashboard />
            </SuspenseWrapper>
          }
        />
        <Route
          path="generate"
          element={
            <SuspenseWrapper>
              <GenerateInterview />
            </SuspenseWrapper>
          }
        />
        <Route
          path="interview/:id"
          element={
            <SuspenseWrapper>
              <InterviewRoom />
            </SuspenseWrapper>
          }
        />
        <Route
          path="report/:id"
          element={
            <SuspenseWrapper>
              <InterviewReport />
            </SuspenseWrapper>
          }
        />
        <Route
          path="practice"
          element={
            <SuspenseWrapper>
              <PracticeQuestions />
            </SuspenseWrapper>
          }
        />
        <Route
          path="history"
          element={
            <SuspenseWrapper>
              <InterviewHistory />
            </SuspenseWrapper>
          }
        />
        <Route
          path="profile"
          element={
            <SuspenseWrapper>
              <Profile />
            </SuspenseWrapper>
          }
        />
        <Route
          path="settings"
          element={
            <SuspenseWrapper>
              <Settings />
            </SuspenseWrapper>
          }
        />
      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={
          <SuspenseWrapper>
            <NotFound />
          </SuspenseWrapper>
        }
      />
    </Routes>
  )
}
