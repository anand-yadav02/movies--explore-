import { useEffect, useState } from 'react'
import { fetchMovies, searchMovies } from '../api/tmdb'

export default function useFetchMovies(category, page = 1, query = '') {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const fn = query ? searchMovies : fetchMovies
    fn(query || category, page)
      .then((res) => {
        setData(res)
      })
      .catch(() => setError('Failed to load movies'))
      .finally(() => setLoading(false))
  }, [category, page, query])

  return { data, loading, error }
}
