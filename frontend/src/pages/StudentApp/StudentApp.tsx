import { Routes, Route } from 'react-router-dom'
import Navbar from '../../components/Common/Navbar'
import Wallet from './Wallet'
import SendTokens from './SendTokens'
import PayFees from './PayFees'
import EventTickets from './EventTickets'
import TransactionHistory from './TransactionHistory'
import CarbonRewards from './CarbonRewards'
import AlumniDAO from './AlumniDAO'

export default function StudentApp() {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Wallet />} />
          <Route path="/send" element={<SendTokens />} />
          <Route path="/pay-fees" element={<PayFees />} />
          <Route path="/events" element={<EventTickets />} />
          <Route path="/history" element={<TransactionHistory />} />
          <Route path="/eco-rewards" element={<CarbonRewards />} />
          <Route path="/alumni-dao" element={<AlumniDAO />} />
        </Routes>
      </div>
    </div>
  )
}
