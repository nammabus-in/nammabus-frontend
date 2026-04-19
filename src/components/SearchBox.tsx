import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSearchStore } from '@/store/searchStore'
import { searchBuses } from '@/services/busService'

const TN_DISTRICTS = [
  'Chennai','Coimbatore','Madurai','Trichy','Salem','Erode',
  'Tirunelveli','Vellore','Thanjavur','Namakkal','Dindigul','Kanyakumari',
  'Tiruppur','Hosur','Kumbakonam','Krishnagiri','Dharmapuri','Karur',
]
const DESTINATIONS = [
  'Ooty','Kodaikanal','Yercaud','Rameswaram','Kanyakumari',
  'Pondicherry','Mahabalipuram','Munnar','Coorg','Yelagiri','Courtallam',
]

export const SearchBox: React.FC = () => {
  const navigate = useNavigate()
  const { filters, setFilters, setResults, setLoading } = useSearchStore()

  const handleSearch = async () => {
    if (!filters.district || !filters.destination) {
      alert('Please select your district and destination')
      return
    }
    setLoading(true)
    try {
      const result = await searchBuses(filters)
      setResults(result.localBuses, result.nearbyBuses)
    } catch {
      setResults([], [])
    } finally {
      setLoading(false)
      navigate('/search')
    }
  }

  return (
    <div className="search-card">
      <div className="steps">
        {['Your District','Destination','Seats & Date','View & Book'].map((s,i) => (
          <React.Fragment key={s}>
            <div className="step">
              <div className="step-num">{i+1}</div>
              <span className="step-text">{s}</span>
            </div>
            {i < 3 && <span className="step-sep">›</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="search-grid">
        <div className="field">
          <label>Starting District</label>
          <select value={filters.district} onChange={e => setFilters({district: e.target.value})}>
            <option value="">Select District</option>
            {TN_DISTRICTS.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Destination</label>
          <select value={filters.destination} onChange={e => setFilters({destination: e.target.value})}>
            <option value="">Select Destination</option>
            {DESTINATIONS.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Seats Needed</label>
          <select value={filters.seats ?? ''} onChange={e => setFilters({seats: e.target.value})}>
            <option value="">Any Seats</option>
            <option value="mini">Upto 30 (Mini)</option>
            <option value="standard">31–50 (Standard)</option>
            <option value="large">51+ (Large)</option>
          </select>
        </div>
        <div className="field">
          <label>Journey Date</label>
          <input type="date" value={filters.journeyDate}
            min={new Date().toISOString().split('T')[0]}
            onChange={e => setFilters({journeyDate: e.target.value})} />
        </div>
      </div>
      <div className="search-grid2">
        <div className="field">
          <label>Trip Purpose</label>
          <select value={filters.purpose ?? ''} onChange={e => setFilters({purpose: e.target.value as any})}>
            <option value="">Any Purpose</option>
            <option value="school">School / College Trip</option>
            <option value="corporate">Corporate Outing</option>
            <option value="wedding">Wedding</option>
            <option value="pilgrimage">Pilgrimage</option>
            <option value="family">Family Tour</option>
          </select>
        </div>
        <div className="field">
          <label>Return Date (optional)</label>
          <input type="date" value={filters.returnDate ?? ''}
            onChange={e => setFilters({returnDate: e.target.value})} />
        </div>
      </div>
      <button className="search-btn" onClick={handleSearch}>
        Search Buses in {filters.district || 'Your District'} →
      </button>
    </div>
  )
}
