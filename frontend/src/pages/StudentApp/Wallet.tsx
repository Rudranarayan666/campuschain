import { useState } from 'react'
import WalletCard from '../../components/Wallet/WalletCard'
import BalanceDisplay from '../../components/Wallet/BalanceDisplay'
import QRCode from '../../components/Wallet/QRCode'
import { ArrowUpRight, ArrowDownLeft, Zap, ShieldCheck, History } from 'lucide-react'

export default function Wallet() {
  const [walletAddress] = useState('0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb')
  const [balance] = useState(50000)
  const [qrValue] = useState(`ethereum:${walletAddress}`)

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-6xl font-black tracking-tighter text-white mb-2">
            Universal <span className="text-cyber-cyan">Wallet</span>
          </h1>
          <p className="text-gray-400 font-medium max-w-lg">
            Manage your CampusTokens (CPT), pay digital fees, and track your university spending on the Polygon blockchain.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="glass-card px-4 py-2 rounded-xl border-cyan-500/20 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-xs font-black uppercase tracking-widest text-white">L2 Powered</span>
          </div>
          <div className="glass-card px-4 py-2 rounded-xl border-green-500/20 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            <span className="text-xs font-black uppercase tracking-widest text-white">Verified</span>
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Main Wallet Area */}
        <div className="lg:col-span-8 space-y-8">
          <WalletCard />
          <BalanceDisplay balance={balance} />
          
          <div className="glass-card rounded-3xl p-8 border-white/5">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <History className="text-gray-400 w-5 h-5" />
                </div>
                <h2 className="text-xl font-black text-white uppercase tracking-tight">Recent Activity</h2>
              </div>
              <button className="text-xs font-black text-cyber-cyan uppercase tracking-widest hover:underline">View All</button>
            </div>
            
            <div className="space-y-4">
              {[
                { type: 'RECEIVED', from: 'University Treasury', amount: '+2,500', time: '2 hours ago', icon: ArrowDownLeft, color: 'text-green-400' },
                { type: 'SENT', to: 'Campus Cafeteria', amount: '-45.00', time: 'Yesterday', icon: ArrowUpRight, color: 'text-white' },
                { type: 'FEE_PAY', to: 'Hostel Block A', amount: '-12,000', time: '3 days ago', icon: ShieldCheck, color: 'text-white' },
              ].map((tx, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      <tx.icon className="w-4 h-4 text-gray-400" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm tracking-tight">{tx.type}</div>
                      <div className="text-gray-500 text-xs font-medium">{tx.from || tx.to} • {tx.time}</div>
                    </div>
                  </div>
                  <div className={`font-black ${tx.color} tracking-tight`}>
                    {tx.amount} <span className="text-[10px] text-gray-500">CPT</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar / Identity Area */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card rounded-3xl p-8 border-white/5 flex flex-col items-center">
            <h3 className="text-lg font-black text-white uppercase tracking-widest mb-6 border-b border-white/5 w-full text-center pb-4">Receive Assets</h3>
            <div className="bg-white p-4 rounded-3xl mb-6 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
              <QRCode value={qrValue} />
            </div>
            <p className="text-gray-500 text-center text-xs font-medium px-4">
              Scan this dynamic QR code to receive CPT tokens directly to your university-issued identity. 
            </p>
            <div className="mt-8 pt-6 border-t border-white/5 w-full">
               <div className="flex flex-col gap-3">
                 <div className="flex justify-between text-xs">
                   <span className="text-gray-500">Network</span>
                   <span className="text-white font-bold">Polygon Mumbai</span>
                 </div>
                 <div className="flex justify-between text-xs">
                   <span className="text-gray-500">Node Status</span>
                   <span className="text-green-400 font-bold">SYMBOLS_SYNCED</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

