import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import QuestionCard from '../components/QuestionCard'
import Timer from '../components/Timer'
import ProgressBar from '../components/ProgressBar'
import Loader from '../components/Loader'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function TakeQuiz() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [started, setStarted] = useState(false)
  const [startTime, setStartTime] = useState(null)

  useEffect(() => {
    api.get(`/quizzes/${id}`)
      .then((res) => setQuiz(res.data.quiz))
      .catch(() => { toast.error('Quiz not found'); navigate('/quizzes') })
      .finally(() => setLoading(false))
  }, [id, navigate])

  const handleSelectAnswer = (qIndex, answerIndex) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: answerIndex }))
  }

  const handleSubmit = useCallback(async () => {
    if (!isAuthenticated) {
      toast.error('Please login to submit a quiz')
      navigate('/login')
      return
    }

    const unanswered = quiz.questions.filter((_, i) => answers[i] === undefined)
    if (unanswered.length > 0 && !window.confirm(`You have ${unanswered.length} unanswered question(s). Submit anyway?`)) {
      return
    }

    setSubmitting(true)
    try {
      const timeTaken = startTime ? Math.round((Date.now() - startTime) / 1000) : 0
      const answerArray = quiz.questions.map((_, i) => answers[i] !== undefined ? answers[i] : null)
      const res = await api.post('/quizzes/submit', { quizId: id, answers: answerArray, timeTaken })
      navigate(`/result/${res.data.result._id}`, { state: { result: res.data.result, quiz } })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit quiz')
    } finally {
      setSubmitting(false)
    }
  }, [id, quiz, answers, isAuthenticated, navigate, startTime])

  const handleTimeUp = useCallback(() => {
    toast.error("Time's up! Submitting your answers...")
    handleSubmit()
  }, [handleSubmit])

  if (loading) return <Loader text="Loading quiz..." />
  if (!quiz) return null

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="card">
          <div className="text-5xl mb-5">📋</div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{quiz.title}</h1>
          {quiz.description && <p className="text-slate-500 mb-5">{quiz.description}</p>}

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {[
              { icon: '❓', label: `${quiz.questions.length} questions` },
              { icon: '⏱️', label: `${quiz.timeLimit} minutes` },
              { icon: '🎯', label: quiz.difficulty },
              { icon: '🗂️', label: quiz.category },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium text-slate-700">
                <span>{icon}</span> {label}
              </div>
            ))}
          </div>

          {!isAuthenticated && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-700 mb-6">
              You need to be logged in to save your score. <a href="/login" className="font-semibold underline">Login here</a>
            </div>
          )}

          <button
            onClick={() => { setStarted(true); setStartTime(Date.now()) }}
            className="btn-primary text-base px-10 py-3"
          >
            Start Quiz
          </button>
        </div>
      </div>
    )
  }

  const currentQuestion = quiz.questions[currentIndex]
  const answeredCount = Object.keys(answers).length

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div className="flex-1">
          <h1 className="text-lg font-bold text-slate-900 mb-3">{quiz.title}</h1>
          <ProgressBar current={currentIndex + 1} total={quiz.questions.length} />
        </div>
        <div className="shrink-0">
          <Timer
            totalSeconds={quiz.timeLimit * 60}
            onTimeUp={handleTimeUp}
          />
        </div>
      </div>

      {/* Question */}
      <div className="card mb-6">
        <QuestionCard
          question={currentQuestion}
          questionIndex={currentIndex}
          selectedAnswer={answers[currentIndex]}
          onSelectAnswer={handleSelectAnswer}
        />
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentIndex((i) => i - 1)}
          disabled={currentIndex === 0}
          className="btn-secondary disabled:opacity-40 flex items-center gap-2"
        >
          ← Previous
        </button>

        <span className="text-sm text-slate-500">
          {answeredCount}/{quiz.questions.length} answered
        </span>

        {currentIndex < quiz.questions.length - 1 ? (
          <button
            onClick={() => setCurrentIndex((i) => i + 1)}
            className="btn-primary flex items-center gap-2"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {submitting && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            {submitting ? 'Submitting...' : 'Submit Quiz'}
          </button>
        )}
      </div>

      {/* Question jump */}
      <div className="mt-6 pt-6 border-t border-slate-100">
        <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wide">Jump to question</p>
        <div className="flex flex-wrap gap-1.5">
          {quiz.questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${
                i === currentIndex
                  ? 'bg-blue-600 text-white'
                  : answers[i] !== undefined
                  ? 'bg-green-100 text-green-700 border border-green-200'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
