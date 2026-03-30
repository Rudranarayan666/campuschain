import { useState } from 'react'
import { Leaf, Send, BarChart, History, ShieldCheck, Zap, MoreVertical, Recycle, Bike, FileText } from 'lucide-react'

const ecoActions = [
  { id: 1, name: 'Campus Reforestation', description: 'Participate in the weekend tree planting drive at Block D.', reward: 500, icon: Leaf },
  { id: 2, name: 'Zero-Waste Challenge', description: 'Log 7 days with zero single-use plastic consumption.', reward: 350, icon: Recycle },
  { id: 3, name: 'Sustainable Commute', description: 'Cycle to campus for 5 consecutive days.', reward: 150, icon: Bike },
  { id: 4, name: 'Digital Exam Pilot', description: 'Opt-in for fully paperless examinations this semester.', reward: 1000, icon: FileText },
]

export default function CarbonRewards() {
  const [submissions, setSubmissions] = useState([
    { id: 1, action: 'Campus Reforestation', date: '2024-03-28', status: 'VERIFIED', reward: 500 },
    { id: 2, action: 'Sustainable Commute', date: '2024-03-25', status: 'VERIFIED', reward: 150 },
  ])

  const [monthlyPoints] = useState(1250)
  const [selectedAction, setSelectedAction] = useState<number | null>(null)
  const [evidence, setEvidence] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedAction) return

    setLoading(true)
    setTimeout(() => {
      const action = ecoActions.find(a => a.id === selectedAction)
      if (action) {
        setSubmissions([
          {
            id: submissions.length + 1,
            action: action.name,
            date: new Date().toISOString().split('T')[0],
            status: 'PENDING',
            reward: 0,
          },
          ...submissions,
        ])
      }
      setSelectedAction(null)
      setEvidence('')
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2 text-green-400 mb-2">
            <Leaf className="w-4 h-4 fill-green-400/20" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Sustainability Ledger</span>
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-white">
            Eco <span className="text-emerald-400">Rewards</span>
          </h1>
          <p className="text-gray-400 font-medium max-w-lg mt-2">
            Earn rewards for taking environmentally friendly actions on campus. Your carbon footprint reduction is verified on-chain.
          </p>
        </div>
        <div className="flex items-center gap-4">
           <div className="bg-green-400/10 px-6 py-4 rounded-[32px] border border-green-500/20 text-center">
              <div className="text-[10px] font-black text-green-500 uppercase tracking-widest mb-1">Impact Score</div>
              <div className="text-4xl font-black text-white">{monthlyPoints}</div>
           </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Eco Actions List */}
        <div className="lg:col-span-12 space-y-6">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-400" />
            Open Impact Quests
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecoActions.map((action) => {
               const Icon = action.icon;
               return (
                  <div
                    key={action.id}
                    onClick={() => setSelectedAction(action.id)}
                    className={`group glass-card rounded-3xl p-6 border transition-all duration-500 cursor-pointer ${
                      selectedAction === action.id
                        ? 'border-green-400/50 bg-green-400/5 ring-1 ring-green-400/20'
                        : 'border-white/5 hover:border-white/20 hover:bg-white/5'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 mb-6 group-hover:scale-110 transition-transform">
                       <Icon className={selectedAction === action.id ? 'text-green-400' : 'text-gray-400'} />
                    </div>
                    <h3 className="text-lg font-black text-white mb-2 leading-tight">{action.name}</h3>
                    <p className="text-gray-500 text-xs mb-6 line-clamp-2">{action.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                       <span className="text-sm font-black text-green-400">+{action.reward} CPT</span>
                       <div className="text-[10px] font-black text-gray-500 uppercase">QUEST</div>
                    </div>
                  </div>
               )
            })}
          </div>
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-7">
           <div className="glass-card rounded-[40px] p-10 border-white/10 h-full">
              <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-8 flex items-center gap-3">
                 <Send className="w-6 h-6 text-cyan-400" />
                 Verification Portal
              </h2>

              {selectedAction ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                   <div className="bg-white/5 p-6 rounded-3xl border border-white/5 mb-6">
                      <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Selected Quest</div>
                      <div className="text-xl font-black text-white">{ecoActions.find(a => a.id === selectedAction)?.name}</div>
                   </div>

                   <div className="space-y-4">
                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest ml-1">Evidence Documentation</label>
                      <textarea
                        placeholder="Provide details or a link to your verification image..."
                        value={evidence}
                        onChange={(e) => setEvidence(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-5 text-white focus:outline-none focus:ring-2 focus:ring-green-400/50 resize-none h-40 transition-all font-medium"
                        required
                      />
                   </div>

                   <button
                     type="submit"
                     disabled={loading || !evidence}
                     className="w-full group relative overflow-hidden rounded-3xl"
                   >
                     <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 transition-transform group-hover:scale-105"></div>
                     <div className="relative px-8 py-5 flex items-center justify-center gap-3 text-white font-black uppercase tracking-widest">
                        {loading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                          <>
                            Submit Proof of Work
                            <ShieldCheck className="w-5 h-5" />
                          </>
                        )}
                     </div>
                   </button>
                </form>
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-center opacity-50">
                   <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center mb-4">
                      <Leaf className="w-8 h-8 text-gray-600" />
                   </div>
                   <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Select a quest to initiate verification</p>
                </div>
              )}
           </div>
        </div>

        {/* History Table */}
        <div className="lg:col-span-5">
           <div className="glass-card rounded-[40px] p-8 border-white/10 h-full">
              <div className="flex items-center justify-between mb-8 px-2">
                 <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-3">
                    <History className="w-5 h-5 text-gray-400" />
                    Ledger
                 </h2>
                 <button className="text-gray-500 hover:text-white transition"><MoreVertical className="w-4 h-4" /></button>
              </div>

              <div className="space-y-4">
                 {submissions.map((sub) => (
                    <div key={sub.id} className="flex items-center justify-between p-5 rounded-[24px] bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                       <div className="flex items-center gap-4">
                          <div className={`w-2 h-2 rounded-full ${sub.status === 'VERIFIED' ? 'bg-green-400' : 'bg-yellow-400 animate-pulse'}`}></div>
                          <div>
                             <div className="text-white font-bold text-sm leading-none mb-1">{sub.action}</div>
                             <div className="text-gray-500 text-[10px] font-mono">{sub.date}</div>
                          </div>
                       </div>
                       <div className="text-right">
                          <div className={`text-sm font-black tracking-tight ${sub.status === 'VERIFIED' ? 'text-green-400' : 'text-yellow-400'}`}>
                             {sub.reward > 0 ? `+${sub.reward}` : '---'}
                          </div>
                          <div className="text-[8px] font-black uppercase text-gray-600 tracking-tighter">{sub.status}</div>
                       </div>
                    </div>
                 ))}
              </div>

              <div className="mt-8 p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                 <div className="flex items-center gap-3 mb-2">
                    <BarChart className="w-4 h-4 text-blue-400" />
                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Leaderboard Status</span>
                 </div>
                 <div className="text-white font-bold text-sm">Ranked #7 <span className="text-gray-500 font-normal">among 500 students</span></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}
