import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import RecommendationsPage from './pages/RecommendationsPage'
import HistoryPage from './pages/HistoryPage'
import AboutPage from './pages/AboutPage'
import './App.css'

export default function App() {
  const [history, setHistory] = useState([])

  const addToHistory = (entry) =>
    setHistory(prev => [{ ...entry, id: Date.now(), timestamp: new Date().toLocaleString() }, ...prev])

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/"                  element={<HomePage        addToHistory={addToHistory} />} />
          <Route path="/recommendations"   element={<RecommendationsPage addToHistory={addToHistory} />} />
          <Route path="/history"           element={<HistoryPage     history={history} />} />
          <Route path="/about"             element={<AboutPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
