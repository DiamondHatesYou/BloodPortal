import React from 'react'

export default function NotFound() {
  return (
    <div className="card">
      <div style={{fontWeight:700, fontSize:18}}>Page not found</div>
      <div className="p-muted" style={{marginTop:8}}>The page you tried does not exist.</div>
    </div>
  )
}
