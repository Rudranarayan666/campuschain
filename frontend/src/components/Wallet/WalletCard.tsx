import { CreditCard, ArrowUpRight, ArrowDownLeft } from 'lucide-react'

export default function WalletCard() {
  return (
    <div className="relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-cyan/20 to-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="glass-card rounded-3xl p-8 text-white border border-white/10 relative z-10 bg-black/40 backdrop-blur-xl">
        <div className="flex justify-between items-start mb-12">
          <div>
            <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">Campus Token Wallet</p>
            <p className="text-sm font-mono text-cyan-400/80">0x742d35Cc...f0bEb</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 shadow-inner">
            <CreditCard className="text-cyber-cyan w-6 h-6" />
          </div>
        </div>

        <div className="mb-8">
          <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">Available Balance</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black tracking-tight text-white">50,000</span>
            <span className="text-xl font-bold text-cyber-cyan">CPT</span>
          </div>
        </div>

        <div className="flex gap-4">
          <button className="flex-1 group/btn relative overflow-hidden rounded-xl py-3 text-sm font-black uppercase tracking-widest text-white border border-white/10 hover:border-cyan-400/50 transition-all">
            <div className="absolute inset-0 bg-white/5 group-hover/btn:bg-cyan-400/10 transition-colors"></div>
            <span className="relative flex items-center justify-center gap-2">
              <ArrowDownLeft className="w-4 h-4 text-cyan-400" />
              Receive
            </span>
          </button>
          <button className="flex-1 group/btn relative overflow-hidden rounded-xl py-3 text-sm font-black uppercase tracking-widest text-white border border-white/10 hover:border-purple-400/50 transition-all">
            <div className="absolute inset-0 bg-white/5 group-hover/btn:bg-purple-400/10 transition-colors"></div>
            <span className="relative flex items-center justify-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-purple-400" />
              Send
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
