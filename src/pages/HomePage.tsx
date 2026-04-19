import React from 'react'
import { useNavigate } from 'react-router-dom'
import { SearchBox } from '@/components/SearchBox'

export const HomePage: React.FC = () => {
  const navigate = useNavigate()
  return (
    <div>
      <section className="hero">
        <div className="hero-badge">நம்ம Bus — Tamil Nadu's Own Bus Booking</div>
        <h1>Find Tourist Buses<br /><em>By Your District</em></h1>
        <p className="hero-sub">
          Choose your district → local buses first → filter by seats → book at real price.
          No commission. No hidden charges.
        </p>
        <SearchBox />
      </section>

      <div className="strip">
        {['Local buses shown first','Nearby districts included','Zero Commission Always','Photos & Videos on every bus'].map(t => (
          <div key={t} className="strip-item">
            <div className="strip-dot" />
            {t}
          </div>
        ))}
      </div>

      <section className="section">
        <div className="container">
          <div className="sec-label">Our Fleet</div>
          <div className="sec-title">Choose Your Bus Type</div>
          <div className="sec-sub">Right size for every group</div>
          <div className="bus-types">
            {[
              { emoji:'🚐', title:'Mini Bus', sub:'20 – 30 passengers', tag:'Small groups', cls:'mini-bg' },
              { emoji:'🚌', title:'Standard Tourist Bus', sub:'40 – 50 passengers', tag:'Most popular', cls:'std-bg' },
              { emoji:'🚍', title:'Luxury AC Bus', sub:'40 – 50 passengers', tag:'Premium comfort', cls:'lux-bg' },
            ].map(b => (
              <div key={b.title} className="bus-type-card" onClick={() => navigate('/search')}>
                <div className={`btc-img ${b.cls}`}>{b.emoji}</div>
                <div className="btc-body">
                  <h3>{b.title}</h3>
                  <p>{b.sub}</p>
                  <div className="btc-tag">{b.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <div className="sec-label">Popular Routes</div>
          <div className="sec-title">Top Destinations</div>
          <div className="sec-sub">Most booked across Tamil Nadu</div>
          <div className="dest-grid">
            {[
              { icon:'🏔️', title:'Ooty & Kodaikanal', sub:'Hill station getaway', price:'From ₹8,500 / day' },
              { icon:'🛕', title:'Madurai – Rameswaram', sub:'Pilgrimage tour', price:'From ₹9,200 / day' },
              { icon:'🏖️', title:'Kanyakumari', sub:'Southernmost tip', price:'From ₹10,500 / day' },
              { icon:'🌊', title:'Pondicherry', sub:'Beach & heritage', price:'From ₹7,000 / day' },
            ].map(d => (
              <div key={d.title} className="dest-card" onClick={() => navigate('/search')}>
                <div className="dest-icon">{d.icon}</div>
                <div>
                  <h4>{d.title}</h4>
                  <p>{d.sub}</p>
                  <div className="dest-price">{d.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="container">
          <div className="sec-label">Why NammaBus</div>
          <div className="sec-title">Different from RedBus & AbhiBus</div>
          <div className="sec-sub" style={{color:'rgba(255,255,255,0.4)'}}>We connect you directly to bus operators</div>
          <div className="why-grid">
            {[
              { num:'₹0',   lbl:'Commission charged',  title:'You pay the real price' },
              { num:'500+', lbl:'Bus operators listed', title:'Across Tamil Nadu' },
              { num:'38',   lbl:'Districts covered',    title:'All of Tamil Nadu' },
              { num:'24/7', lbl:'Support available',    title:'WhatsApp & call' },
            ].map(w => (
              <div key={w.num} className="why-card">
                <div className="why-num">{w.num}</div>
                <div className="why-lbl">{w.lbl}</div>
                <div className="why-title">{w.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container">
          <h2>Ready to book your trip?</h2>
          <p>No middleman. No hidden charges. Talk directly to the operator.</p>
          <div className="cta-btns">
            <button className="btn-gold" style={{padding:'12px 28px',fontSize:'14px',borderRadius:'10px'}}
              onClick={() => navigate('/contact')}>Get a Free Quote</button>
            <button className="btn-green-wa">Chat on WhatsApp 💬</button>
          </div>
        </div>
      </section>
    </div>
  )
}
