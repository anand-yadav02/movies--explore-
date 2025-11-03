import { useParams, useNavigate, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getMovieDetails, IMG } from '../api/tmdb'
import { useFavorites } from '../context/FavoritesContext'
import MovieCard from '../components/MovieCard'

export default function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadMovie() {
      try {
        setLoading(true)
        const data = await getMovieDetails(id)
        setMovie(data)
      } catch (err) {
        setError('Failed to load movie details.')
      } finally {
        setLoading(false)
      }
    }
    loadMovie()
  }, [id])

  if (loading)
    return (
      <div className="text-center py-20 text-gray-600 dark:text-gray-300">
        Loading...
      </div>
    )

  if (error)
    return (
      <div className="text-center py-20 text-red-500">{error}</div>
    )

  if (!movie) return null

  const favorite = isFavorite(movie.id)

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/*  Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 mb-6 bg-gray-200 dark:bg-gray-700 dark:text-gray-200 text-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition"
      >
        ← Back
      </button>

      {/* Movie Info */}
      <div className="flex flex-col md:flex-row gap-8">
        {movie.poster_path ? (
          <img
            src={IMG(movie.poster_path, 'w500')}
            alt={movie.title}
            className="w-64 rounded-lg shadow-lg object-cover"
          />
        ) : (
          <div className="w-64 h-96 bg-gray-300 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 rounded-lg">
            No Image
          </div>
        )}

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {movie.title}
          </h1>
          {movie.tagline && (
            <p className="italic text-gray-600 dark:text-gray-400 mb-2">
              {movie.tagline}
            </p>
          )}

          <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
            {movie.release_date} • {movie.runtime} min • ⭐ {movie.vote_average}
          </p>

          {movie.genres?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-800 dark:text-gray-200 text-sm rounded-md"
                >
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
            Overview
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            {movie.overview || 'No overview available.'}
          </p>

          <button
            onClick={() =>
              favorite ? removeFavorite(movie.id) : addFavorite(movie)
            }
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition"
          >
            {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        </div>
      </div>

      {/*  Similar Movies Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Similar Movies
        </h2>

        {movie.similar?.results?.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {movie.similar.results.map((m) => (
              <Link key={m.id} to={`/movie/${m.id}`}>
                <MovieCard movie={m} />
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center mt-6">
            No similar movies found.
          </p>
        )}
      </div>
    </div>
  )
}
