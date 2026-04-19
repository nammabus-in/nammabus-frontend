import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({ phone: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await axios.post('/api/auth/login', form)
      if (res.data.role !== 'admin') {
        setError('Access denied! Admin only.')
        return
      }
      localStorage.setItem('token', res.data.access_token)
      localStorage.setItem('role', res.data.role)
      navigate('/admin/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Login failed!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{minHeight:'100vh',background:'var(--dark)',display:'flex',alignItems:'center',justifyContent:'center',padding:'20px'}}>
      <div style={{background:'var(--white)',borderRadius:'16px',padding:'32px',width:'100%',maxWidth:'380px'}}>
        <div style={{textAlign:'center',marginBottom:'28px'}}>
          <div style={{fontFamily:'Playfair Display,serif',fontSize:'24px',color:'var(--dark)'}}>NammaBus</div>
          <div style={{color:'var(--gold)',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase'}}>Admin Panel</div>
        </div>
        <h2 style={{fontFamily:'Playfair Display,serif',fontSize:'20px',marginBottom:'6px'}}>Admin Login</h2>
        <p style={{fontSize:'13px',color:'var(--muted)',marginBottom:'22px'}}>Restricted access only</p>
        {error && (
          <div style={{background:'#FEF2F2',border:'1px solid #FECACA',borderRadius:'8px',padding:'10px 14px',fontSize:'13px',color:'#DC2626',marginBottom:'14px'}}>
            {error}
          </div>
        )}
        <div className="field" style={{marginBottom:'12px'}}>
          <label>Phone Number</label>
          <input type="tel" placeholder="Admin phone"
            value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        </div>
        <div className="field" style={{marginBottom:'20px'}}>
          <label>Password</label>
          <input type="password" placeholder="Admin password"
            value={form.password} onChange={e => setForm({...form, password: e.target.value})}
            onKeyDown={e => e.key === 'Enter' && handleLogin()} />
        </div>
        <button className="search-btn" onClick={handleLogin} disabled={loading}>
          {loading ? 'Logging in...' : 'Login as Admin →'}
        </button>
      </div>
    </div>
  )
}