import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, GraduationCap, Store, UserPlus } from 'lucide-react'
import { authApi } from '../../services/api'

type UserRole = 'student' | 'admin' | 'vendor' | null

export default function Login() {
  const [role, setRole] = useState<UserRole>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!role) return

    setLoading(true)
    try {
      const response = await authApi.login({ email, password })
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      
      // Redirect based on actual role from backend
      const targetRole = user.role.toLowerCase()
      navigate(`/${targetRole}`)
    } catch (error: any) {
      console.error('Login failed:', error)
      alert(error.response?.data?.error || 'Authentication Failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4">
      {/* Background Animated Nodes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-cyan opacity-10 rounded-full blur-[100px] animate-pulse-glow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-purple opacity-10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
        
        {/* Connection Lines Simulation */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          <circle cx="20%" cy="30%" r="2" fill="cyan" className="animate-pulse" />
          <circle cx="80%" cy="70%" r="2" fill="purple" className="animate-pulse" />
          <line x1="20%" y1="30%" x2="80%" y2="70%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="5,5" />
        </svg>
      </div>

      <div className="glass-card relative z-10 p-10 w-full max-w-lg rounded-3xl border border-white/10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-cyan to-neon-purple mb-4 shadow-lg shadow-cyan-500/20">
            <Shield className="text-white w-8 h-8" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white mb-2 bg-gradient-to-r from-white via-white to-white/50 bg-clip-text text-transparent">
            CampusChain
          </h1>
          <p className="text-gray-400 font-medium uppercase tracking-widest text-xs">Blockchain-Powered University Financial Ecosystem</p>
        </div>

        {!role ? (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-6 text-center">Identity Selection</h2>
            
            <div className="grid grid-cols-1 gap-4">
              <button
                onClick={() => setRole('student')}
                className="group flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/5 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <GraduationCap className="text-blue-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-white font-bold text-lg">Student Portal</div>
                    <div className="text-gray-500 text-sm">Wallet, P2P & Fees</div>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-cyber-cyan">→</div>
              </button>

              <button
                onClick={() => setRole('admin')}
                className="group flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-neon-purple/50 hover:bg-neon-purple/5 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Shield className="text-purple-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-white font-bold text-lg">University Admin</div>
                    <div className="text-gray-500 text-sm">Governance & Analytics</div>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-neon-purple">→</div>
              </button>

              <button
                onClick={() => setRole('vendor')}
                className="group flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-green-400/50 hover:bg-green-400/5 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Store className="text-green-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-white font-bold text-lg">Campus Vendor</div>
                    <div className="text-gray-500 text-sm">POS & Settlements</div>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-green-400">→</div>
              </button>
            </div>

            <p className="text-center text-sm text-gray-500 pt-6">
              New to CampusChain? <span className="text-cyber-cyan hover:underline cursor-pointer font-bold">Request Access</span>
            </p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button
              type="button"
              onClick={() => setRole(null)}
              className="group flex items-center gap-2 text-gray-400 hover:text-white text-sm font-semibold mb-6 transition"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Return to Identity Selection
            </button>

            <div className="bg-white/5 p-4 rounded-xl border border-white/5 mb-6 text-center">
              <span className="text-gray-400 text-xs uppercase tracking-widest block mb-1">Authenticated Role</span>
              <span className="text-white font-bold capitalize text-lg">{role} Access</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">
                  Institutional Email
                </label>
                <input
                  type="email"
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyber-cyan/50 focus:border-cyber-cyan transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">
                  Access Key
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative group overflow-hidden mt-6"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-cyan to-neon-purple transition-all duration-500 group-hover:scale-105"></div>
              <div className="relative px-8 py-4 bg-transparent text-white font-black text-lg tracking-tight flex items-center justify-center gap-2">
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Initialize Session
                    <UserPlus className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>

            <div className="flex items-center justify-between text-xs text-gray-500 pt-4">
              <span className="hover:text-white cursor-pointer transition">Forgot access key?</span>
              <span className="hover:text-white cursor-pointer transition">Contact Registrar</span>
            </div>
          </form>
        )}
      </div>
      
      {/* Footer Branding */}
      <div className="absolute bottom-10 left-12 group cursor-default">
        <div className="text-white/20 text-xs font-mono group-hover:text-white/40 transition">
          NODE_STATUS: ONLINE<br/>
          CHAIN_ID: 80001 (MUMBAI)
        </div>
      </div>
    </div>
  )
}

