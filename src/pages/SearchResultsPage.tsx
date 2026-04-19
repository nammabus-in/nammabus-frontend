import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSearchStore } from '@/store/searchStore'
import { BusCard } from '@/components/BusCard'
import type { Bus } from '@/types/bus.types'

const MOCK_LOCAL: Bus[] = [
  { id:'1', name:'Standard AC Tourist Bus — 45 Seats', busType:'standard', seats:45, district:'Erode',
    pricePerDay:9200, isAvailable:true, rating:4.8, totalBookings:124, manufactureYear:2021,
    permitType:'All Tamil Nadu', driverIncluded:true,
    amenities:['AC','GPS','Music System','USB Charging'],
    media:[{id:'m1',type:'photo',label:'Front',url:'',thumbnailUrl:''},{id:'m2',type:'video',label:'Walkthrough',url:'',thumbnailUrl:'',durationSeconds:154}],
    operator:{id:'op1',name:'Kaveri Travels',district:'Erode',phone:'9876543210',whatsapp:'9876543210',rating:4.8,totalBookings:124,since:2010}},
  { id:'2', name:'Luxury AC Bus — 48 Seats', busType:'luxury', seats:48, district:'Erode',
    pricePerDay:13500, isAvailable:true, rating:4.9, totalBookings:87, manufactureYear:2022,
    permitType:'All Tamil Nadu', driverIncluded:true,
    amenities:['AC','GPS','Pushback Seats','TV Screen'],
    media:[{id:'m3',type:'photo',label:'Front',url:'',thumbnailUrl:''},{id:'m4',type:'video',label:'Walkthrough',url:'',thumbnailUrl:'',durationSeconds:220},{id:'m5',type:'video',label:'Interior',url:'',thumbnailUrl:'',durationSeconds:90}],
    operator:{id:'op2',name:'Sri Rama Travels',district:'Erode',phone:'9876543211',whatsapp:'9876543211',rating:4.9,totalBookings:87,since:2012}},
]
const MOCK_NEARBY: Bus[] = [
  { id:'3', name:'Standard Tourist Bus — 42 Seats', busType:'standard', seats:42, district:'Salem',
    pricePerDay:8800, isAvailable:true, rating:4.7, totalBookings:65, manufactureYear:2020,
    permitType:'All Tamil Nadu', driverIncluded:true,
    amenities:['AC','GPS','Music System'],
    media:[{id:'m6',type:'photo',label:'Front',url:'',thumbnailUrl:''}],
    operator:{id:'op3',name:'Vel Murugan Tours',district:'Salem',phone:'9876543212',whatsapp:'9876543212',rating:4.7,totalBookings:65,since:2015}},
  { id:'4', name:'Mini AC Bus — 26 Seats', busType:'mini', seats:26, district:'Namakkal',
    pricePerDay:6500, isAvailable:true, rating:4.6, totalBookings:43, manufactureYear:2021,
    permitType:'All Tamil Nadu', driverIncluded:true,
    amenities:['AC','USB Charging'],
    media:[],
    operator:{id:'op4',name:'Murugan Travels',district:'Namakkal',phone:'9876543213',whatsapp:'9876543213',rating:4.6,totalBookings:43,since:2018}},
]

export const SearchResultsPage: React.FC = () => {
  const navigate = useNavigate()
  const { filters, localBuses, nearbyBuses } = useSearchStore()
  const [seatFilter, setSeatFilter] = useState('all')
  const [sortBy, setSortBy] = useState('price')

  const local  = localBuses.length  ? localBuses  : MOCK_LOCAL
  const nearby = nearbyBuses.length ? nearbyBuses : MOCK_NEARBY

  const filterBuses = (buses: Bus[]) => {
    let r = [...buses]
    if (seatFilter === 'mini')     r = r.filter(b => b.seats <= 30)
    if (seatFilter === 'standard') r = r.filter(b => b.seats > 30 && b.seats <= 50)
    if (seatFilter === 'large')    r = r.filter(b => b.seats > 50)
    if (sortBy === 'price')  r.sort((a,b) => a.pricePerDay - b.pricePerDay)
    if (sortBy === 'rating') r.sort((a,b) => b.rating - a.rating)
    return r
  }

  return (
    <div>
      <div className="results-topbar">
        <div className="results-logo" onClick={() => navigate('/')}>
          NammaBus<span>நம்ம Bus</span>
        </div>
        <div className="search-pill">
          <span>{filters.district || 'Erode'}</span>
          <span className="sep">→</span>
          <span>{filters.destination || 'Ooty'}</span>
          <span className="sep">|</span>
          <span>{filters.seats || '31–50 seats'}</span>
        </div>
        <button className="edit-btn" onClick={() => navigate('/')}>✎ Edit</button>
      </div>

      <div className="results-body">
        <div className="filter-bar">
          <span>Filter by seats:</span>
          {[['all','All'],['mini','Upto 30'],['standard','31–50'],['large','51+']].map(([v,l]) => (
            <button key={v} onClick={() => setSeatFilter(v)}
              className={`seat-btn ${seatFilter === v ? 'active' : ''}`}>{l}</button>
          ))}
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
            <option value="price">Lowest Price</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="section-divider">📍 Buses from {filters.district || 'Erode'} — Your District</div>
        <div className="bus-grid">
          {filterBuses(local).map(bus => (
            <BusCard key={bus.id} bus={bus} onViewDetails={id => navigate(`/bus/${id}`)} />
          ))}
        </div>

        <div className="section-divider">📍 Nearby Districts — Salem · Namakkal · Coimbatore</div>
        <div className="bus-grid">
          {filterBuses(nearby).map(bus => (
            <BusCard key={bus.id} bus={bus} isNearby onViewDetails={id => navigate(`/bus/${id}`)} />
          ))}
        </div>
      </div>
    </div>
  )
}
