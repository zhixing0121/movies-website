'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import moviesData from '../movies.json'
import { Movie } from './types/movie'

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const movies: Movie[] = moviesData.movies

  const filteredMovies = useMemo(() => {
    if (!searchTerm.trim()) return movies
    const term = searchTerm.toLowerCase()
    return movies.filter((movie) => {
      const titleMatch = movie.title.toLowerCase().includes(term)
      const directorMatch = movie.director.name.toLowerCase().includes(term)
      const genreMatch = movie.genre.some((g) => g.toLowerCase().includes(term))
      return titleMatch || directorMatch || genreMatch
    })
  }, [movies, searchTerm])

  // 生成基于片名的伪随机颜色
  function getPosterGradient(title: string): string {
    const gradients = [
      'from-indigo-500 to-purple-600',
      'from-rose-500 to-orange-500',
      'from-cyan-500 to-blue-600',
      'from-emerald-500 to-teal-600',
      'from-fuchsia-500 to-pink-600',
      'from-amber-500 to-red-500',
      'from-sky-500 to-indigo-500',
      'from-lime-500 to-green-600',
    ]
    let hash = 0
    for (let i = 0; i < title.length; i++) hash = title.charCodeAt(i) + ((hash << 5) - hash)
    return gradients[Math.abs(hash) % gradients.length]
  }

  function getPosterInitials(title: string): string {
    return title.slice(0, 2)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(99,102,241,0.15),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(236,72,153,0.1),_transparent_50%)]" />

        <header className="relative z-10">
          <div className="max-w-6xl mx-auto px-6 py-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-tight">经典电影</h1>
                <p className="text-xs text-slate-400">Classic Cinema Collection</p>
              </div>
            </div>
          </div>
        </header>

        <div className="relative z-10 pb-20 pt-4">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              发现永恒的电影魅力
            </h2>
            <p className="text-slate-400 text-lg mb-10">
              收录 {movies.length} 部跨越时代的经典佳作
            </p>

            {/* Search */}
            <div className="relative max-w-lg mx-auto">
              <input
                type="text"
                placeholder="搜索片名、导演、类型..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input w-full px-6 py-4 pl-14 bg-white border border-white/30 rounded-2xl text-slate-800 placeholder-slate-400 text-base shadow-xl shadow-black/20"
              />
              <svg
                className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        {/* Stats Bar */}
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 px-6 py-4 mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">
              共 <span className="font-semibold text-slate-800">{filteredMovies.length}</span> 部电影
            </span>
            {searchTerm && (
              <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                {searchTerm}
              </span>
            )}
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
            </svg>
            按评分排序
          </div>
        </div>

        {/* Movie Grid */}
        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
            {filteredMovies.map((movie) => (
              <Link
                key={movie.title}
                href={`/movies/${encodeURIComponent(movie.title)}`}
                className="movie-card group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 block"
              >
                {/* Poster Area */}
                <div className={`h-40 bg-gradient-to-br ${getPosterGradient(movie.title)} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-5xl font-bold text-white/30 select-none">
                      {getPosterInitials(movie.title)}
                    </span>
                  </div>
                  {/* Rating on poster */}
                  <div className="absolute top-3 right-3 rating-badge px-2.5 py-1 rounded-lg text-white text-sm font-bold shadow-lg">
                    {movie.rating}
                  </div>
                  {/* Year on poster */}
                  <div className="absolute bottom-3 left-3 bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-lg text-white text-xs font-medium">
                    {movie.year}
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors mb-1">
                    {movie.title}
                  </h3>
                  <p className="text-sm text-slate-500 mb-3">{movie.director.name}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {movie.genre.map((g) => (
                      <span
                        key={g}
                        className="genre-tag px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded-lg font-medium cursor-default"
                      >
                        {g}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {movie.duration} 分钟
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {movie.region[0]}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 pb-32">
            <div className="w-20 h-20 mx-auto mb-6 bg-slate-100 rounded-2xl flex items-center justify-center">
              <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-600 mb-2">未找到匹配的电影</h3>
            <p className="text-sm text-slate-400">尝试更换关键词重新搜索</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-400">
        <p>经典电影浏览 &middot; Classic Cinema</p>
      </footer>
    </div>
  )
}
