import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'
import { HomePage } from '@/pages/HomePage'
import { SearchResultsPage } from '@/pages/SearchResultsPage'
import { OperatorLogin } from '@/pages/operator/OperatorLogin'
import { OperatorRegister } from '@/pages/operator/OperatorRegister'
import { OperatorDashboard } from '@/pages/operator/OperatorDashboard'
import { AddBus } from '@/pages/operator/AddBus'
import { AdminLogin } from '@/pages/admin/AdminLogin'
import { AdminDashboard } from '@/pages/admin/AdminDashboard'

const Footer: React.FC = () => (
  <footer>
    <div className="footer-inner">
      <div className="footer-logo">NammaBus</div>
      <div className="footer-sub">நம்ம Bus · Zero Commission</div>
      <p className="footer-copy">© 2025 <span>NammaBus</span> · Tamil Nadu · Zero Commission Tourist Bus Booking</p>
    </div>
  </footer>
)

const PublicLayout: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{minHeight:'100vh',display:'flex',flexDirection:'column'}}>
    <Navbar />
    <main style={{flex:1}}>{children}</main>
    <Footer />
  </div>
)

const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      {/* Public pages — with navbar */}
      <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
      <Route path="/search" element={<PublicLayout><SearchResultsPage /></PublicLayout>} />
      <Route path="/bus/:id" element={<PublicLayout><div style={{padding:'40px',textAlign:'center',color:'#6B6B7B'}}>Bus detail coming soon...</div></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><div style={{padding:'40px',textAlign:'center',color:'#6B6B7B'}}>Contact page coming soon...</div></PublicLayout>} />
      <Route path="/packages" element={<PublicLayout><div style={{padding:'40px',textAlign:'center',color:'#6B6B7B'}}>Packages coming soon...</div></PublicLayout>} />

      {/* Operator portal — no navbar */}
      <Route path="/operator/login"     element={<OperatorLogin />} />
      <Route path="/operator/register"  element={<OperatorRegister />} />
      <Route path="/operator/dashboard" element={<OperatorDashboard />} />
      <Route path="/operator/add-bus" element={<AddBus />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>
  </BrowserRouter>
)

export default App