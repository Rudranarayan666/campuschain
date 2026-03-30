import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import StudentApp from './pages/StudentApp/StudentApp'
import AdminDashboard from './pages/AdminDashboard/AdminDashboard'
import VendorPOS from './pages/VendorPOS/VendorPOS'
import Login from './pages/Auth/Login'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/student/*" element={<StudentApp />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/vendor/*" element={<VendorPOS />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  )
}

export default App
