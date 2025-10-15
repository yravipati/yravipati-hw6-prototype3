import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import OnboardingSurvey from './components/OnboardingSurvey'
import ConfirmationPage from './components/ConfirmationPage'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OnboardingSurvey />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App

