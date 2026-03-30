import { useState } from 'react'
import { GraduationCap, ClipboardCheck, ArrowRight, Shield, Plus, X, User, DollarSign, BarChart2, Calendar } from 'lucide-react'

export default function ScholarshipManagement() {
  const [scholarships, setScholarships] = useState([
    {
      id: 1,
      student: 'Roll#2022001',
      amount: 10000,
      minCGPA: 3.5,
      minAttendance: 75,
      status: 'PENDING',
      releaseDate: '2024-04-30',
    },
    {
      id: 2,
      student: 'Roll#2022045',
      amount: 15000,
      minCGPA: 3.8,
      minAttendance: 80,
      status: 'RELEASED',
      releaseDate: '2024-03-20',
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    student: '',
    amount: '',
    minCGPA: '',
    minAttendance: '',
  })

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    const newSch = {
      id: scholarships.length + 1,
      student: `Roll#${formData.student}`,
      amount: parseInt(formData.amount),
      minCGPA: parseFloat(formData.minCGPA),
      minAttendance: parseInt(formData.minAttendance),
      status: 'PENDING',
      releaseDate: '2024-05-15',
    }
    setScholarships([newSch, ...scholarships])
    setShowForm(false)
    setFormData({ student: '', amount: '', minCGPA: '', minAttendance: '' })
  }

  const handleRelease = (id: number) => {
    setScholarships(
      scholarships.map(s => s.id === id ? { ...s, status: 'RELEASED', releaseDate: new Date().toLocaleDateString() } : s)
    )
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2 text-cyber-cyan mb-2">
            <Shield className="w-4 h-4 fill-cyber-cyan/20" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Smart Contract Audit</span>
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-white">
            Scholarship <span className="text-neon-purple">Registry</span>
          </h1>
          <p className="text-gray-400 font-medium max-w-lg mt-2">
            Configure decentralized scholarship protocols with automated disbursement rules based on academic performance.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className={`group flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 ${
            showForm 
              ? 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20' 
              : 'bg-cyber-cyan text-black shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]'
          }`}
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? 'Abort Operation' : 'Initialize Protocol'}
        </button>
      </header>

      {showForm && (
        <div className="animate-in slide-in-from-top-8 duration-500">
          <div className="glass-card rounded-[40px] p-10 border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/5 blur-[100px] pointer-events-none"></div>
            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-10 flex items-center gap-3">
               <GraduationCap className="text-neon-purple" />
               New Disbursement Rule
            </h3>

            <form onSubmit={handleCreate} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                     <User className="w-3 h-3" /> Target Entity (Roll #)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 2022001"
                    value={formData.student}
                    onChange={(e) => setFormData({ ...formData, student: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:outline-none focus:ring-2 focus:ring-neon-purple/50 transition-all placeholder:text-gray-700"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                     <DollarSign className="w-3 h-3" /> Allocation (CPT)
                  </label>
                  <input
                    type="number"
                    placeholder="10000"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:outline-none focus:ring-2 focus:ring-neon-purple/50 transition-all placeholder:text-gray-700"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                     <BarChart2 className="w-3 h-3" /> CGPA Threshold
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    placeholder="8.50"
                    value={formData.minCGPA}
                    onChange={(e) => setFormData({ ...formData, minCGPA: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:outline-none focus:ring-2 focus:ring-neon-purple/50 transition-all placeholder:text-gray-700"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                     <Calendar className="w-3 h-3" /> Attendance Quota (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="75"
                    value={formData.minAttendance}
                    onChange={(e) => setFormData({ ...formData, minAttendance: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:outline-none focus:ring-2 focus:ring-neon-purple/50 transition-all placeholder:text-gray-700"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full group relative overflow-hidden rounded-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-pink-500 transition-transform group-hover:scale-105"></div>
                <div className="relative px-8 py-5 flex items-center justify-center gap-3 text-white font-black uppercase tracking-widest text-sm">
                   Commit Rule to Ledger
                   <ArrowRight className="w-5 h-5" />
                </div>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Scholarships Ledger */}
      <div className="glass-card rounded-[40px] border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Protocol ID</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Student</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Asset Volume</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">Validation Criteria</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">State</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {scholarships.map((sch) => (
                <tr key={sch.id} className="group hover:bg-white/5 transition-colors">
                  <td className="px-8 py-6 font-mono text-[10px] text-gray-500">SCH-{String(sch.id).padStart(4, '0')}</td>
                  <td className="px-8 py-6 text-white font-bold text-sm tracking-tight">{sch.student}</td>
                  <td className="px-8 py-6 font-black text-cyber-cyan">{sch.amount.toLocaleString()} <span className="text-[10px]">CPT</span></td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1">
                       <span className="text-xs text-gray-400 font-medium whitespace-nowrap flex items-center gap-1.5">
                          <BarChart2 className="w-3 h-3 text-neon-purple" /> CGPA {sch.minCGPA}
                       </span>
                       <span className="text-xs text-gray-400 font-medium whitespace-nowrap flex items-center gap-1.5">
                          <Calendar className="w-3 h-3 text-neon-purple" /> {sch.minAttendance}% Attendance
                       </span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                       <div className={`w-1.5 h-1.5 rounded-full ${sch.status === 'RELEASED' ? 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]' : 'bg-yellow-400 animate-pulse'}`}></div>
                       <span className={`text-[10px] font-black uppercase tracking-tighter ${
                        sch.status === 'RELEASED' ? 'text-green-400' : 'text-yellow-400'
                      }`}>
                        {sch.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    {sch.status === 'PENDING' && (
                      <button
                        onClick={() => handleRelease(sch.id)}
                        className="group/btn flex items-center gap-2 ml-auto bg-white/5 px-4 py-2 rounded-xl text-[10px] font-black uppercase text-cyber-cyan border border-cyber-cyan/30 hover:bg-cyber-cyan hover:text-black transition-all"
                      >
                         Release
                         <ClipboardCheck className="w-3 h-3" />
                      </button>
                    )}
                    {sch.status === 'RELEASED' && (
                      <span className="text-gray-500 text-[10px] font-mono">{sch.releaseDate}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

