import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Wallet as WalletIcon, LayoutDashboard, Send, Receipt, Ticket, Leaf, Users, History } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../hooks/useBlockchain'

export default function Navbar() {
  const { user } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const isStudent = location.pathname.includes('/student')
  const isAdmin = location.pathname.includes('/admin')
  const isVendor = location.pathname.includes('/vendor')

  const getNavLinks = () => {
    if (isStudent) {
      return [
        { label: 'Wallet', href: '/student/', icon: WalletIcon },
        { label: 'Send', href: '/student/send', icon: Send },
        { label: 'Pay Fees', href: '/student/pay-fees', icon: Receipt },
        { label: 'Events', href: '/student/events', icon: Ticket },
        { label: 'Eco Rewards', href: '/student/eco-rewards', icon: Leaf },
        { label: 'Alumni DAO', href: '/student/alumni-dao', icon: Users },
        { label: 'History', href: '/student/history', icon: History },
      ]
    } else if (isAdmin) {
      return [
        { label: 'Dashboard', href: '/admin/', icon: LayoutDashboard },
        { label: 'Scholarships', href: '/admin/scholarships', icon: GraduationCap },
      ]
    } else if (isVendor) {
      return [
        { label: 'POS Terminal', href: '/vendor/', icon: Store },
      ]
    }
    return []
  }

  const navLinks = getNavLinks()

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-dark-bg/60 backdrop-blur-xl">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-cyan to-neon-purple flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform">
              <Shield className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent group-hover:to-cyber-cyan transition-all">
              CampusChain
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon
              const isActive = location.pathname === link.href
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                    isActive
                      ? 'bg-white/10 text-cyber-cyan shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Wallet Address Status */}
          <div className="hidden md:flex items-center gap-4">
            <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3 border-white/5">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-gray-500 font-black">
                  {user?.name || 'Authorized Session'}
                </span>
                <span className="text-xs font-mono text-gray-300">
                  {user?.walletAddress ? `${user.walletAddress.slice(0, 6)}...${user.walletAddress.slice(-4)}` : 'Scanning...'}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-400 hover:text-white transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden mt-4 space-y-2 pb-6 animate-in slide-in-from-top-4 duration-300">
            {navLinks.map((link) => {
              const Icon = link.icon
              const isActive = location.pathname === link.href
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    isActive
                      ? 'bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/20'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {Icon && <Icon className="w-5 h-5" />}
                  <span className="font-bold">{link.label}</span>
                </Link>
              )
            })}
            
            <div className="pt-4 border-t border-white/5 mx-4">
              <div className="flex items-center gap-3 text-gray-500 text-xs font-mono">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                MUMBAI TESTNET (80001)
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Internal icons needed for the component
import { Shield, GraduationCap, Store } from 'lucide-react'
