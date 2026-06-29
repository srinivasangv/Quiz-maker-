import { useState, useEffect, useCallback } from 'react'
import QuizCard from '../components/QuizCard'
import Loader from '../components/Loader'
import api from '../services/api'

const CATEGORIES = ['All', 'General', 'Science', 'Technology', 'History', 'Sports', 'Entertainment', 'Geography', 'Mathematics', 'Other']
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard']

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([])
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')
  const [page, setPage] = useState(1)

  const fetchQuizzes = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page, limit: 9 })
      if (search) params.set('search', search)
      if (category !== 'All') params.set('category', category)
      if (difficulty !== 'All') params.set('difficulty', difficulty)

      const res = await api.get(`/quizzes?${params}`)
      setQuizzes(res.data.quizzes)
      setPagination(res.data.pagination)
    } catch {
      setQuizzes([])
    } finally {
      setLoading(false)
    }
  }, [search, category, difficulty, page])

  useEffect(() => {
    const timer = setTimeout(fetchQuizzes, 300)
    return () => clearTimeout(timer)
  }, [fetchQuizzes])

  const handleSearch = (e) => {
    setSearch(e.target.value)
    setPage(1)
  }

  const handleCategory = (cat) => {
    setCategory(cat)
    setPage(1)
  }

  const handleDifficulty = (dif) => {
    setDifficulty(dif)
    setPage(1)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-1">Browse Quizzes</h1>
        <p className="text-slate-500">{pagination.total} quizzes available</p>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-8">
        <div className="relative mb-5">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search quizzes..."
            className="input-field pl-11"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Category</p>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategory(cat)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                    category === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="ml-auto">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Difficulty</p>
            <div className="flex gap-1.5">
              {DIFFICULTIES.map((dif) => (
                <button
                  key={dif}
                  onClick={() => handleDifficulty(dif)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                    difficulty === dif
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {dif}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <Loader text="Finding quizzes..." />
      ) : quizzes.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="font-semibold text-slate-700 mb-1">No quizzes found</h3>
          <p className="text-slate-500 text-sm">Try adjusting your filters or search term</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {quizzes.map((quiz) => <QuizCard key={quiz._id} quiz={quiz} />)}
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex justify-center items-center gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="btn-secondary px-4 py-2 text-sm disabled:opacity-40"
              >
                ← Prev
              </button>
              <div className="flex gap-1">
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-9 h-9 rounded-xl text-sm font-medium transition-colors ${
                      page === p ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button
                disabled={page === pagination.pages}
                onClick={() => setPage((p) => p + 1)}
                className="btn-secondary px-4 py-2 text-sm disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
