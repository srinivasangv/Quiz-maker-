import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import QuizCard from '../components/QuizCard'
import Loader from '../components/Loader'
import api from '../services/api'

export default function Home() {
  const { isAuthenticated } = useAuth()
  const [recentQuizzes, setRecentQuizzes] = useState([])
  const [totalQuizzes, setTotalQuizzes] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/quizzes?limit=3')
      .then((res) => {
        setRecentQuizzes(res.data.quizzes)
        setTotalQuizzes(res.data.pagination.total)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-white/20">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            {totalQuizzes} quizzes available
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold mb-5 leading-tight tracking-tight">
            Build & Take<br />
            <span className="text-blue-200">Quizzes Instantly</span>
          </h1>
          <p className="text-blue-100 text-lg sm:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            Create engaging quizzes in minutes, challenge friends, and track your knowledge across any topic.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/create" className="bg-white text-blue-700 font-bold px-7 py-3.5 rounded-xl hover:bg-blue-50 transition shadow-lg hover:shadow-xl active:scale-95">
                  Create a Quiz
                </Link>
                <Link to="/quizzes" className="bg-white/10 backdrop-blur border border-white/30 text-white font-bold px-7 py-3.5 rounded-xl hover:bg-white/20 transition active:scale-95">
                  Browse Quizzes
                </Link>
              </>
            ) : (
              <>
                <Link to="/register" className="bg-white text-blue-700 font-bold px-7 py-3.5 rounded-xl hover:bg-blue-50 transition shadow-lg hover:shadow-xl active:scale-95">
                  Get Started Free
                </Link>
                <Link to="/quizzes" className="bg-white/10 backdrop-blur border border-white/30 text-white font-bold px-7 py-3.5 rounded-xl hover:bg-white/20 transition active:scale-95">
                  Browse Quizzes
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: 'Total Quizzes', value: totalQuizzes, icon: '📋' },
            { label: 'Questions Answered', value: '∞', icon: '✅' },
            { label: 'Categories', value: '9', icon: '🗂️' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl mb-1">{stat.icon}</div>
              <div className="text-3xl font-extrabold text-slate-900">{stat.value}</div>
              <div className="text-sm text-slate-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Quizzes */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Recently Added</h2>
            <p className="text-slate-500 mt-1 text-sm">Fresh quizzes from the community</p>
          </div>
          <Link to="/quizzes" className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
            View all →
          </Link>
        </div>

        {loading ? (
          <Loader text="Loading quizzes..." />
        ) : recentQuizzes.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="font-semibold text-slate-700 mb-1">No quizzes yet</h3>
            <p className="text-slate-500 text-sm mb-6">Be the first to create one!</p>
            {isAuthenticated
              ? <Link to="/create" className="btn-primary">Create Quiz</Link>
              : <Link to="/register" className="btn-primary">Get Started</Link>
            }
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentQuizzes.map((quiz) => <QuizCard key={quiz._id} quiz={quiz} />)}
          </div>
        )}
      </section>

      {/* CTA */}
      {!isAuthenticated && (
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 border-y border-blue-100 py-14 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Ready to test your knowledge?</h2>
            <p className="text-slate-500 mb-6">Join thousands creating and sharing quizzes every day.</p>
            <Link to="/register" className="btn-primary text-base px-8 py-3">Create Free Account</Link>
          </div>
        </section>
      )}
    </div>
  )
}
