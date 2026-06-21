import Link from 'next/link'
import { notFound } from 'next/navigation'
import moviesData from '../../../movies.json'
import { Movie } from '../../types/movie'

interface Props {
  params: { title: string }
}

export default function MovieDetail({ params }: Props) {
  const decodeTitle = decodeURIComponent(params.title)
  const movie: Movie | undefined = (moviesData.movies as Movie[]).find(
    (m) => m.title === decodeTitle
  )

  if (!movie) {
    notFound()
  }

  // 生成基于片名的伪随机颜色（与首页一致）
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
    <div className="min-h-screen bg-[#f5f5f7]">
      {/* Header */}
      <header className="relative z-10">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors font-medium px-4 py-2 rounded-xl hover:bg-slate-100"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回列表
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 pb-20">
        <div className="bg-white rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 overflow-hidden">
          {/* Banner with poster */}
          <div className="relative">
            <div className={`h-64 bg-gradient-to-br ${getPosterGradient(movie.title)} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.1),_transparent_70%)]" />

              {/* Large initials watermark */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl font-black text-white/10 select-none tracking-widest">
                  {getPosterInitials(movie.title)}
                </span>
              </div>

              {/* Rating */}
              <div className="absolute top-6 right-6 rating-badge px-4 py-2 rounded-xl text-white text-2xl font-bold shadow-xl shadow-orange-500/30">
                {movie.rating}
              </div>

              {/* Movie info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
                  {movie.title}
                </h1>
                <p className="text-white/70 text-lg">{movie.director.name}</p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="px-8 py-8">
            {/* Meta Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
              {[
                { label: '年份', value: movie.year },
                { label: '时长', value: `${movie.duration} 分钟` },
                { label: '导演', value: movie.director.name },
                { label: '地区', value: movie.region.join(' / ') },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-slate-50 rounded-2xl p-4 border border-slate-100"
                >
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-base font-bold text-slate-800">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Genre Tags */}
            <div className="mb-8">
              <h3 className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-3">
                类型
              </h3>
              <div className="flex flex-wrap gap-2">
                {movie.genre.map((g) => (
                  <span
                    key={g}
                    className="px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 text-sm font-semibold rounded-xl border border-blue-100"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-3">
                剧情简介
              </h3>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <p className="text-slate-600 leading-relaxed text-lg">
                  {movie.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-400">
        <p>经典电影浏览 &middot; Classic Cinema</p>
      </footer>
    </div>
  )
}
