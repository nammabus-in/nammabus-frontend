import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const TN_DISTRICTS = [
  'Chennai','Coimbatore','Madurai','Trichy','Salem','Erode',
  'Tirunelveli','Vellore','Thanjavur','Namakkal','Dindigul',
  'Kanyakumari','Tiruppur','Hosur','Kumbakonam','Krishnagiri',
]

export const OperatorRegister: React.FC = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', phone: '', email: '', password: '', confirm_password: '',
    business_name: '', district: '', whatsapp: '', since_year: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    if (!form.name || !form.phone || !form.password || !form.business_name || !form.district) {
      setError('Please fill all required fields')
      return
    }
    if (form.password !== form.confirm_password) {
      setError('Passwords do not match!')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    setError('')
    try {
      await axios.post('/api/auth/register', {
        name: form.name,
        phone: form.phone,
        email: form.email,
        password: form.password,
        business_name: form.business_name,
        district: form.district,
        whatsapp: form.whatsapp || form.phone,
        since_year: form.since_year ? parseInt(form.since_year) : null
      })
      setSuccess(true)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed. Try again!')
    } finally {
      setLoading(false)
    }
  }

  if (success) return (
    <div style={{minHeight:'100vh',background:'var(--dark)',display:'flex',alignItems:'center',justifyContent:'center',padding:'20px'}}>
      <div style={{background:'var(--white)',borderRadius:'16px',padding:'32px',width:'100%',maxWidth:'400px',textAlign:'center'}}>
        <div style={{fontSize:'48px',marginBottom:'16px'}}>🎉</div>
        <h2 style={{fontFamily:'Playfair Display,serif',fontSize:'22px',marginBottom:'8px'}}>Registration Successful!</h2>
        <p style={{fontSize:'13px',color:'var(--muted)',marginBottom:'24px',lineHeight:'1.6'}}>
          Your account is created! Please wait for admin approval. We'll contact you on WhatsApp within 24 hours.
        </p>
        <button className="search-btn" onClick={() => navigate('/operator/login')}>
          Go to Login →
        </button>
      </div>
    </div>
  )

  return (
    <div style={{minHeight:'100vh',background:'var(--dark)',padding:'40px 20px'}}>
      <div style={{background:'var(--white)',borderRadius:'16px',padding:'32px',width:'100%',maxWidth:'500px',margin:'0 auto'}}>
        
        <div style={{textAlign:'center',marginBottom:'24px'}}>
          <div style={{fontFamily:'Playfair Display,serif',fontSize:'22px',color:'var(--dark)'}}>NammaBus</div>
          <div style={{color:'var(--gold)',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase'}}>Operator Registration</div>
        </div>

        <h2 style={{fontFamily:'Playfair Display,serif',fontSize:'20px',marginBottom:'4px'}}>Join NammaBus!</h2>
        <p style={{fontSize:'13px',color:'var(--muted)',marginBottom:'22px'}}>List your buses — zero commission platform</p>

        {error && (
          <div style={{background:'#FEF2F2',border:'1px solid #FECACA',borderRadius:'8px',padding:'10px 14px',fontSize:'13px',color:'#DC2626',marginBottom:'14px'}}>
            {error}
          </div>
        )}

        <div style={{fontSize:'12px',fontWeight:'500',color:'var(--gold)',textTransform:'uppercase',letterSpacing:'1px',marginBottom:'10px'}}>Personal Details</div>
        
        <div className="field" style={{marginBottom:'10px'}}>
          <label>Your Name *</label>
          <input type="text" placeholder="Full name"
            value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px',marginBottom:'10px'}}>
          <div className="field">
            <label>Phone *</label>
            <input type="tel" placeholder="9876543210"
              value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
          </div>
          <div className="field">
            <label>WhatsApp</label>
            <input type="tel" placeholder="Same as phone"
              value={form.whatsapp} onChange={e => setForm({...form, whatsapp: e.target.value})} />
          </div>
        </div>
        <div className="field" style={{marginBottom:'10px'}}>
          <label>Email (optional)</label>
          <input type="email" placeholder="your@email.com"
            value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        </div>

        <div style={{fontSize:'12px',fontWeight:'500',color:'var(--gold)',textTransform:'uppercase',letterSpacing:'1px',margin:'16px 0 10px'}}>Business Details</div>

        <div className="field" style={{marginBottom:'10px'}}>
          <label>Business Name *</label>
          <input type="text" placeholder="e.g. Kaveri Travels"
            value={form.business_name} onChange={e => setForm({...form, business_name: e.target.value})} />
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px',marginBottom:'10px'}}>
          <div className="field">
            <label>District *</label>
            <select value={form.district} onChange={e => setForm({...form, district: e.target.value})}>
              <option value="">Select District</option>
              {TN_DISTRICTS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Operating Since</label>
            <input type="number" placeholder="e.g. 2010"
              value={form.since_year} onChange={e => setForm({...form, since_year: e.target.value})} />
          </div>
        </div>

        <div style={{fontSize:'12px',fontWeight:'500',color:'var(--gold)',textTransform:'uppercase',letterSpacing:'1px',margin:'16px 0 10px'}}>Set Password</div>

        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px',marginBottom:'20px'}}>
          <div className="field">
            <label>Password *</label>
            <input type="password" placeholder="Min 6 characters"
              value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
          </div>
          <div className="field">
            <label>Confirm Password *</label>
            <input type="password" placeholder="Repeat password"
              value={form.confirm_password} onChange={e => setForm({...form, confirm_password: e.target.value})} />
          </div>
        </div>

        <button className="search-btn" onClick={handleRegister} disabled={loading}>
          {loading ? 'Registering...' : 'Register as Operator →'}
        </button>

        <div style={{textAlign:'center',marginTop:'14px',fontSize:'13px',color:'var(--muted)'}}>
          Already registered?{' '}
          <span style={{color:'var(--gold)',cursor:'pointer'}} onClick={() => navigate('/operator/login')}>Login here</span>
        </div>
      </div>
    </div>
  )
}