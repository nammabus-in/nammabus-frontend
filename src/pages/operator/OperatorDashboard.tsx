import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const OperatorDashboard: React.FC = () => {
  const navigate = useNavigate()
  const name = localStorage.getItem('name') || 'Operator'
  const isApproved = localStorage.getItem('is_approved') === 'true'
  const token = localStorage.getItem('token')
  const [buses, setBuses] = useState<any[]>([])

useEffect(() => {
    if (!token) { navigate('/operator/login'); return }
    fetchBuses()
}, [])

const fetchBuses = async () => {
    try {
      const res = await axios.get('/api/buses/my-buses')
      setBuses(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    navigate('/operator/login')
  }

  return (
    <div style={{minHeight:'100vh',background:'var(--cream)'}}>
      {/* Top bar */}
      <div style={{background:'var(--dark)',padding:'14px 24px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div>
          <div style={{fontFamily:'Playfair Display,serif',fontSize:'18px',color:'#fff'}}>NammaBus</div>
          <div style={{color:'var(--gold)',fontSize:'10px',letterSpacing:'2px'}}>OPERATOR PORTAL</div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:'16px'}}>
          <span style={{color:'rgba(255,255,255,0.7)',fontSize:'13px'}}>👋 {name}</span>
          <button onClick={handleLogout}
            style={{background:'rgba(255,255,255,0.1)',color:'#fff',border:'1px solid rgba(255,255,255,0.2)',padding:'6px 14px',borderRadius:'6px',cursor:'pointer',fontSize:'12px',fontFamily:'DM Sans,sans-serif'}}>
            Logout
          </button>
        </div>
      </div>

      <div style={{maxWidth:'960px',margin:'0 auto',padding:'24px 20px'}}>
        
        {/* Approval warning */}
        {!isApproved && (
          <div style={{background:'#FFF4E6',border:'1px solid #E8D9BE',borderRadius:'12px',padding:'16px 20px',marginBottom:'20px',display:'flex',alignItems:'center',gap:'12px'}}>
            <span style={{fontSize:'24px'}}>⏳</span>
            <div>
              <div style={{fontSize:'14px',fontWeight:'500',color:'var(--dark)'}}>Waiting for Admin Approval</div>
              <div style={{fontSize:'12px',color:'var(--muted)',marginTop:'2px'}}>Your account is under review. We'll notify you on WhatsApp once approved!</div>
            </div>
          </div>
        )}

        {/* Stats */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'12px',marginBottom:'24px'}}>
          {[
            { num:'0', label:'My Buses', icon:'🚌' },
            { num:'0', label:'Total Bookings', icon:'📋' },
            { num:'0', label:'This Month', icon:'📅' },
            { num:'★ 0.0', label:'My Rating', icon:'⭐' },
          ].map(s => (
            <div key={s.label} style={{background:'var(--white)',border:'1px solid var(--border)',borderRadius:'12px',padding:'16px',textAlign:'center'}}>
              <div style={{fontSize:'24px',marginBottom:'6px'}}>{s.icon}</div>
              <div style={{fontFamily:'Playfair Display,serif',fontSize:'22px',color:'var(--dark)'}}>{s.num}</div>
              <div style={{fontSize:'11px',color:'var(--muted)',marginTop:'2px'}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'14px',marginBottom:'24px'}}>
          <div style={{background:'var(--white)',border:'1px solid var(--border)',borderRadius:'14px',padding:'20px',cursor:'pointer'}}
            onClick={() => navigate('/operator/add-bus')}>
            <div style={{fontSize:'32px',marginBottom:'10px'}}>🚌</div>
            <div style={{fontSize:'15px',fontWeight:'500',marginBottom:'4px'}}>Add New Bus</div>
            <div style={{fontSize:'12px',color:'var(--muted)'}}>List your bus on NammaBus</div>
            <div style={{marginTop:'12px',color:'var(--gold)',fontSize:'13px',fontWeight:'500'}}>Add Bus →</div>
          </div>
          <div style={{background:'var(--white)',border:'1px solid var(--border)',borderRadius:'14px',padding:'20px',cursor:'pointer'}}>
            <div style={{fontSize:'32px',marginBottom:'10px'}}>📋</div>
            <div style={{fontSize:'15px',fontWeight:'500',marginBottom:'4px'}}>View Bookings</div>
            <div style={{fontSize:'12px',color:'var(--muted)'}}>See all your bookings</div>
            <div style={{marginTop:'12px',color:'var(--gold)',fontSize:'13px',fontWeight:'500'}}>View Bookings →</div>
          </div>
        </div>

        {/* My buses */}
        <div style={{background:'var(--white)',border:'1px solid var(--border)',borderRadius:'14px',padding:'20px'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'16px'}}>
            <div style={{fontSize:'16px',fontWeight:'500'}}>My Buses</div>
            <button className="btn-gold" style={{padding:'8px 16px',fontSize:'13px',borderRadius:'8px'}}
              onClick={() => navigate('/operator/add-bus')}>
              + Add Bus
            </button>
          </div>
          {buses.length === 0 ? (
            <div style={{textAlign:'center',padding:'40px 20px',color:'var(--muted)'}}>
              <div style={{fontSize:'48px',marginBottom:'12px'}}>🚌</div>
              <div style={{fontSize:'14px',fontWeight:'500',marginBottom:'6px'}}>No buses listed yet</div>
              <div style={{fontSize:'12px',marginBottom:'20px'}}>Add your first bus to start getting bookings!</div>
              <button className="search-btn" style={{maxWidth:'200px',margin:'0 auto'}}
                onClick={() => navigate('/operator/add-bus')}>
                Add Your First Bus
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}