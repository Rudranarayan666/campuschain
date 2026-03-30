import { Routes, Route, useLocation, Link } from 'react-router-dom'
import Navbar from '../../components/Common/Navbar'
import Dashboard from './Dashboard'
import ScholarshipManagement from './ScholarshipManagement'
import { LayoutDashboard, GraduationCap } from 'lucide-react'

export default function AdminDashboard() {
  const location = useLocation()
  const activeTab = location.pathname.split('/admin')[1] || '/'

  const tabs = [
    { name: 'Analytics Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Scholarship Protocol', path: '/scholarships', icon: GraduationCap },
  ]

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-cyber-cyan/30">
      <Navbar />
      <main className="container mx-auto px-6 py-12 max-w-7xl">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mb-12 bg-white/5 p-1.5 rounded-2xl border border-white/5 w-fit">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.path;
            return (
              <Link
                key={tab.path}
                to={`/admin${tab.path}`}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 ${
                  isActive
                    ? 'bg-cyber-cyan text-black shadow-[0_0_20px_rgba(34,211,238,0.4)]'
                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.name}
              </Link>
            )
          })}
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
           <Routes>
             <Route path="/" element={<Dashboard />} />
             <Route path="/scholarships" element={<ScholarshipManagement />} />
           </Routes>
        </div>
      </main>
    </div>
  )
}
