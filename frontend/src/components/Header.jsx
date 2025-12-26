import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { isLoggedIn, isAdmin, logout } from '../utils/auth'

export default function Header() {
  const navigate = useNavigate()
  const loggedIn = isLoggedIn()
  const admin = isAdmin()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header
      className="header"
      style={{ position: 'absolute', left: 0, right: 0, top: 12, zIndex: 70 }}
    >
      <div className="container header-inner" style={{ alignItems: 'center' }}>
        <div className="brand" style={{ gap: 12 }}>
          <div
            className="logo"
            aria-hidden
            style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
          >
            🩸
          </div>
          <div>
            <div className="brand-title" style={{ color: '#111827' }}>
              Blood Portal
            </div>
            <div className="brand-sub">Blood Donation Network</div>
          </div>
        </div>

        <nav className="nav" style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" style={navLinkStyle}>Home</Link>

          {loggedIn && <Link to="/map" style={navLinkStyle}>Map</Link>}

          {admin && <Link to="/donors" style={navLinkStyle}>Donors</Link>}

          {loggedIn && <Link to="/donate" style={navLinkStyle}>Donate</Link>}

          {!loggedIn && (
            <>
              <Link to="/login" style={navLinkStyle}>Login</Link>
              <Link to="/register" style={navLinkStyle}>Register</Link>
            </>
          )}

          {loggedIn && (
            <button
              onClick={handleLogout}
              type="button"
              style={logoutButtonStyle}
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

const navLinkStyle = {
  color: '#fff',
  background: 'rgba(0,0,0,0.28)',
  padding: '8px 12px',
  borderRadius: 10,
  marginLeft: 10,
  textDecoration: 'none',
  fontWeight: 700,
  boxShadow: '0 6px 14px rgba(0,0,0,0.12)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  lineHeight: '1'
}

const logoutButtonStyle = {
  ...navLinkStyle,
  border: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: 'inherit'
}
