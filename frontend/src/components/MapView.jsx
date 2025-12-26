import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import homeBg from '../assets/images/home-bg.jpg'

function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, (m) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])
  )
}

export default function MapView() {
  const mapRef = useRef(null)
  const leafletMap = useRef(null)
  const markersRef = useRef([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const prev = {
      bg: document.body.style.backgroundImage,
      size: document.body.style.backgroundSize,
      pos: document.body.style.backgroundPosition,
      repeat: document.body.style.backgroundRepeat,
      attach: document.body.style.backgroundAttachment,
    }
    document.body.style.backgroundImage = `url(${homeBg})`
    document.body.style.backgroundSize = 'cover'
    document.body.style.backgroundPosition = 'center'
    document.body.style.backgroundRepeat = 'no-repeat'
    document.body.style.backgroundAttachment = 'fixed'
    return () => {
      document.body.style.backgroundImage = prev.bg
      document.body.style.backgroundSize = prev.size
      document.body.style.backgroundPosition = prev.pos
      document.body.style.backgroundRepeat = prev.repeat
      document.body.style.backgroundAttachment = prev.attach
    }
  }, [])

  useEffect(() => {
    if (leafletMap.current) return
    leafletMap.current = L.map(mapRef.current, {
      center: [33.7058, 73.0519], 
      zoom: 12,
      zoomControl: false,
      attributionControl: false,
      keyboard: false,
      tap: false,
    })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      detectRetina: true,
    }).addTo(leafletMap.current)
    L.control.zoom({ position: 'topright' }).addTo(leafletMap.current)
  }, [])

  function clearMarkers() {
    markersRef.current.forEach((m) => {
      try { m.remove() } catch {}
    })
    markersRef.current = []
  }

  function placeHospitalMarkers(hospitals) {
    const map = leafletMap.current
    clearMarkers()

    hospitals.forEach((h) => {
      const marker = L.marker([h.latitude, h.longitude])
        .addTo(map)
        .bindPopup(
          `<div style="font-weight:700; color:#111">${escapeHtml(h.name)}</div>
           <div style="color:#475569; font-size:0.9rem; margin-top:6px;">
             ${escapeHtml(h.city)}
           </div>
           <div style="margin-top:6px; font-size:0.85rem;">
             📞 ${escapeHtml(h.contact)}
           </div>`
        )
      markersRef.current.push(marker)
    })

    if (markersRef.current.length > 0) {
      const group = L.featureGroup(markersRef.current)
      map.fitBounds(group.getBounds().pad(0.6))
    }
  }

  useEffect(() => {
    let mounted = true

    async function loadHospitals() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('http://localhost:3000/hospitals')
        if (!res.ok) throw new Error('Backend error')
        const hospitals = await res.json()
        if (!mounted) return
        placeHospitalMarkers(hospitals)
      } catch (err) {
        console.error(err)
        if (mounted) setError('Unable to load hospital pins')
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadHospitals()

    return () => {
      mounted = false
      clearMarkers()
    }
  }, [])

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

      <style>{`.leaflet-container:focus { outline: none !important; box-shadow: none !important; }`}</style>

      <main
        style={{
          position: 'relative',
          zIndex: 20,
          minHeight: '100vh',
          paddingTop: 86,
          paddingBottom: 60,
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 1100,
            margin: '0 20px',
            borderRadius: 18,
            padding: 22,
            background: 'rgba(255,255,255,0.36)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            boxShadow: '0 20px 60px rgba(2,6,23,0.06)',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a' }}>
                Islamabad Donation Centers
              </h2>
              <p style={{ margin: '6px 0 0', color: '#6b7280', fontSize: '0.95rem' }}>
                {loading
                  ? 'Loading hospital pins…'
                  : error || 'Hospital pins loaded from database.'}
              </p>
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <div
              ref={mapRef}
              tabIndex={-1}
              style={{
                width: '100%',
                height: '66vh',
                maxHeight: 760,
                minHeight: 420,
                borderRadius: 12,
                overflow: 'hidden',
                border: '1px solid rgba(2,6,23,0.06)',
                boxShadow: '0 14px 44px rgba(2,6,23,0.06)',
                background: '#fff',
                outline: 'none',
              }}
            />
          </div>
        </div>
      </main>
    </>
  )
}
