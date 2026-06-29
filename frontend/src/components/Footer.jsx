import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded-md flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-slate-800">QuizCraft</span>
          </div>
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} QuizCraft. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/quizzes" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Browse</Link>
            <a href="mailto:hello@quizcraft.app" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
