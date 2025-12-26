import React, { useState } from 'react'
import homeBg from '../assets/images/home-bg.jpg'
import { isLoggedIn } from '../utils/auth'
import { apiFetch } from '../utils/api'

export default function DonateForm() {
  if (!isLoggedIn()) {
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
            alignItems: 'center'
          }}
        >
          <div
            style={{
              padding: 24,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.6)',
              backdropFilter: 'blur(4px)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.08)'
            }}
          >
            <h2>Please login to register as a donor</h2>
          </div>
        </main>
      </>
    )
  }
  const [form, setForm] = useState({
    name: '',
    bloodGroup: '',
    city: '',
    phone: '',
    available: true
  })

  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await apiFetch('http://localhost:3000/donors', {
        method: 'POST',
        body: JSON.stringify(form)
      })

      if (!res.ok) throw new Error('Failed')

      alert('Donor registered successfully!')
      setForm({
        name: '',
        bloodGroup: '',
        city: '',
        phone: '',
        available: true
      })
    } catch (err) {
      alert('Something went wrong')
      console.error(err)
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
            maxWidth: 920,
            margin: '0 20px',
            padding: '18px 20px',
            background: 'rgba(255,255,255,0.36)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            borderRadius: 12,
            boxShadow: '0 8px 30px rgba(0,0,0,0.06)'
          }}
        >
          <h1 className="h1" style={{ marginBottom: 12 }}>
            Become a Donor
          </h1>

          <form onSubmit={handleSubmit} style={{ maxWidth: 520 }}>
            <div className="form-row">
              <label className="label">Full Name</label>
              <input className="input" name="name" value={form.name} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <label className="label">Blood Group</label>
              <select className="select" name="bloodGroup" value={form.bloodGroup} onChange={handleChange} required>
                <option value="">Select...</option>
                <option>A+</option><option>A-</option>
                <option>B+</option><option>B-</option>
                <option>O+</option><option>O-</option>
                <option>AB+</option><option>AB-</option>
              </select>
            </div>

            <div className="form-row">
              <label className="label">City</label>
              <input className="input" name="city" value={form.city} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <label className="label">Phone</label>
              <input className="input" name="phone" value={form.phone} onChange={handleChange} required />
            </div>

            <div className="form-row" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input type="checkbox" name="available" checked={form.available} onChange={handleChange} />
              <label className="label" style={{ margin: 0 }}>
                Available to donate
              </label>
            </div>

            <button className="button" style={{ marginTop: 10 }} disabled={loading}>
              {loading ? 'Submitting…' : 'Register Donor'}
            </button>
          </form>
        </section>
      </main>
    </>
  )
}
