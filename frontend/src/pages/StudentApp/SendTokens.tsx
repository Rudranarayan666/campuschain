import { useState } from 'react'

export default function SendTokens() {
  const [recipientId, setRecipientId] = useState('')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // TODO: Call contract transfer function
    setTimeout(() => setLoading(false), 1000)
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-2xl p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Send Tokens</h1>
      
      <form onSubmit={handleSend} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recipient Roll Number
          </label>
          <input
            type="text"
            placeholder="e.g., 2022001"
            value={recipientId}
            onChange={(e) => setRecipientId(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount (CPT)
          </label>
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            min="0"
            step="0.01"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
        >
          {loading ? 'Processing...' : 'Send Tokens'}
        </button>
      </form>
    </div>
  )
}
