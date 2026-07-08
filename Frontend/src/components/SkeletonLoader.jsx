export default function SkeletonLoader({ type = 'card', count = 1 }) {
  const skeletons = Array.from({ length: count }, (_, i) => i)

  if (type === 'card') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skeletons.map((i) => (
          <div key={i} className="card p-6 animate-pulse">
            <div className="h-4 bg-dark-700 rounded w-3/4 mb-4" />
            <div className="h-3 bg-dark-700 rounded w-1/2 mb-3" />
            <div className="h-3 bg-dark-700 rounded w-2/3 mb-6" />
            <div className="h-8 bg-dark-700 rounded w-full" />
          </div>
        ))}
      </div>
    )
  }

  if (type === 'list') {
    return (
      <div className="space-y-4">
        {skeletons.map((i) => (
          <div key={i} className="card p-4 animate-pulse flex items-center space-x-4">
            <div className="w-12 h-12 bg-dark-700 rounded-xl" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-dark-700 rounded w-1/3" />
              <div className="h-3 bg-dark-700 rounded w-1/2" />
            </div>
            <div className="w-20 h-8 bg-dark-700 rounded-lg" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4 animate-pulse">
      {skeletons.map((i) => (
        <div key={i} className="h-24 bg-dark-800 rounded-2xl" />
      ))}
    </div>
  )
}
