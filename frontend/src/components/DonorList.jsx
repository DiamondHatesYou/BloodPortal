import React, { useEffect, useState } from 'react'
import homeBg from '../assets/images/home-bg.jpg'
import { getToken, isAdmin } from '../utils/auth'
import { useNavigate } from 'react-router-dom'

export default function DonorList() {
  const navigate = useNavigate()
  const [donors, setDonors] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    name: '',
    bloodGroup: '',
    city: '',
    available: true
  })

  useEffect(() => {
    if (!isAdmin()) {
      navigate('/')
      return
    }
    loadDonors()
  }, [])

  async function loadDonors() {
    const res = await fetch('http://localhost:3000/donors', {
      headers: { Authorization: `Bearer ${getToken()}` }
    })

    const data = await res.json()
    setDonors(Array.isArray(data) ? data : [])
  }

  function startEdit(d) {
    setEditingId(d.id)
    setForm({
      name: d.name,
      bloodGroup: d.bloodGroup,
      city: d.city,
      available: d.available
    })
  }

  async function saveEdit(e) {
    e.preventDefault()

    await fetch(`http://localhost:3000/donors/${editingId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(form)
    })

    setEditingId(null)
    setForm({
      name: '',
      bloodGroup: '',
      city: '',
      available: true
    })
    loadDonors()
  }

  async function remove(id) {
    await fetch(`http://localhost:3000/donors/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${getToken()}` }
    })
    loadDonors()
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
          <h1 className="h1" style={{ marginBottom: 10 }}>
            Registered Donors
          </h1>
          {editingId && (
            <form onSubmit={saveEdit} style={{ maxWidth: 420 }}>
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
                <label className="label">Blood Group</label>
                <input
                  className="input"
                  value={form.bloodGroup}
                  onChange={e =>
                    setForm({ ...form, bloodGroup: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-row">
                <label className="label">City</label>
                <input
                  className="input"
                  value={form.city}
                  onChange={e => setForm({ ...form, city: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <label className="label">Availability</label>
                <select
                  className="select"
                  value={form.available ? 'yes' : 'no'}
                  onChange={e =>
                    setForm({
                      ...form,
                      available: e.target.value === 'yes'
                    })
                  }
                >
                  <option value="yes">Available</option>
                  <option value="no">Not Available</option>
                </select>
              </div>

              <button className="button" style={{ marginTop: 10 }}>
                Save Changes
              </button>
            </form>
          )}
          {donors.map(d => (
            <div key={d.id} className="donor-item" style={{ marginTop: 12 }}>
              <div className="avatar">
                {(d.name || '?').charAt(0).toUpperCase()}
              </div>

              <div>
                <div style={{ fontWeight: 700 }}>{d.name}</div>
                <div className="small-muted">
                  {d.bloodGroup} • {d.city} •{' '}
                  {d.available ? 'Available' : 'Not Available'}
                </div>
              </div>

              <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                <button className="button" onClick={() => startEdit(d)}>
                  Edit
                </button>
                <button className="button" onClick={() => remove(d.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </section>
      </main>
    </>
  )
}
