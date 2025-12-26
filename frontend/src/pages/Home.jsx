import React from 'react'
import homeBG from '../assets/images/home-bg.jpg'

export default function Home() {
  return (
    <>
      <div
        className="home-bg-fixed"
        style={{ backgroundImage: `url(${homeBG})` }}
      />
      <div className="home-foreground">
        <div className="hero-inner">

          <div className="hero-left">
            <h1 className="hero-title">Welcome to the Blood Portal</h1>
            <p className="hero-sub">
              Register to donate, view registered donors, and find donation centers.
            </p>

            <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
              <a className="button hero-cta" href="/donate">Become a Donor</a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
