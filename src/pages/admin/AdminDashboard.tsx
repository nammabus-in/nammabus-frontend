import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate()
  const [operators, setOperators] = useState<any[]>([])
  const [buses, setBuses] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState('operators')

  useEffect(() => {
    fetchOperators()
    fetchBuses()
  }, [])

  const fetchOperators = async () => {
    try {
      const res = await axios.get('/api/admin/operators')
      setOperators(res.data)
    } catch (err) { console.log(err) }
  }

  const fetchBuses = async () => {
    try {
      const res = await axios.get('/api/admin/buses')
      setBuses(res.data)
    } catch (err) { console.log(err) }
  }

  const approveOperator = async (userId: number) => {
    try {
      await axios.post(`/api/admin/approve-operator/${userId}`)
      fetchOperators()
      alert('Operator approved! ✅')
    } catch (err) { console.log(err) }
  }

  const handleLogout = () => {
    localStorage.clear()
    navigate('/admin/login')
  }

  return (
    <div style={{minHeight:'100vh',background:'var(--cream)'}}>
      {/* Top bar */}
      <div style={{background:'var(--dark)',padding:'14px 24px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div>
          <div style={{fontFamily:'Playfair Display,serif',fontSize:'18px',color:'#fff'}}>NammaBus</div>
          <div style={{color:'var(--gold)',fontSize:'10px',letterSpacing:'2px'}}>ADMIN PANEL</div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:'16px'}}>
          <span style={{color:'rgba(255,255,255,0.7)',fontSize:'13px'}}>👑 Super Admin</span>
          <button onClick={handleLogout}
            style={{background:'rgba(255,255,255,0.1)',color:'#fff',border:'1px solid rgba(255,255,255,0.2)',padding:'6px 14px',borderRadius:'6px',cursor:'pointer',fontSize:'12px',fontFamily:'DM Sans,sans-serif'}}>
            Logout
          </button>
        </div>
      </div>

      <div style={{maxWidth:'980px',margin:'0 auto',padding:'24px 20px'}}>
        
        {/* Stats */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'12px',marginBottom:'24px'}}>
          {[
            { num: operators.length, label:'Total Operators', icon:'🚌' },
            { num: operators.filter(o => !o.is_approved).length, label:'Pending Approval', icon:'⏳' },
            { num: buses.length, label:'Total Buses', icon:'🚍' },
            { num: buses.filter(b => b.is_available).length, label:'Available Buses', icon:'✅' },
          ].map(s => (
            <div key={s.label} style={{background:'var(--white)',border:'1px solid var(--border)',borderRadius:'12px',padding:'16px',textAlign:'center'}}>
              <div style={{fontSize:'24px',marginBottom:'6px'}}>{s.icon}</div>
              <div style={{fontFamily:'Playfair Display,serif',fontSize:'24px',color:'var(--dark)'}}>{s.num}</div>
              <div style={{fontSize:'11px',color:'var(--muted)',marginTop:'2px'}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{display:'flex',gap:'8px',marginBottom:'16px'}}>
          {[['operators','Bus Operators'],['buses','All Buses']].map(([tab,label]) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{padding:'8px 20px',borderRadius:'8px',border:'1px solid var(--border)',cursor:'pointer',fontFamily:'DM Sans,sans-serif',fontSize:'13px',fontWeight:'500',
                background: activeTab === tab ? 'var(--dark)' : 'var(--white)',
                color: activeTab === tab ? '#fff' : 'var(--text)'}}>
              {label}
            </button>
          ))}
        </div>

        {/* Operators Tab */}
        {activeTab === 'operators' && (
          <div style={{background:'var(--white)',border:'1px solid var(--border)',borderRadius:'14px',overflow:'hidden'}}>
            <div style={{padding:'16px 20px',borderBottom:'1px solid var(--border)',fontSize:'14px',fontWeight:'500'}}>
              All Operators ({operators.length})
            </div>
            {operators.length === 0 ? (
              <div style={{padding:'40px',textAlign:'center',color:'var(--muted)'}}>No operators yet</div>
            ) : operators.map(op => (
              <div key={op.id} style={{padding:'16px 20px',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',gap:'14px',flexWrap:'wrap'}}>
                <div style={{width:'40px',height:'40px',borderRadius:'50%',background:'var(--blue-bg)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'13px',fontWeight:'500',color:'var(--blue)',flexShrink:0}}>
                  {op.business_name?.slice(0,2).toUpperCase()}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:'14px',fontWeight:'500'}}>{op.business_name}</div>
                  <div style={{fontSize:'12px',color:'var(--muted)'}}>{op.district} · {op.phone}</div>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                  <span style={{
                    fontSize:'11px',padding:'3px 10px',borderRadius:'20px',
                    background: op.is_verified ? 'var(--green-bg)' : '#FFF4E6',
                    color: op.is_verified ? 'var(--green)' : 'var(--gold)',
                    border: `1px solid ${op.is_verified ? 'var(--green-border)' : '#E8D9BE'}`
                  }}>
                    {op.is_verified ? '✓ Approved' : '⏳ Pending'}
                  </span>
                  {!op.is_verified && (
                    <button onClick={() => approveOperator(op.user_id)}
                      style={{background:'var(--gold)',color:'#fff',border:'none',padding:'6px 14px',borderRadius:'6px',fontSize:'12px',cursor:'pointer',fontFamily:'DM Sans,sans-serif'}}>
                      Approve
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Buses Tab */}
        {activeTab === 'buses' && (
          <div style={{background:'var(--white)',border:'1px solid var(--border)',borderRadius:'14px',overflow:'hidden'}}>
            <div style={{padding:'16px 20px',borderBottom:'1px solid var(--border)',fontSize:'14px',fontWeight:'500'}}>
              All Buses ({buses.length})
            </div>
            {buses.length === 0 ? (
              <div style={{padding:'40px',textAlign:'center',color:'var(--muted)'}}>No buses yet</div>
            ) : buses.map(bus => (
              <div key={bus.id} style={{padding:'16px 20px',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',gap:'14px',flexWrap:'wrap'}}>
                <div style={{fontSize:'32px'}}>{bus.bus_type === 'luxury' ? '🚍' : bus.bus_type === 'mini' ? '🚐' : '🚌'}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:'14px',fontWeight:'500'}}>{bus.name}</div>
                  <div style={{fontSize:'12px',color:'var(--muted)'}}>{bus.district} · {bus.seats} seats · ₹{bus.price_per_day}/day</div>
                </div>
                <span style={{
                  fontSize:'11px',padding:'3px 10px',borderRadius:'20px',
                  background: bus.is_available ? 'var(--green-bg)' : '#FEF2F2',
                  color: bus.is_available ? 'var(--green)' : '#DC2626',
                  border: `1px solid ${bus.is_available ? 'var(--green-border)' : '#FECACA'}`
                }}>
                  {bus.is_available ? 'Available' : 'Unavailable'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}