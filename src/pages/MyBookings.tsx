import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, MapPin, Clock, XCircle, CheckCircle, Car } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'

export default function MyBookings() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming')

  // Mock bookings data
  const upcomingBookings = [
    {
      id: 1,
      vehicle: 'Toyota Corolla',
      image: 'https://via.placeholder.com/300x200?text=Toyota+Corolla',
      pickupDate: '2024-01-15',
      dropoffDate: '2024-01-20',
      pickupLocation: 'Nairobi CBD',
      status: 'confirmed',
      total: 25000,
    },
    {
      id: 2,
      vehicle: 'Nissan X-Trail',
      image: 'https://via.placeholder.com/300x200?text=Nissan+X-Trail',
      pickupDate: '2024-01-25',
      dropoffDate: '2024-01-30',
      pickupLocation: 'Mombasa',
      status: 'pending',
      total: 40000,
    },
  ]

  const pastBookings = [
    {
      id: 3,
      vehicle: 'Mazda Demio',
      image: 'https://via.placeholder.com/300x200?text=Mazda+Demio',
      pickupDate: '2023-12-10',
      dropoffDate: '2023-12-15',
      pickupLocation: 'Kisumu',
      status: 'completed',
      total: 22500,
    },
  ]

  const bookings = activeTab === 'upcoming' ? upcomingBookings : pastBookings

  const getStatusBadge = (status: string) => {
    const badges = {
      confirmed: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle, label: 'Confirmed' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Clock, label: 'Pending' },
      cancelled: { bg: 'bg-red-100', text: 'text-red-800', icon: XCircle, label: 'Cancelled' },
      completed: { bg: 'bg-blue-100', text: 'text-blue-800', icon: CheckCircle, label: 'Completed' },
      onTrip: { bg: 'bg-purple-100', text: 'text-purple-800', icon: Car, label: 'On Trip' },
    }
    const badge = badges[status as keyof typeof badges] || badges.pending
    const Icon = badge.icon
    return (
      <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${badge.bg} ${badge.text}`}>
        <Icon className="w-4 h-4" />
        <span>{badge.label}</span>
      </span>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Bookings</h1>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`pb-4 px-1 font-medium transition-colors ${
            activeTab === 'upcoming'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Upcoming ({upcomingBookings.length})
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`pb-4 px-1 font-medium transition-colors ${
            activeTab === 'past'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Past ({pastBookings.length})
        </button>
      </div>

      {/* Bookings List */}
      {bookings.length === 0 ? (
        <Card className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No {activeTab} bookings found</p>
        </Card>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => (
            <Card key={booking.id} className="hover:shadow-lg transition-shadow">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1">
                  <img
                    src={booking.image}
                    alt={booking.vehicle}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="md:col-span-3">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{booking.vehicle}</h3>
                      {getStatusBadge(booking.status)}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary-600">
                        KES {booking.total.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-5 h-5 mr-2" />
                      <div>
                        <div className="text-sm">Pickup: {booking.pickupDate}</div>
                        <div className="text-sm">Dropoff: {booking.dropoffDate}</div>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 mr-2" />
                      <span>{booking.pickupLocation}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      onClick={() => navigate(`/booking/${booking.id}`)}
                      variant="outline"
                    >
                      View Details
                    </Button>
                    {activeTab === 'upcoming' && booking.status !== 'cancelled' && (
                      <Button
                        variant="secondary"
                        onClick={() => {
                          // Handle cancel booking
                          console.log('Cancel booking', booking.id)
                        }}
                      >
                        Cancel Booking
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      onClick={() => {
                        // Handle contact driver/support
                        console.log('Contact support')
                      }}
                    >
                      Contact Support
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

