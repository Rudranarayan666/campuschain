import { Routes, Route } from 'react-router-dom'
import Navbar from '../../components/Common/Navbar'
import POSTerminal from './POSTerminal'

export default function VendorPOS() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-600 to-teal-600">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<POSTerminal />} />
        </Routes>
      </div>
    </div>
  )
}
