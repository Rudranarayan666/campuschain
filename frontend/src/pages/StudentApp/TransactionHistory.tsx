import { useState } from 'react'

const mockTransactions = [
  {
    id: '0x123abc...',
    type: 'SENT',
    description: 'Transfer to Roll#2022045',
    amount: -1000,
    date: '2024-03-28',
    status: 'SUCCESS',
  },
  {
    id: '0x456def...',
    type: 'RECEIVED',
    description: 'Received from Canteen',
    amount: -5000,
    date: '2024-03-27',
    status: 'SUCCESS',
  },
  {
    id: '0x789ghi...',
    type: 'FEE',
    description: 'Tuition Fee Payment',
    amount: -50000,
    date: '2024-03-25',
    status: 'SUCCESS',
  },
  {
    id: '0xabcjkl...',
    type: 'REWARD',
    description: 'Carbon Reward - Tree Planting',
    amount: 500,
    date: '2024-03-24',
    status: 'SUCCESS',
  },
]

export default function TransactionHistory() {
  const [selectedTx, setSelectedTx] = useState<typeof mockTransactions[0] | null>(null)

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8">Transaction History</h1>

      <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Description</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Amount</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  onClick={() => setSelectedTx(tx)}
                  className="hover:bg-gray-50 cursor-pointer transition"
                >
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{tx.description}</td>
                  <td className="px-6 py-4 text-sm font-semibold">
                    <span className={tx.amount < 0 ? 'text-red-600' : 'text-green-600'}>
                      {tx.amount > 0 ? '+' : ''}{tx.amount}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{tx.date}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-800">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedTx && (
        <div className="mt-8 bg-white rounded-lg shadow-2xl p-8">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Transaction Details</h2>
            <button
              onClick={() => setSelectedTx(null)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Transaction ID</p>
              <p className="font-mono text-gray-900 break-all">{selectedTx.id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Amount</p>
              <p className={`text-2xl font-bold ${selectedTx.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                {selectedTx.amount > 0 ? '+' : ''}{selectedTx.amount}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Date</p>
              <p className="font-semibold text-gray-900">{selectedTx.date}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Status</p>
              <p className="font-semibold text-green-600">{selectedTx.status}</p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <a
              href={`https://mumbai.polygonscan.com/tx/${selectedTx.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:text-purple-700 font-semibold"
            >
              View on PolygonScan →
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
