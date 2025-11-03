import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE = 'https://api.themoviedb.org/3'
export const IMG = (path, size = 'w500') =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null

const client = axios.create({
  baseURL: BASE,
  params: { api_key: API_KEY }
})

// Fetch categories: popular, top_rated, upcoming
export async function fetchMovies(category = 'popular', page = 1) {
  const url = `/movie/${category}`
  const { data } = await client.get(url, { params: { page } })
  return data
}

// Search movies
export async function searchMovies(query, page = 1) {
  const { data } = await client.get('/search/movie', {
    params: { query, page, include_adult: false }
  })
  return data
}

// Get single movie details (with videos + similar movies)
export async function getMovieDetails(id) {
  const { data } = await client.get(`/movie/${id}`, {
    params: { append_to_response: 'videos,similar' }
  })
  return data
}

// Get similar movies separately
export async function getSimilarMovies(id, page = 1) {
  const { data } = await client.get(`/movie/${id}/similar`, {
    params: { page }
  })
  return data.results
}
