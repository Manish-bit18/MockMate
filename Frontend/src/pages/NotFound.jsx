import ErrorPage from '../components/ErrorPage'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900">
      <ErrorPage status={404} />
    </div>
  )
}
