import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const AMENITIES = [
  'AC', 'GPS', 'Music System', 'USB Charging',
  'TV Screen', 'Pushback Seats', 'Water Cooler',
  'Reading Light', 'Emergency Exit', 'First Aid Kit'
]

export const AddBus: React.FC = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    bus_type: 'standard',
    seats: '',
    price_per_day: '',
    district: '',
    manufacture_year: '',
    permit_type: 'All Tamil Nadu',
    driver_included: true,
    amenities: [] as string[],
  })

  const TN_DISTRICTS = [
    'Chennai','Coimbatore','Madurai','Trichy','Salem','Erode',
    'Tirunelveli','Vellore','Thanjavur','Namakkal','Dindigul',
    'Kanyakumari','Tiruppur','Hosur','Kumbakonam','Krishnagiri',
  ]

  const toggleAmenity = (a: string) => {
    setForm(f => ({
      ...f,
      amenities: f.amenities.includes(a)
        ? f.amenities.filter(x => x !== a)
        : [...f.amenities, a]
    }))
  }

  const handleSubmit = async () => {
    if (!form.name || !form.seats || !form.price_per_day || !form.district) {
      setError('Please fill all required fields!')
      return
    }
    setLoading(true)
    setError('')
    try {
      await axios.post('/api/buses/add', {
        name: form.name,
        bus_type: form.bus_type,
        seats: parseInt(form.seats),
        price_per_day: parseFloat(form.price_per_day),
        district: form.district,
        manufacture_year: form.manufacture_year ? parseInt(form.manufacture_year) : null,
        permit_type: form.permit_type,
        driver_included: form.driver_included,
        amenities: form.amenities,
      })
      alert('Bus added successfully!')
      navigate('/operator/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed! Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{minHeight:'100vh',background:'var(--cream)'}}>
      {/* Top bar */}
      <div style={{background:'var(--dark)',padding:'14px 24px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div>
          <div style={{fontFamily:'Playfair Display,serif',fontSize:'18px',color:'#fff'}}>NammaBus</div>
          <div style={{color:'var(--gold)',fontSize:'10px',letterSpacing:'2px'}}>OPERATOR PORTAL</div>
        </div>
        <button onClick={() => navigate('/operator/dashboard')}
          style={{background:'rgba(255,255,255,0.1)',color:'#fff',border:'1px solid rgba(255,255,255,0.2)',padding:'6px 14px',borderRadius:'6px',cursor:'pointer',fontSize:'12px',fontFamily:'DM Sans,sans-serif'}}>
          ← Back to Dashboard
        </button>
      </div>

      <div style={{maxWidth:'680px',margin:'0 auto',padding:'24px 20px'}}>
        <h1 style={{fontFamily:'Playfair Display,serif',fontSize:'24px',marginBottom:'4px'}}>Add New Bus</h1>
        <p style={{fontSize:'13px',color:'var(--muted)',marginBottom:'24px'}}>List your bus on NammaBus — zero commission platform</p>

        {error && (
          <div style={{background:'#FEF2F2',border:'1px solid #FECACA',borderRadius:'8px',padding:'10px 14px',fontSize:'13px',color:'#DC2626',marginBottom:'16px'}}>
            {error}
          </div>
        )}

        {/* Bus Basic Info */}
        <div style={{background:'var(--white)',border:'1px solid var(--border)',borderRadius:'14px',padding:'20px',marginBottom:'14px'}}>
          <div style={{fontSize:'12px',fontWeight:'500',color:'var(--gold)',textTransform:'uppercase',letterSpacing:'1px',marginBottom:'14px'}}>Bus Details</div>
          
          <div className="field" style={{marginBottom:'12px'}}>
            <label>Bus Name *</label>
            <input type="text" placeholder="e.g. Standard AC Tourist Bus — 45 Seats"
              value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'10px',marginBottom:'12px'}}>
            <div className="field">
              <label>Bus Type *</label>
              <select value={form.bus_type} onChange={e => setForm({...form, bus_type: e.target.value})}>
                <option value="mini">Mini Bus</option>
                <option value="standard">Standard Tourist</option>
                <option value="luxury">Luxury AC</option>
              </select>
            </div>
            <div className="field">
              <label>Total Seats *</label>
              <input type="number" placeholder="e.g. 45"
                value={form.seats} onChange={e => setForm({...form, seats: e.target.value})} />
            </div>
            <div className="field">
              <label>Price Per Day (₹) *</label>
              <input type="number" placeholder="e.g. 9500"
                value={form.price_per_day} onChange={e => setForm({...form, price_per_day: e.target.value})} />
            </div>
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px',marginBottom:'12px'}}>
            <div className="field">
              <label>Your District *</label>
              <select value={form.district} onChange={e => setForm({...form, district: e.target.value})}>
                <option value="">Select District</option>
                {TN_DISTRICTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Manufacture Year</label>
              <input type="number" placeholder="e.g. 2021"
                value={form.manufacture_year} onChange={e => setForm({...form, manufacture_year: e.target.value})} />
            </div>
          </div>

          <div style={{display:'flex',alignItems:'center',gap:'10px',padding:'10px',background:'var(--cream)',borderRadius:'8px'}}>
            <input type="checkbox" checked={form.driver_included}
              onChange={e => setForm({...form, driver_included: e.target.checked})}
              style={{accentColor:'var(--gold)',width:'16px',height:'16px'}} />
            <span style={{fontSize:'13px'}}>Driver included in price</span>
          </div>
        </div>

        {/* Amenities */}
        <div style={{background:'var(--white)',border:'1px solid var(--border)',borderRadius:'14px',padding:'20px',marginBottom:'14px'}}>
          <div style={{fontSize:'12px',fontWeight:'500',color:'var(--gold)',textTransform:'uppercase',letterSpacing:'1px',marginBottom:'14px'}}>Amenities</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:'8px'}}>
            {AMENITIES.map(a => (
              <div key={a}
                onClick={() => toggleAmenity(a)}
                style={{
                  display:'flex',alignItems:'center',gap:'8px',
                  padding:'10px 12px',borderRadius:'8px',cursor:'pointer',
                  border:`1px solid ${form.amenities.includes(a) ? 'var(--gold)' : 'var(--border)'}`,
                  background: form.amenities.includes(a) ? 'var(--gold-pale)' : 'var(--cream)',
                }}>
                <div style={{
                  width:'16px',height:'16px',borderRadius:'4px',flexShrink:0,
                  background: form.amenities.includes(a) ? 'var(--gold)' : 'transparent',
                  border:`1.5px solid ${form.amenities.includes(a) ? 'var(--gold)' : 'var(--border)'}`,
                  display:'flex',alignItems:'center',justifyContent:'center',
                  color:'#fff',fontSize:'10px'
                }}>
                  {form.amenities.includes(a) ? '✓' : ''}
                </div>
                <span style={{fontSize:'13px'}}>{a}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button className="search-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Adding Bus...' : '🚌 Add Bus to NammaBus →'}
        </button>
        
        <div style={{textAlign:'center',marginTop:'12px',fontSize:'12px',color:'var(--muted)'}}>
          Zero commission — customers see your real price!
        </div>
      </div>
    </div>
  )
}