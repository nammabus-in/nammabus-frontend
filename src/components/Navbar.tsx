import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export const Navbar: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => navigate('/')}>
          <div className="nav-logo-title">NammaBus</div>
          <div className="nav-logo-sub">நம்ம Bus · Zero Commission</div>
        </div>
        <div className="nav-links">
          {[['Home','/'],['Buses','/search'],['Packages','/packages'],['Contact','/contact']].map(([l,p]) => (
            <button key={p} onClick={() => navigate(p)}
              className={`nav-link ${location.pathname === p ? 'active' : ''}`}>{l}</button>
          ))}
          <button onClick={() => navigate('/contact')} className="btn-gold">Get Quote</button>
        </div>
        <button className="hamburger" onClick={() => setOpen(!open)}>
          <div/><div/><div/>
        </button>
      </div>
      {open && (
        <div className="mob-menu" style={{display:'flex'}}>
          {[['Home','/'],['Buses','/search'],['Packages','/packages'],['Contact','/contact']].map(([l,p]) => (
            <button key={p} onClick={() => { navigate(p); setOpen(false) }}
              className="nav-link">{l}</button>
          ))}
          <button className="mob-menu-book" onClick={() => { navigate('/contact'); setOpen(false) }}>
            Get a Free Quote
          </button>
        </div>
      )}
    </nav>
  )
}
