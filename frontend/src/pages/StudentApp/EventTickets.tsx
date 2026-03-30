import { useState } from 'react'

const events = [
  {
    id: 1,
    name: 'Annual Fest 2024',
    date: '2024-04-15',
    price: 500,
    capacity: 1000,
    sold: 750,
  },
  {
    id: 2,
    name: 'Tech Summit',
    date: '2024-05-10',
    price: 300,
    capacity: 500,
    sold: 320,
  },
  {
    id: 3,
    name: 'Sports Championship',
    date: '2024-06-20',
    price: 200,
    capacity: 2000,
    sold: 1200,
  },
]

export default function EventTickets() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(false)

  const handleBuy = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedEvent) return
    
    setLoading(true)
    // TODO: Call contract minting function
    setTimeout(() => setLoading(false), 1000)
  }

  const event = events.find(e => e.id === selectedEvent)

  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">Event Tickets (NFT)</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {events.map(evt => (
          <div
            key={evt.id}
            onClick={() => setSelectedEvent(evt.id)}
            className={`bg-white rounded-lg shadow-lg p-6 cursor-pointer transition transform hover:scale-105 ${
              selectedEvent === evt.id ? 'ring-4 ring-purple-600' : ''
            }`}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2">{evt.name}</h3>
            <p className="text-gray-600 mb-4">📅 {evt.date}</p>
            <div className="mb-4">
              <p className="text-2xl font-bold text-purple-600">₹ {evt.price}</p>
              <p className="text-sm text-gray-600">
                {evt.capacity - evt.sold} seats left
              </p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full"
                style={{ width: `${(evt.sold / evt.capacity) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {event && (
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Buy Ticket: {event.name}
          </h2>
          
          <form onSubmit={handleBuy} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                max={event.capacity - event.sold}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-gray-700">Total Cost</p>
              <p className="text-3xl font-bold text-purple-600">
                ₹ {(event.price * quantity).toLocaleString()}
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || event.sold >= event.capacity}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
            >
              {loading ? 'Processing...' : 'Buy Ticket'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
