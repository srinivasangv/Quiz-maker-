import { useState, useEffect, useCallback } from 'react'

export default function Timer({ totalSeconds, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(totalSeconds)

  useEffect(() => {
    setTimeLeft(totalSeconds)
  }, [totalSeconds])

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp?.()
      return
    }
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [timeLeft, onTimeUp])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const percentage = (timeLeft / totalSeconds) * 100

  const colorClass = percentage > 50
    ? 'text-green-600'
    : percentage > 20
    ? 'text-yellow-600'
    : 'text-red-600'

  const bgClass = percentage > 50
    ? 'bg-green-500'
    : percentage > 20
    ? 'bg-yellow-500'
    : 'bg-red-500'

  return (
    <div className="flex flex-col gap-1.5">
      <div className={`flex items-center gap-2 font-bold text-xl tabular-nums ${colorClass}`}>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>
      <div className="w-28 h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${bgClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
