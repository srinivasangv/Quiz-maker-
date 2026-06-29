import { Link } from 'react-router-dom'

const difficultyColors = {
  Easy: 'bg-green-100 text-green-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Hard: 'bg-red-100 text-red-700',
}

const categoryColors = {
  Science: 'bg-purple-100 text-purple-700',
  Technology: 'bg-blue-100 text-blue-700',
  History: 'bg-amber-100 text-amber-700',
  Sports: 'bg-emerald-100 text-emerald-700',
  Entertainment: 'bg-pink-100 text-pink-700',
  Geography: 'bg-teal-100 text-teal-700',
  Mathematics: 'bg-indigo-100 text-indigo-700',
  General: 'bg-slate-100 text-slate-700',
  Other: 'bg-slate-100 text-slate-700',
}

export default function QuizCard({ quiz }) {
  return (
    <div className="card hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex flex-wrap gap-1.5">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[quiz.category] || categoryColors.Other}`}>
            {quiz.category}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${difficultyColors[quiz.difficulty] || difficultyColors.Medium}`}>
            {quiz.difficulty}
          </span>
        </div>
        <div className="flex items-center gap-1 text-slate-400 shrink-0">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs">{quiz.timeLimit}m</span>
        </div>
      </div>

      <h3 className="font-bold text-slate-900 text-lg leading-tight mb-1.5 line-clamp-2">{quiz.title}</h3>
      {quiz.description && (
        <p className="text-sm text-slate-500 mb-3 line-clamp-2">{quiz.description}</p>
      )}

      <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400">by <span className="font-medium text-slate-600">{quiz.createdBy?.name || 'Unknown'}</span></p>
          <p className="text-xs text-slate-400 mt-0.5">{quiz.questions?.length || 0} questions</p>
        </div>
        <Link to={`/quiz/${quiz._id}`} className="btn-primary text-sm px-4 py-2">
          Start Quiz
        </Link>
      </div>
    </div>
  )
}
