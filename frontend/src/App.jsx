import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Home from './pages/Home'
import DonorList from './components/DonorList'
import DonateForm from './components/DonateForm'
import MapView from './components/MapView'
import Login from './components/Login'
import Register from './components/Register'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <div className="app-overlay">
      <Header />

      <main className="container" style={{ paddingTop: 18, paddingBottom: 28 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/map"
            element={
              <ProtectedRoute>
                <MapView />
              </ProtectedRoute>
            }
          />

          <Route
            path="/donate"
            element={
              <ProtectedRoute>
                <DonateForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/donors"
            element={
              <ProtectedRoute adminOnly>
                <DonorList />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container" style={{ paddingTop: 12 }}>
          © Your Uni Blood Portal
        </div>
      </footer>
    </div>
  )
}
