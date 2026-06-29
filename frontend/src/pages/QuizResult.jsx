import { useLocation, useNavigate, Link } from 'react-router-dom'

const LABELS = ['A', 'B', 'C', 'D']

function getPerformance(pct) {
  if (pct >= 90) return { label: 'Excellent! 🏆', color: 'text-green-600', bg: 'bg-green-50 border-green-200' }
  if (pct >= 70) return { label: 'Good Job! 👍', color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' }
  if (pct >= 50) return { label: 'Average 📚', color: 'text-yellow-600', bg: 'bg-yellow-50 border-yellow-200' }
  return { label: 'Needs Improvement 💪', color: 'text-red-600', bg: 'bg-red-50 border-red-200' }
}

export default function QuizResult() {
  const location = useLocation()
  const navigate = useNavigate()
  const { result, quiz } = location.state || {}

  if (!result || !quiz) {
    return (
      <div className="text-center py-20 px-4">
        <div className="text-5xl mb-4">😕</div>
        <h2 className="text-xl font-bold text-slate-800 mb-2">Result not found</h2>
        <p className="text-slate-500 mb-6">We couldn't find the quiz result.</p>
        <Link to="/quizzes" className="btn-primary">Browse Quizzes</Link>
      </div>
    )
  }

  const percentage = result.percentage
  const perf = getPerformance(percentage)
  const minutes = Math.floor((result.timeTaken || 0) / 60)
  const seconds = (result.timeTaken || 0) % 60

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      {/* Score Card */}
      <div className="card text-center mb-8">
        <div className="text-6xl mb-4">
          {percentage >= 90 ? '🏆' : percentage >= 70 ? '🎉' : percentage >= 50 ? '📚' : '💪'}
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-1">{quiz.title}</h1>

        <div className="my-6">
          <div className="text-7xl font-extrabold text-slate-900 tabular-nums">
            {result.score}<span className="text-4xl text-slate-400">/{result.totalQuestions}</span>
          </div>
          <div className="text-2xl font-bold text-slate-600 mt-1">{percentage}%</div>
        </div>

        <div className={`inline-block px-6 py-2 rounded-full border text-lg font-bold ${perf.bg} ${perf.color}`}>
          {perf.label}
        </div>

        {result.timeTaken > 0 && (
          <p className="text-slate-400 text-sm mt-4">
            Completed in {minutes > 0 ? `${minutes}m ` : ''}{seconds}s
          </p>
        )}

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100">
          <div>
            <div className="text-2xl font-bold text-green-600">{result.score}</div>
            <div className="text-xs text-slate-500">Correct</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-500">{result.totalQuestions - result.score}</div>
            <div className="text-xs text-slate-500">Wrong</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-400">
              {result.answers.filter((a) => a.selectedAnswer === null).length}
            </div>
            <div className="text-xs text-slate-500">Skipped</div>
          </div>
        </div>
      </div>

      {/* Answer Review */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Answer Review</h2>
        <div className="space-y-4">
          {result.questions.map((q, i) => {
            const answer = result.answers[i]
            const isCorrect = answer?.isCorrect
            const wasSkipped = answer?.selectedAnswer === null || answer?.selectedAnswer === undefined

            return (
              <div key={i} className={`card border-l-4 ${isCorrect ? 'border-green-500' : 'border-red-400'}`}>
                <div className="flex items-start gap-3 mb-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                    isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                  }`}>
                    {isCorrect ? '✓' : '✗'}
                  </span>
                  <p className="font-semibold text-slate-800 text-sm leading-relaxed">{q.question}</p>
                </div>

                <div className="ml-10 space-y-1.5">
                  {q.options.map((opt, oi) => {
                    const isCorrectOpt = oi === answer?.correctAnswer
                    const isSelectedOpt = oi === answer?.selectedAnswer

                    let cls = 'text-slate-500 bg-slate-50 border-slate-100'
                    if (isCorrectOpt) cls = 'text-green-700 bg-green-50 border-green-200 font-semibold'
                    if (isSelectedOpt && !isCorrect) cls = 'text-red-600 bg-red-50 border-red-200 font-semibold line-through'

                    return (
                      <div key={oi} className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm ${cls}`}>
                        <span className="font-bold shrink-0">{LABELS[oi]}.</span>
                        {opt}
                        {isCorrectOpt && <span className="ml-auto text-green-600 text-xs font-bold">✓ Correct</span>}
                        {isSelectedOpt && !isCorrect && <span className="ml-auto text-red-500 text-xs font-bold">Your answer</span>}
                      </div>
                    )
                  })}
                  {wasSkipped && (
                    <p className="text-xs text-slate-400 mt-1 italic">You skipped this question</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 justify-center">
        <button onClick={() => navigate(-2)} className="btn-secondary">Try Again</button>
        <Link to="/quizzes" className="btn-primary">Browse More Quizzes</Link>
        <Link to="/dashboard" className="btn-secondary">View Dashboard</Link>
      </div>
    </div>
  )
}
