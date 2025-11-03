import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <header className="flex items-center justify-between p-4 shadow bg-white dark:bg-gray-900 dark:text-white transition">
      <Link to="/" className="text-2xl font-bold tracking-wide">
        🎬 Movie Explorer
      </Link>

      <nav className="flex items-center gap-4">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/favorites" className="hover:underline">
          Favorites
        </Link>

        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded text-sm transition"
        >
          {dark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </nav>
    </header>
  )
}
