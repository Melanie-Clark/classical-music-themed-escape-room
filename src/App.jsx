import { Routes, Route } from 'react-router'
import './App.css'
import HomePage from './pages/HomePage.jsx'
import RoomsPage from './pages/RoomsPage.jsx'
import PracticeRoom from './rooms/practice-room/PracticeRoom.jsx'
import ComingSoon from './components/ComingSoon.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/rooms" element={<RoomsPage />} />
      <Route path="/rooms/practice-room" element={<PracticeRoom />} />
      <Route path="/rooms/:roomId" element={<ComingSoon />} />
    </Routes>
  )
}

export default App
