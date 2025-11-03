import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { IMG } from '../api/tmdb'

export default function MovieCard({ movie }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites()
  const fav = isFavorite(movie.id)

  function toggleFav(e) {
    e.preventDefault()
    e.stopPropagation()
    fav ? removeFavorite(movie.id) : addFavorite(movie)
  }

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="relative bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition overflow-hidden"
    >
      <div className="relative">
        <img
          src={IMG(movie.poster_path, 'w500')}
          alt={movie.title}
          className="w-full h-80 object-cover"
        />
        {/* ❤️ Heart Button – fixed position */}
        <button
          onClick={toggleFav}
          className="absolute top-2 right-2 p-2 bg-black/40 hover:bg-black/70 backdrop-blur-md rounded-full transition"
        >
          <span className={`${fav ? 'text-red-500' : 'text-white'} text-lg`}>
            {fav ? '❤️' : '🤍'}
          </span>
        </button>
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
          {movie.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {movie.release_date?.slice(0, 4) || 'N/A'}
        </p>
        <p className="text-sm text-yellow-500 mt-1">⭐ {movie.vote_average}</p>
      </div>
    </Link>
  )
}
