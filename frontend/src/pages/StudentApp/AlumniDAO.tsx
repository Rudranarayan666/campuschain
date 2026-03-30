import { useState } from 'react'
import { Vote, Users, MessageSquare, Info, CheckCircle, XCircle, Timer, Award } from 'lucide-react'

const mockProposals = [
  {
    id: 1,
    title: 'Merit-Based Blockchain Scholarship Fund',
    proposer: 'Alumni Council #12',
    amount: 100000,
    votesFor: 12500,
    votesAgainst: 1200,
    status: 'ACTIVE',
    endDate: '2024-04-15',
    description: 'Establish a transparency-first scholarship fund where disbursement is handled by smart contracts upon verification of GPA > 9.0.',
    category: 'Scholarship'
  },
  {
    id: 2,
    title: 'Campus Solar Grid Expansion',
    proposer: 'Eco-Team Beta',
    amount: 75000,
    votesFor: 8900,
    votesAgainst: 4500,
    status: 'ACTIVE',
    endDate: '2024-04-12',
    description: 'Implementation of additional solar panels on Block C to reach 100% renewable energy for the CS department.',
    category: 'Infrastructure'
  },
  {
    id: 3,
    title: 'Library 24/7 Digital Hub',
    proposer: 'Student Union',
    amount: 50000,
    votesFor: 15000,
    votesAgainst: 100,
    status: 'CLOSED',
    endDate: '2024-03-25',
    description: 'Convert the east wing of the central library into a high-speed digital research hub with 100+ workstations.',
    category: 'Development'
  },
]

export default function AlumniDAO() {
  const [selectedProposal, setSelectedProposal] = useState<number | null>(null)
  const [voted, setVoted] = useState<{ [key: number]: 'for' | 'against' | null }>({})

  const handleVote = (proposalId: number, support: boolean) => {
    setVoted({ ...voted, [proposalId]: support ? 'for' : 'against' })
  }

  const proposal = selectedProposal ? mockProposals.find(p => p.id === selectedProposal) : null
  const totalVotes = (p: typeof mockProposals[0]) => p.votesFor + p.votesAgainst
  const approvalPercent = (p: typeof mockProposals[0]) => Math.round((p.votesFor / totalVotes(p)) * 100)

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2 text-cyber-cyan mb-2">
            <Users className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Governance Protocol</span>
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-white">
            Alumni <span className="text-neon-purple">DAO</span>
          </h1>
          <p className="text-gray-400 font-medium max-w-lg mt-2">
            Participate in the decentralized governance of the university. Vote on scholarship distributions and campus development projects.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Your Voting Power</div>
            <div className="text-2xl font-black text-white">2,500 <span className="text-xs text-cyber-cyan">CPT</span></div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
            <Vote className="text-neon-purple" />
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Proposal List */}
        <div className="lg:col-span-12 space-y-6">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Timer className="w-5 h-5 text-cyber-cyan" />
            Active Governance Cycles
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProposals.map((prop) => (
              <div
                key={prop.id}
                onClick={() => setSelectedProposal(prop.id)}
                className={`group relative glass-card rounded-3xl p-6 border transition-all duration-500 cursor-pointer overflow-hidden ${
                  selectedProposal === prop.id
                    ? 'border-neon-purple/50 bg-neon-purple/5 ring-1 ring-neon-purple/20'
                    : 'border-white/5 hover:border-white/20 hover:bg-white/5'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-2 py-1 rounded-md text-[10px] font-black tracking-widest uppercase ${
                    prop.status === 'ACTIVE' ? 'bg-cyber-cyan/20 text-cyber-cyan' : 'bg-gray-800 text-gray-500'
                  }`}>
                    {prop.status}
                  </span>
                  <span className="text-gray-500 text-[10px] font-mono">#{prop.id}</span>
                </div>

                <h3 className="text-lg font-black text-white mb-2 leading-tight group-hover:text-cyber-cyan transition-colors line-clamp-2">
                  {prop.title}
                </h3>
                <p className="text-gray-500 text-xs mb-6 line-clamp-2 leading-relaxed italic">
                  "{prop.description}"
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-gray-500">Consensus Status</span>
                    <span className="text-white">{approvalPercent(prop)}% Approved</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden flex">
                    <div className="h-full bg-cyber-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]" style={{ width: `${approvalPercent(prop)}%` }}></div>
                    <div className="h-full bg-neon-purple/30" style={{ width: `${100 - approvalPercent(prop)}%` }}></div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-gray-500" />
                    <span className="text-xs font-bold text-gray-400">{prop.amount.toLocaleString()} CPT</span>
                  </div>
                  <div className="text-[10px] font-mono text-gray-600">{prop.endDate}</div>
                </div>

                {selectedProposal === prop.id && (
                   <div className="absolute top-2 right-2 flex gap-1">
                      <div className="w-1 h-1 rounded-full bg-neon-purple animate-pulse"></div>
                      <div className="w-1 h-1 rounded-full bg-neon-purple animate-pulse" style={{ animationDelay: '0.2s'}}></div>
                   </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Proposal Detail Modal-like View */}
        {proposal && (
          <div className="lg:col-span-12 animate-in zoom-in-95 duration-300">
            <div className="glass-card rounded-[40px] p-10 border-white/10 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 blur-[100px] pointer-events-none"></div>
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyber-cyan/10 blur-[100px] pointer-events-none"></div>

               <div className="relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                         <span className="bg-white/5 px-3 py-1 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-widest border border-white/5">Proposal Overview</span>
                         <span className="text-cyber-cyan font-mono text-xs">AuthID: {proposal.proposer}</span>
                      </div>
                      <h2 className="text-4xl font-black text-white tracking-tighter">{proposal.title}</h2>
                    </div>
                    <button onClick={() => setSelectedProposal(null)} className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-500 hover:text-white transition">
                      <XCircle />
                    </button>
                  </div>

                  <div className="grid lg:grid-cols-3 gap-10">
                     <div className="lg:col-span-2 space-y-8">
                        <div>
                           <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">Detailed Mandate</h4>
                           <p className="text-gray-300 text-lg leading-relaxed">{proposal.description}</p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                           <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                              <h5 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Funding Requested</h5>
                              <div className="text-3xl font-black text-white">{proposal.amount.toLocaleString()} <span className="text-sm text-neon-purple">CPT</span></div>
                           </div>
                           <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                              <h5 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Closure Date</h5>
                              <div className="text-3xl font-black text-white">{proposal.endDate}</div>
                           </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                             <MessageSquare className="w-4 h-4" />
                             <span>24 Comments</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                             <Info className="w-4 h-4" />
                             <span>Audit: Passed</span>
                          </div>
                        </div>
                     </div>

                     <div className="space-y-6">
                        <div className="bg-black/20 p-8 rounded-[32px] border border-white/10">
                           <h4 className="text-center text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-8">Consensus Metrics</h4>
                           
                           <div className="space-y-8">
                              <div>
                                 <div className="flex justify-between mb-2">
                                    <span className="text-xs font-black text-green-400 uppercase">Affirmative</span>
                                    <span className="text-sm font-mono text-white">{proposal.votesFor.toLocaleString()}</span>
                                 </div>
                                 <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]" style={{ width: `${approvalPercent(proposal)}%` }}></div>
                                 </div>
                              </div>
                              <div>
                                 <div className="flex justify-between mb-2">
                                    <span className="text-xs font-black text-red-400 uppercase">Negative</span>
                                    <span className="text-sm font-mono text-white">{proposal.votesAgainst.toLocaleString()}</span>
                                 </div>
                                 <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.5)]" style={{ width: `${100 - approvalPercent(proposal)}%` }}></div>
                                 </div>
                              </div>
                           </div>

                           <div className="text-center mt-10">
                              <div className="text-4xl font-black text-white">{approvalPercent(proposal)}%</div>
                              <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Network Approval</div>
                           </div>
                        </div>

                        {proposal.status === 'ACTIVE' && (
                           <div className="grid grid-cols-2 gap-3">
                              <button
                                 onClick={() => handleVote(proposal.id, true)}
                                 className={`flex flex-col items-center justify-center gap-2 py-6 rounded-3xl transition-all duration-300 border ${
                                    voted[proposal.id] === 'for'
                                    ? 'bg-green-400/20 border-green-400 text-green-400 shadow-[0_0_20px_rgba(74,222,128,0.2)]'
                                    : 'bg-white/5 border-white/5 text-gray-500 hover:border-green-400/50 hover:text-green-400'
                                 }`}
                              >
                                 <CheckCircle className="w-6 h-6" />
                                 <span className="text-[10px] font-black uppercase">Approve</span>
                              </button>
                              <button
                                 onClick={() => handleVote(proposal.id, false)}
                                 className={`flex flex-col items-center justify-center gap-2 py-6 rounded-3xl transition-all duration-300 border ${
                                    voted[proposal.id] === 'against'
                                    ? 'bg-red-400/20 border-red-400 text-red-400 shadow-[0_0_20px_rgba(248,113,113,0.2)]'
                                    : 'bg-white/5 border-white/5 text-gray-500 hover:border-red-400/50 hover:text-red-400'
                                 }`}
                              >
                                 <XCircle className="w-6 h-6" />
                                 <span className="text-[10px] font-black uppercase">Reject</span>
                              </button>
                           </div>
                        )}
                     </div>
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
