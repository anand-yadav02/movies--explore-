import { useState, useEffect } from 'react'
import useFetchMovies from '../hooks/useFetchMovies'
import MovieGrid from '../components/MovieGrid'
import CategoryTabs from '../components/CategoryTabs'
import SearchBar from '../components/SearchBar'
import Spinner from '../components/Spinner'

export default function Home() {
  const [category, setCategory] = useState('popular')
  const [page, setPage] = useState(1)
  const [movies, setMovies] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [searchTerm, setSearchTerm] = useState('') // 👈 actual trigger

  const { data, loading, error } = useFetchMovies(category, page, searchTerm)

  //  When data changes, update movies list
  useEffect(() => {
    if (data?.results) {
      if (page === 1) {
        setMovies(data.results)
      } else {
        setMovies((prev) => [...prev, ...data.results])
      }
    }
  }, [data])

  //Reset page when category or new search triggered
  useEffect(() => {
    setPage(1)
  }, [category, searchTerm])

  function loadMore() {
    setPage((prev) => prev + 1)
  }

  // NEW: Handle search submit event
  const handleSearch = (e) => {
    e.preventDefault()
    setSearchTerm(searchQuery.trim()) // trigger API call
  }

  return (
    <div className="p-4">
      {/* SearchBar Component */}
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        onSubmit={handleSearch} // 👈 new prop
      />

      {/* Category Tabs */}
      <CategoryTabs current={category} onChange={(cat) => {
        setCategory(cat)
        setSearchTerm('') // reset search when tab changes
        setSearchQuery('')
      }} />

      {/* Loading/Error/Data */}
      {loading && page === 1 ? (
        <Spinner />
      ) : error ? (
        <div className="text-center py-12 text-red-500">{error}</div>
      ) : (
        <>
          <MovieGrid movies={movies} />
          {data?.results?.length > 0 && (
            <div className="text-center mt-8">
              <button
                onClick={loadMore}
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition disabled:opacity-50"
              >
                {loading ? 'Loading...' : 'Load More'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
