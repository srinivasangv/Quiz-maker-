import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import CreateQuiz from './pages/CreateQuiz'
import QuizList from './pages/QuizList'
import TakeQuiz from './pages/TakeQuiz'
import QuizResult from './pages/QuizResult'
import Dashboard from './pages/Dashboard'
import EditQuiz from './pages/EditQuiz'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/quizzes" element={<QuizList />} />
            <Route path="/quiz/:id" element={<TakeQuiz />} />
            <Route path="/result/:resultId" element={<QuizResult />} />
            <Route path="/create" element={<ProtectedRoute><CreateQuiz /></ProtectedRoute>} />
            <Route path="/edit/:id" element={<ProtectedRoute><EditQuiz /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
