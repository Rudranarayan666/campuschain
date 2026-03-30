import { useState } from 'react'

const feeCategories = [
  { id: 'TUITION', label: 'Tuition Fee', amount: 50000 },
  { id: 'HOSTEL', label: 'Hostel Fee', amount: 30000 },
  { id: 'LIBRARY', label: 'Library Fee', amount: 5000 },
  { id: 'CANTEEN', label: 'Canteen Prepaid', amount: 10000 },
  { id: 'EVENT', label: 'Event Fee', amount: 5000 },
]

export default function PayFees() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [loading, setLoading] = useState(false)

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCategory) return
    
    setLoading(true)
    // TODO: Call contract payment function
    setTimeout(() => setLoading(false), 1000)
  }

  const selected = feeCategories.find(c => c.id === selectedCategory)

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-2xl p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Pay Fees</h1>

      <form onSubmit={handlePay} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Select Fee Category
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {feeCategories.map(category => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 rounded-lg border-2 text-left transition ${
                  selectedCategory === category.id
                    ? 'border-purple-600 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                <p className="font-semibold text-gray-900">{category.label}</p>
                <p className="text-purple-600 font-bold mt-1">₹ {category.amount.toLocaleString()}</p>
              </button>
            ))}
          </div>
        </div>

        {selected && (
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-gray-700">Amount to Pay</p>
            <p className="text-3xl font-bold text-purple-600">₹ {selected.amount.toLocaleString()}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={!selectedCategory || loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
        >
          {loading ? 'Processing...' : 'Pay Now'}
        </button>
      </form>
    </div>
  )
}
