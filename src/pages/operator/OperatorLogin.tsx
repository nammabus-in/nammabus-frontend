import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const OperatorLogin: React.FC = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({ phone: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!form.phone || !form.password) {
      setError('Please enter phone and password')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await axios.post('/api/auth/login', form)
      localStorage.setItem('token', res.data.access_token)
      localStorage.setItem('role', res.data.role)
      localStorage.setItem('name', res.data.name)
      localStorage.setItem('is_approved', res.data.is_approved)
      if (res.data.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/operator/dashboard')
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Login failed. Check your details!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{minHeight:'100vh',background:'var(--dark)',display:'flex',alignItems:'center',justifyContent:'center',padding:'20px'}}>
      <div style={{background:'var(--white)',borderRadius:'16px',padding:'32px',width:'100%',maxWidth:'400px'}}>
        <div style={{textAlign:'center',marginBottom:'28px'}}>
          <div style={{fontFamily:'Playfair Display,serif',fontSize:'24px',color:'var(--dark)'}}>NammaBus</div>
          <div style={{color:'var(--gold)',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase'}}>Operator Portal</div>
        </div>

        <h2 style={{fontFamily:'Playfair Display,serif',fontSize:'20px',marginBottom:'6px'}}>Welcome back!</h2>
        <p style={{fontSize:'13px',color:'var(--muted)',marginBottom:'22px'}}>Login to manage your buses</p>

        {error && (
          <div style={{background:'#FEF2F2',border:'1px solid #FECACA',borderRadius:'8px',padding:'10px 14px',fontSize:'13px',color:'#DC2626',marginBottom:'14px'}}>
            {error}
          </div>
        )}

        <div className="field" style={{marginBottom:'12px'}}>
          <label>Phone Number</label>
          <input type="tel" placeholder="98765 43210"
            value={form.phone}
            onChange={e => setForm({...form, phone: e.target.value})} />
        </div>

        <div className="field" style={{marginBottom:'20px'}}>
          <label>Password</label>
          <input type="password" placeholder="Your password"
            value={form.password}
            onChange={e => setForm({...form, password: e.target.value})}
            onKeyDown={e => e.key === 'Enter' && handleLogin()} />
        </div>

        <button className="search-btn" onClick={handleLogin} disabled={loading}>
          {loading ? 'Logging in...' : 'Login to Portal →'}
        </button>

        <div style={{textAlign:'center',marginTop:'16px',fontSize:'13px',color:'var(--muted)'}}>
          New operator?{' '}
          <span style={{color:'var(--gold)',cursor:'pointer'}} onClick={() => navigate('/operator/register')}>
            Register here
          </span>
        </div>

        <div style={{textAlign:'center',marginTop:'8px'}}>
          <span style={{fontSize:'12px',color:'var(--muted)',cursor:'pointer'}} onClick={() => navigate('/')}>
            ← Back to NammaBus
          </span>
        </div>
      </div>
    </div>
  )
}