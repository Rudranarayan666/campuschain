interface Props {
  balance: number
}

export default function BalanceDisplay({ balance }: Props) {
  return (
    <div className="glass-card rounded-2xl p-6 border border-white/5 mt-8">
      <div className="grid grid-cols-3 gap-6">
        <div className="text-center md:text-left">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Unlocked</p>
          <div className="flex items-baseline justify-center md:justify-start gap-1">
            <p className="text-2xl font-black text-white">{balance.toLocaleString()}</p>
            <p className="text-[10px] font-bold text-cyber-cyan">CPT</p>
          </div>
        </div>
        <div className="text-center md:text-left border-l border-white/5 pl-6">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Staked</p>
          <div className="flex items-baseline justify-center md:justify-start gap-1">
            <p className="text-2xl font-black text-white">5,000</p>
            <p className="text-[10px] font-bold text-neon-purple">CPT</p>
          </div>
        </div>
        <div className="text-center md:text-left border-l border-white/5 pl-6">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Processing</p>
          <div className="flex items-baseline justify-center md:justify-start gap-1">
            <p className="text-2xl font-black text-white">0</p>
            <p className="text-[10px] font-bold text-gray-600">CPT</p>
          </div>
        </div>
      </div>
    </div>
  )
}
