import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

const CATEGORIES = ['General', 'Science', 'Technology', 'History', 'Sports', 'Entertainment', 'Geography', 'Mathematics', 'Other']
const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
const LABELS = ['A', 'B', 'C', 'D']

const emptyQuestion = () => ({
  question: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
})

export default function CreateQuiz() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'General',
    difficulty: 'Medium',
    timeLimit: 10,
  })
  const [questions, setQuestions] = useState([emptyQuestion()])

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleQuestionChange = (qi, field, value) => {
    setQuestions((prev) => {
      const updated = [...prev]
      updated[qi] = { ...updated[qi], [field]: value }
      return updated
    })
  }

  const handleOptionChange = (qi, oi, value) => {
    setQuestions((prev) => {
      const updated = [...prev]
      const opts = [...updated[qi].options]
      opts[oi] = value
      updated[qi] = { ...updated[qi], options: opts }
      return updated
    })
  }

  const addQuestion = () => setQuestions((prev) => [...prev, emptyQuestion()])

  const removeQuestion = (qi) => {
    if (questions.length === 1) { toast.error('At least one question is required'); return }
    setQuestions((prev) => prev.filter((_, i) => i !== qi))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) { toast.error('Quiz title is required'); return }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i]
      if (!q.question.trim()) { toast.error(`Question ${i + 1} text is required`); return }
      if (q.options.some((o) => !o.trim())) { toast.error(`All options in question ${i + 1} must be filled`); return }
    }

    setLoading(true)
    try {
      const res = await api.post('/quizzes/create', { ...form, questions })
      toast.success('Quiz created successfully!')
      navigate(`/quiz/${res.data.quiz._id}`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create quiz')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Create Quiz</h1>
        <p className="text-slate-500 mt-1">Build a quiz and share it with others</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Quiz Details */}
        <div className="card space-y-5">
          <h2 className="text-lg font-bold text-slate-800">Quiz Details</h2>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Title *</label>
            <input name="title" value={form.title} onChange={handleFormChange}
              className="input-field" placeholder="e.g. World Geography Trivia" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
            <textarea name="description" value={form.description} onChange={handleFormChange}
              className="input-field resize-none" rows={2} placeholder="Brief description of your quiz..." />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
              <select name="category" value={form.category} onChange={handleFormChange} className="input-field">
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Difficulty</label>
              <select name="difficulty" value={form.difficulty} onChange={handleFormChange} className="input-field">
                {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Time Limit (min)</label>
              <input type="number" name="timeLimit" value={form.timeLimit} onChange={handleFormChange}
                className="input-field" min={1} max={120} />
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">Questions ({questions.length})</h2>
            <button type="button" onClick={addQuestion} className="btn-secondary text-sm px-4 py-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Question
            </button>
          </div>

          {questions.map((q, qi) => (
            <div key={qi} className="card border-l-4 border-blue-400">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                  Question {qi + 1}
                </span>
                <button type="button" onClick={() => removeQuestion(qi)}
                  className="text-slate-400 hover:text-red-500 transition-colors p-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Question *</label>
                <textarea
                  value={q.question}
                  onChange={(e) => handleQuestionChange(qi, 'question', e.target.value)}
                  className="input-field resize-none"
                  rows={2}
                  placeholder="Enter your question here..."
                />
              </div>

              <div className="space-y-2 mb-4">
                <label className="block text-sm font-medium text-slate-700">Options *</label>
                {q.options.map((opt, oi) => (
                  <div key={oi} className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-sm font-bold text-slate-600 shrink-0">
                      {LABELS[oi]}
                    </span>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => handleOptionChange(qi, oi, e.target.value)}
                      className="input-field"
                      placeholder={`Option ${LABELS[oi]}`}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Correct Answer *</label>
                <select
                  value={q.correctAnswer}
                  onChange={(e) => handleQuestionChange(qi, 'correctAnswer', parseInt(e.target.value))}
                  className="input-field"
                >
                  {LABELS.map((label, i) => (
                    <option key={i} value={i}>Option {label}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
            {loading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            {loading ? 'Creating...' : 'Create Quiz'}
          </button>
        </div>
      </form>
    </div>
  )
}
