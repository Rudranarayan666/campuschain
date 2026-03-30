import { useState } from 'react'
import { Scan, CreditCard, Banknote, History, ExternalLink, Zap, ShieldCheck, ArrowRight, User, Terminal } from 'lucide-react'
import { walletApi } from '../../services/api'
import { useAuth, useBlockchain } from '../../hooks/useBlockchain'

export default function POSTerminal() {
  const { user } = useAuth()
  const { balance, history, refresh } = useBlockchain(user?.walletAddress)
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || !user) return

    setLoading(true)
    setIsSuccess(false)
    try {
      await walletApi.transfer({
        to: user.walletAddress,
        amount: parseFloat(amount)
      })
      
      setLoading(false)
      setIsSuccess(true)
      setAmount('')
      refresh()
      setTimeout(() => setIsSuccess(false), 3000)
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Ensure student has sufficient balance.')
      setLoading(false)
    }
  }

  const stats = [
    { label: 'Cycle Transmissions', value: history.length.toString(), icon: Terminal, color: 'text-blue-400' },
    { label: 'Vault Balance', value: `${balance.toLocaleString()} CPT`, icon: CreditCard, color: 'text-green-400' },
    { label: 'Network Royalty', value: '2.5%', icon: Zap, color: 'text-neon-purple' },
    { label: 'Merchant Yield', value: `₹${(balance / 10).toLocaleString()}`, icon: Banknote, color: 'text-yellow-400' },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2 text-yellow-400 mb-2">
            <Terminal className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Vendor Point-of-Sale</span>
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-white">
            Cyber<span className="text-cyber-cyan">POS</span> <span className="text-sm font-mono text-gray-600 block md:inline md:ml-4">Terminal #V-882</span>
          </h1>
          <p className="text-gray-400 font-medium max-w-lg mt-2">
            Accept instant CPT payments from students. Transactions are settled in real-time via the campus liquidity pool.
          </p>
        </div>
        <div className="flex items-center gap-4">
           <div className="bg-cyber-cyan/10 px-6 py-3 rounded-2xl border border-cyber-cyan/20">
              <div className="text-[10px] font-black text-cyber-cyan uppercase tracking-widest mb-1">Network Status</div>
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                 <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]"></div>
                 Polygon Mumbai
              </div>
           </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* QR & Scanner Section */}
        <div className="lg:col-span-5 h-full">
           <div className="glass-card rounded-[40px] p-10 border-white/10 h-full relative overflow-hidden flex flex-col items-center justify-center text-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent animate-pulse"></div>
              
              <h2 className="text-xl font-black text-white uppercase tracking-widest mb-10 flex items-center gap-3">
                 <Scan className="text-cyber-cyan" />
                 Optical Scan
              </h2>

              <div className="relative group cursor-pointer mb-10">
                 {/* Decorative scanner frame */}
                 <div className="absolute -top-4 -left-4 w-12 h-12 border-t-4 border-l-4 border-cyber-cyan rounded-tl-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                 <div className="absolute -top-4 -right-4 w-12 h-12 border-t-4 border-r-4 border-cyber-cyan rounded-tr-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                 <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-4 border-l-4 border-cyber-cyan rounded-bl-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                 <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-4 border-r-4 border-cyber-cyan rounded-br-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                 
                 <div className="bg-black/40 rounded-[32px] w-64 h-64 flex flex-col items-center justify-center border border-white/5 group-hover:border-cyber-cyan/30 transition-all overflow-hidden relative">
                    <div className="w-48 h-48 bg-white p-4 rounded-3xl opacity-90 group-hover:opacity-100 transition-opacity">
                       {/* Mock QR Code */}
                       <div className="w-full h-full border-4 border-black border-dashed flex items-center justify-center">
                          <Zap className="w-12 h-12 text-black opacity-20" />
                       </div>
                    </div>
                    {/* Scanning line animation */}
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-cyber-cyan shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-[scan_3s_ease-in-out_infinite]"></div>
                 </div>
              </div>

              <button className="flex items-center gap-3 bg-white/5 hover:bg-white/10 px-8 py-4 rounded-2xl text-gray-400 hover:text-white font-black text-[10px] uppercase tracking-widest border border-white/5 transition-all">
                 Initialize Camera Hub
                 <ExternalLink className="w-4 h-4" />
              </button>
           </div>
        </div>

        {/* Input & Transaction Section */}
        <div className="lg:col-span-7 h-full">
           <div className="glass-card rounded-[40px] p-10 border-white/10 h-full relative overflow-hidden flex flex-col">
              <h2 className="text-xl font-black text-white uppercase tracking-widest mb-10 flex items-center gap-3">
                 <CreditCard className="text-neon-purple" />
                 Transaction Setup
              </h2>

              <form onSubmit={handleScan} className="flex-1 flex flex-col justify-between space-y-10">
                 <div className="space-y-8">
                    <div>
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4 ml-1">Asset Volume (CPT)</label>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-[32px] px-10 py-8 text-white text-6xl font-black focus:outline-none focus:ring-2 focus:ring-neon-purple/50 transition-all text-center tracking-tighter placeholder:text-gray-800"
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="bg-black/20 p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                          <div className="p-3 rounded-2xl bg-white/5 text-gray-500">
                             <User className="w-5 h-5" />
                          </div>
                          <div>
                             <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Active session</div>
                             <div className="text-white font-bold">{user?.name || 'Standard Guest'}</div>
                          </div>
                       </div>
                       <div className="bg-black/20 p-6 rounded-3xl border border-white/5 flex items-center gap-4">
                          <div className="p-3 rounded-2xl bg-white/5 text-gray-500">
                             <Banknote className="w-5 h-5" />
                          </div>
                          <div>
                             <div className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Fee Protocol</div>
                             <div className="text-white font-bold">L1 - Standard</div>
                          </div>
                       </div>
                    </div>
                 </div>

                 <button
                   type="submit"
                   disabled={loading || !amount || isSuccess}
                   className={`w-full group relative overflow-hidden rounded-[32px] transition-all duration-500 ${isSuccess ? 'bg-green-500' : ''}`}
                 >
                   {!isSuccess && <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-blue-600 transition-transform group-hover:scale-105"></div>}
                   <div className="relative px-8 py-6 flex items-center justify-center gap-3 text-white font-black uppercase tracking-widest text-lg">
                      {loading ? (
                         <div className="flex items-center gap-3">
                           <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                           <span>Authenticating...</span>
                         </div>
                      ) : isSuccess ? (
                         <div className="flex items-center gap-3 animate-in zoom-in-50 duration-300">
                           <ShieldCheck className="w-8 h-8" />
                           <span>Transaction Finalized</span>
                         </div>
                      ) : (
                         <>
                           Execute Payment
                           <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                         </>
                      )}
                   </div>
                 </button>
              </form>
           </div>
        </div>

        {/* Financial Recap Table */}
        <div className="lg:col-span-12">
           <div className="glass-card rounded-[40px] p-8 border-white/10">
              <div className="flex items-center justify-between mb-8 px-4">
                 <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                    <History className="w-5 h-5 text-gray-400" />
                    Terminal Settlement Log
                 </h2>
                 <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Closed Cycle: 2024-03-30</div>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                 {stats.map((stat, idx) => (
                    <div key={idx} className="p-6 rounded-[32px] bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                       <div className={`w-10 h-10 rounded-2xl bg-black/20 flex items-center justify-center mb-4 border border-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                          <stat.icon className="w-5 h-5" />
                       </div>
                       <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest leading-none mb-2">{stat.label}</p>
                       <p className="text-3xl font-black text-white tracking-tighter">{stat.value}</p>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(256px); }
        }
      `}</style>
    </div>
  )
}

