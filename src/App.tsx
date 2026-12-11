import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Home from './pages/Home'
import Chapter from './pages/Chapter'
import Deck from './pages/Deck'
import OneShot from './pages/OneShot'
import StudentDeck from './pages/StudentDeck'
import Quiz from './pages/Quiz'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/studio" element={<Home />} />
      <Route path="/chapter/:chapterId" element={<Chapter />} />
      <Route path="/deck/:topicId" element={<Deck />} />
      <Route path="/oneshot/:chapterId" element={<OneShot />} />
      {/* ===== Student (view-only) tree — the Studio tree above is untouched ===== */}
      <Route path="/learn" element={<Home student />} />
      <Route path="/learn/chapter/:chapterId" element={<Chapter student />} />
      <Route path="/learn/deck/:topicId" element={<StudentDeck />} />
      <Route path="/quiz/:quizId" element={<Quiz />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
