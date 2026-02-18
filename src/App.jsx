import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './supabase'
import Login from './pages/Login'
import Intake from './pages/Intake'
import Confirmation from './pages/Confirmation'
import Admin from './pages/Admin'

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    )

    return () => subscription.unsubscribe()
  }, [])

  if (loading) return null

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          session ? <Navigate to="/intake" /> : <Login />
        } />
        <Route path="/intake" element={
          session ? <Intake session={session} /> : <Navigate to="/" />
        } />
        <Route path="/confirmation" element={
          session ? <Confirmation session={session} /> : <Navigate to="/" />
        } />
        <Route path="/admin" element={
          session ? <Admin /> : <Navigate to="/" />
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
