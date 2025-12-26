import React, { useState } from 'react'
import homeBg from '../assets/images/home-bg.jpg'

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('http://localhost:3000/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(
          Array.isArray(err.message)
            ? err.message[0]
            : err.message || 'Registration failed'
        )
      }

      alert('Registration successful! Please login.')
      window.location.href = '/login'
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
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
          backgroundPosition: 'center center',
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
            maxWidth: 520,
            margin: '0 20px',
            padding: '22px 24px',
            background: 'rgba(255,255,255,0.36)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            borderRadius: 14,
            boxShadow: '0 20px 60px rgba(2,6,23,0.12)'
          }}
        >
          <h1 className="h1" style={{ marginBottom: 6 }}>
            Create Account
          </h1>
          <p className="p-muted" style={{ marginBottom: 18 }}>
            Register to donate blood and help others
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="label">Full Name</label>
              <input
                className="input"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <label className="label">Email</label>
              <input
                className="input"
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <label className="label">Password</label>
              <input
                className="input"
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <button
              className="button"
              style={{ width: '100%', marginTop: 12 }}
              disabled={loading}
            >
              {loading ? 'Creating account…' : 'Register'}
            </button>
          </form>
        </section>
      </main>
    </>
  )
}
