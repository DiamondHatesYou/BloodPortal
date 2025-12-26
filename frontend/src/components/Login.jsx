import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import homeBg from '../assets/images/home-bg.jpg'
import { saveToken } from '../utils/auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)

    try {
      const res = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      if (!res.ok) throw new Error()

      const data = await res.json()
      saveToken(data.access_token)
      navigate('/')
    } catch {
      setError('Invalid email or password')
    }
  }

  return (
    <>
      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          backgroundImage: `url(${homeBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          pointerEvents: 'none'
        }}
      />

      <main
        style={{
          position: 'relative',
          zIndex: 20,
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          paddingTop: 96,
          paddingBottom: 56
        }}
      >
        <section
          className="container"
          style={{
            width: '100%',
            maxWidth: 420,
            margin: '0 20px',
            padding: '18px 20px',
            background: 'rgba(255,255,255,0.36)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            borderRadius: 12,
            boxShadow: '0 8px 30px rgba(0,0,0,0.06)'
          }}
        >
          <h1 className="h1">Login</h1>

          {error && <p style={{ color: '#b91c1c' }}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="label">Email</label>
              <input
                className="input"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <label className="label">Password</label>
              <input
                className="input"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="button" style={{ marginTop: 10 }}>
              Login
            </button>
          </form>
        </section>
      </main>
    </>
  )
}
