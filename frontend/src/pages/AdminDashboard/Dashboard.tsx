import { useState, useEffect } from 'react'
import { Activity, CreditCard, Users, TrendingUp, CheckCircle, Zap, Coins, ArrowUpRight } from 'lucide-react'
import { adminApi, walletApi } from '../../services/api'

export default function Dashboard() {
  const [mintAmount, setMintAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [statsData, setStatsData] = useState<any>(null)
  const [transactions, setTransactions] = useState<any[]>([])

  const fetchData = async () => {
    try {
      const [statsRes, txRes] = await Promise.all([
        adminApi.getStats(),
        walletApi.getHistory('0xAdmin'), // Admin sees all in simulation
      ])
      setStatsData(statsRes.data)
      setTransactions(txRes.data.transactions)
    } catch (error) {
      console.error('Failed to fetch admin data:', error)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 10000)
    return () => clearInterval(interval)
  }, [])

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await adminApi.mint({ 
        recipient: '0xStudent1', // For demo, always mint to student
        amount: parseInt(mintAmount) 
      })
      setMintAmount('')
      fetchData()
      alert('Minting successful! Tokens added to Student Wallet.')
    } catch (error) {
      console.error('Minting failed:', error)
      alert('Minting failed. Check logs.')
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    { label: 'Total Ecosystem Users', value: statsData?.totalUsers || '...', change: '+12.5%', icon: Users, color: 'text-cyber-cyan' },
    { label: 'Active Web3 Wallets', value: statsData?.activeWallets || '...', change: '+8.2%', icon: Activity, color: 'text-neon-purple' },
    { label: 'Circulating Supply', value: `${(statsData?.totalTokensMinted / 1000000).toFixed(1)}M CPT` || '...', change: '+5.1%', icon: Coins, color: 'text-yellow-400' },
    { label: 'Protocol Revenue', value: statsData?.totalFeesCollected ? `₹${(statsData.totalFeesCollected / 100).toFixed(1)}L` : '...', change: '+15.4%', icon: TrendingUp, color: 'text-green-400' },
  ]

  return (
    <div className="space-y-10">
      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="glass-card rounded-[32px] p-8 border-white/5 hover:border-white/10 transition-all duration-300 group">
              <div className="flex justify-between items-start mb-6">
                 <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${stat.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                 </div>
                 <span className="flex items-center gap-1 text-[10px] font-black text-green-400 bg-green-400/10 px-2 py-1 rounded-md">
                    <ArrowUpRight className="w-3 h-3" />
                    {stat.change}
                 </span>
              </div>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-black text-white mt-1 tracking-tighter">{stat.value}</p>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Token Minting Console */}
        <div className="lg:col-span-12">
           <div className="glass-card rounded-[40px] p-10 border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-neon-purple/5 blur-[120px] pointer-events-none"></div>
              
              <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                 <div>
                    <div className="flex items-center gap-2 text-neon-purple mb-4">
                       <Zap className="w-5 h-5 fill-neon-purple/20" />
                       <span className="text-[10px] font-black uppercase tracking-[0.3em]">Monetary Policy Console</span>
                    </div>
                    <h2 className="text-5xl font-black text-white tracking-tighter mb-6">Mint Ecosystem <span className="text-cyber-cyan">Liquidity</span></h2>
                    <p className="text-gray-400 font-medium text-lg leading-relaxed mb-8">
                       Authorized university administrators can expand the token supply to facilitate scholarship disbursements or campus rewards. All minting operations are recorded on the public ledger.
                    </p>
                    
                    <div className="flex gap-4">
                       <div className="bg-white/5 px-4 py-2 rounded-xl text-[10px] font-black text-gray-400 uppercase tracking-widest border border-white/5">Supply Cap: 10M CPT</div>
                       <div className="bg-white/5 px-4 py-2 rounded-xl text-[10px] font-black text-gray-400 uppercase tracking-widest border border-white/5">Reserve: 2.5M CPT</div>
                    </div>
                 </div>

                 <form onSubmit={handleMint} className="bg-black/20 p-8 rounded-[32px] border border-white/10">
                    <div className="space-y-6">
                       <div>
                          <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 ml-1">Asset Quantity (CPT)</label>
                          <input
                            type="number"
                            placeholder="Ex: 50,000"
                            value={mintAmount}
                            onChange={(e) => setMintAmount(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-xl font-bold focus:outline-none focus:ring-2 focus:ring-cyber-cyan/50 transition-all"
                            min="1"
                            required
                          />
                       </div>

                       <div className="p-6 rounded-2xl bg-cyber-cyan/5 border border-cyber-cyan/10">
                          <div className="text-[10px] font-black text-cyber-cyan uppercase tracking-widest mb-1">Projected Total Supply</div>
                          <div className="text-3xl font-black text-white">{(1200000 + (parseInt(mintAmount) || 0)).toLocaleString()} <span className="text-sm">CPT</span></div>
                       </div>

                       <button
                         type="submit"
                         disabled={loading || !mintAmount}
                         className="w-full group relative overflow-hidden rounded-2xl"
                       >
                         <div className="absolute inset-0 bg-gradient-to-r from-cyber-cyan to-blue-500 transition-transform group-hover:scale-105"></div>
                         <div className="relative px-8 py-4 flex items-center justify-center gap-3 text-black font-black uppercase tracking-widest text-sm">
                            {loading ? (
                              <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
                            ) : (
                              <>
                                Execute Mint Protocol
                                <CreditCard className="w-5 h-5" />
                              </>
                            )}
                         </div>
                       </button>
                    </div>
                 </form>
              </div>
           </div>
        </div>

        {/* Global Activity Ledger */}
        <div className="lg:col-span-12">
           <div className="glass-card rounded-[40px] p-10 border-white/10">
              <div className="flex justify-between items-end mb-10">
                 <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">System Logs</h2>
                    <p className="text-gray-500 text-sm font-medium">Real-time monitoring of campus-wide financial events.</p>
                 </div>
                 <button className="text-[10px] font-black text-cyber-cyan uppercase tracking-widest hover:underline">Export Data</button>
              </div>

              <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse">
                    <thead>
                       <tr className="border-b border-white/5">
                          <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest px-4">Entity</th>
                          <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest px-4">Classification</th>
                          <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest px-4">Volume</th>
                          <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest px-4">Validation</th>
                          <th className="pb-4 text-[10px] font-black text-gray-500 uppercase tracking-widest px-4 text-right">Timestamp</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {transactions.length > 0 ? (
                          transactions.map((tx, idx) => (
                            <tr key={tx.hash || idx} className="group hover:bg-white/5 transition-colors">
                               <td className="py-6 px-4">
                                  <div className="text-white font-bold text-sm tracking-tight">
                                    {tx.from === '0x0000000000000000000000000000000000000000' ? 'SYSTEM' : tx.from.slice(0, 10)}...
                                  </div>
                               </td>
                               <td className="py-6 px-4">
                                  <span className="bg-white/5 px-3 py-1 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-tighter border border-white/5">
                                     {tx.type}
                                  </span>
                               </td>
                               <td className="py-6 px-4 font-mono text-sm text-cyber-cyan font-bold">{tx.amount.toLocaleString()} CPT</td>
                               <td className="py-6 px-4">
                                  <div className="flex items-center gap-2">
                                     <CheckCircle className="w-3 h-3 text-green-400" />
                                     <span className={`text-[10px] font-black text-green-400`}>
                                        SUCCESS
                                     </span>
                                  </div>
                               </td>
                               <td className="py-6 px-4 text-right text-gray-500 text-[10px] font-mono">
                                 {new Date(tx.timestamp).toLocaleTimeString()}
                               </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={5} className="py-10 text-center text-gray-600 text-sm font-medium">
                              No system activity detected on ledger.
                            </td>
                          </tr>
                        )}
                     </tbody>
                 </table>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}

