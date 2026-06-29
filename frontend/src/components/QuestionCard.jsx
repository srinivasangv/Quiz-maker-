const LABELS = ['A', 'B', 'C', 'D']

export default function QuestionCard({ question, questionIndex, selectedAnswer, onSelectAnswer }) {
  return (
    <div className="animate-slide-up">
      <h2 className="text-xl font-bold text-slate-900 mb-6 leading-relaxed">
        {question.question}
      </h2>
      <div className="space-y-3">
        {question.options.map((option, i) => {
          const isSelected = selectedAnswer === i
          return (
            <button
              key={i}
              onClick={() => onSelectAnswer(questionIndex, i)}
              className={`w-full text-left flex items-center gap-4 px-5 py-4 rounded-xl border-2 transition-all duration-150 group ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/50'
              }`}
            >
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
                isSelected
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600'
              }`}>
                {LABELS[i]}
              </span>
              <span className={`font-medium transition-colors ${isSelected ? 'text-blue-800' : 'text-slate-700'}`}>
                {option}
              </span>
              {isSelected && (
                <svg className="w-5 h-5 text-blue-500 ml-auto shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
