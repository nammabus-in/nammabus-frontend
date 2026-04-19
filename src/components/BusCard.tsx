import React from 'react'
import type { Bus } from '@/types/bus.types'
import { openWhatsApp } from '@/services/bookingService'

interface BusCardProps {
  bus: Bus
  isNearby?: boolean
  onViewDetails: (id: string) => void
}

export const BusCard: React.FC<BusCardProps> = ({ bus, isNearby = false, onViewDetails }) => {
  const emoji = bus.busType === 'mini' ? '🚐' : bus.busType === 'luxury' ? '🚍' : '🚌'
  const bgClass = bus.busType === 'mini' ? 'mini-bg' : bus.busType === 'luxury' ? 'lux-bg' : 'std-bg'
  const photos = bus.media.filter(m => m.type === 'photo').length
  const videos = bus.media.filter(m => m.type === 'video').length

  return (
    <div className="bus-card" onClick={() => onViewDetails(bus.id)}>
      <div className={`bus-thumb ${bgClass}`}>
        {emoji}
        <div className="media-pill">▶{videos} 📷{photos}</div>
        <div className="seat-pill">{bus.seats} seats</div>
      </div>
      <div className="bus-card-body">
        <div className="bus-card-top">
          <div className="bus-name">{bus.name}</div>
          <div>
            <div className="bus-price">₹{bus.pricePerDay.toLocaleString('en-IN')}</div>
            <div className="bus-price-note">per day</div>
          </div>
        </div>
        <div className="bus-op-row">
          <div className="op-avatar">{bus.operator.name.slice(0,2).toUpperCase()}</div>
          <span className="op-name">{bus.operator.name}</span>
          <span className={`op-dist-tag ${isNearby ? 'nearby' : ''}`}>{bus.district}</span>
        </div>
        <div className="tags-row">
          {bus.amenities.slice(0,3).map(a => <span key={a} className="tag">{a}</span>)}
          {bus.isAvailable && <span className="tag green">Available</span>}
          <span className="tag blue">★ {bus.rating}</span>
        </div>
        <div className="zero-tag">✓ 0% Commission</div>
        <div className="card-btns">
          <button className="btn-view"
            onClick={e => { e.stopPropagation(); onViewDetails(bus.id) }}>
            View & Book
          </button>
          <button className="btn-wa"
            onClick={e => { e.stopPropagation(); openWhatsApp(bus.operator.whatsapp, bus.name, bus.district) }}>
            💬
          </button>
        </div>
      </div>
    </div>
  )
}
