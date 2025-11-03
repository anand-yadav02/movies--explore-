import { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard'
import { useFavorites } from '../context/FavoritesContext'
import Spinner from '../components/Spinner'

export default function Favorites() {
  const { favorites } = useFavorites()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [localFavs, setLocalFavs] = useState([])

  useEffect(() => {
    // Read favorites safely from context/localStorage
    try {
      setLoading(true)
      // favorites comes from context; copy it to local state
      setLocalFavs(favorites || [])
    } catch (err) {
      console.error('Error reading favorites:', err)
      setError('Could not load favorites. Please refresh.')
    } finally {
      setLoading(false)
    }
  }, [favorites])

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <p className="text-red-500 mb-4">{error}</p>
        <button onClick={() => window.location.reload()} className="px-4 py-2 bg-indigo-600 text-white rounded">
          Reload
        </button>
      </div>
    )
  }

  if (!localFavs || localFavs.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No favorites yet — add some movies ❤️
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-6 mt-4">Your Favorite Movies</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {localFavs.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}
