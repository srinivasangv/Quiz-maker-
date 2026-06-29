import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Loader from '../components/Loader'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/user/dashboard')
      setData(res.data)
    } catch {
      toast.error('Failed to load dashboard')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchDashboard() }, [])

  const handleDelete = async (quizId, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return
    setDeletingId(quizId)
    try {
      await api.delete(`/quizzes/${quizId}`)
      toast.success('Quiz deleted')
      fetchDashboard()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete quiz')
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) return <Loader text="Loading dashboard..." />

  const { stats, createdQuizzes, attemptedQuizzes } = data || {}

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Welcome back, <span className="font-semibold text-slate-700">{user?.name}</span></p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        {[
          { label: 'Quizzes Created', value: stats?.totalQuizzesCreated ?? 0, icon: '✏️', color: 'blue' },
          { label: 'Quizzes Attempted', value: stats?.totalQuizzesAttempted ?? 0, icon: '🎯', color: 'purple' },
          { label: 'Average Score', value: `${stats?.averageScore ?? 0}%`, icon: '📊', color: 'green' },
        ].map(({ label, value, icon }) => (
          <div key={label} className="card text-center">
            <div className="text-3xl mb-2">{icon}</div>
            <div className="text-3xl font-extrabold text-slate-900">{value}</div>
            <div className="text-sm text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Created Quizzes */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900">My Quizzes</h2>
          <Link to="/create" className="btn-primary text-sm px-4 py-2">+ New Quiz</Link>
        </div>

        {createdQuizzes?.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-4xl mb-3">📝</div>
            <h3 className="font-semibold text-slate-700 mb-1">No quizzes yet</h3>
            <p className="text-slate-500 text-sm mb-4">Create your first quiz and share it</p>
            <Link to="/create" className="btn-primary text-sm">Create Quiz</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {createdQuizzes.map((quiz) => (
              <div key={quiz._id} className="card flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-900 truncate">{quiz.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-1">
                    <span className="text-xs text-slate-500">{quiz.questions.length} questions</span>
                    <span className="text-xs text-slate-300">•</span>
                    <span className="text-xs text-slate-500">{quiz.category}</span>
                    <span className="text-xs text-slate-300">•</span>
                    <span className="text-xs text-slate-500">{quiz.difficulty}</span>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Link to={`/quiz/${quiz._id}`} className="btn-secondary text-sm px-3 py-2">Preview</Link>
                  <Link to={`/edit/${quiz._id}`} className="btn-secondary text-sm px-3 py-2">Edit</Link>
                  <button
                    onClick={() => handleDelete(quiz._id, quiz.title)}
                    disabled={deletingId === quiz._id}
                    className="btn-danger text-sm px-3 py-2"
                  >
                    {deletingId === quiz._id ? '...' : 'Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Attempted Quizzes */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Quiz History</h2>
        {attemptedQuizzes?.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-4xl mb-3">🎮</div>
            <h3 className="font-semibold text-slate-700 mb-1">No quizzes attempted</h3>
            <p className="text-slate-500 text-sm mb-4">Take a quiz and see your scores here</p>
            <Link to="/quizzes" className="btn-primary text-sm">Browse Quizzes</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {attemptedQuizzes.map((attempt) => {
              const pct = attempt.percentage
              const scoreColor = pct >= 70 ? 'text-green-600' : pct >= 50 ? 'text-yellow-600' : 'text-red-500'
              return (
                <div key={attempt._id} className="card flex flex-wrap items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-900 truncate">
                      {attempt.quiz?.title || 'Deleted Quiz'}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {new Date(attempt.submittedAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-xl font-bold ${scoreColor}`}>{pct}%</span>
                    <p className="text-xs text-slate-500">{attempt.score}/{attempt.totalQuestions} correct</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
