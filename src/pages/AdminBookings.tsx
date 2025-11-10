import { useState } from 'react'
import { Search, CheckCircle, XCircle, User, Download, Clock } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function AdminBookings() {
  const [bookings] = useState([
    { id: 1, userId: 'U001', user: 'John Doe', vehicle: 'Toyota Corolla', type: 'Car', pickupDate: '2024-01-15', dropoffDate: '2024-01-20', status: 'pending', price: 25000, driver: null },
    { id: 2, userId: 'U002', user: 'Jane Smith', vehicle: 'Nissan X-Trail', type: 'SUV', pickupDate: '2024-01-16', dropoffDate: '2024-01-22', status: 'confirmed', price: 40000, driver: 'John Kamau' },
    { id: 3, userId: 'U003', user: 'Mike Johnson', vehicle: 'Mazda Demio', type: 'Car', pickupDate: '2024-01-14', dropoffDate: '2024-01-18', status: 'onTrip', price: 22500, driver: 'Peter Mwangi' },
    { id: 4, userId: 'U004', user: 'Sarah Williams', vehicle: 'Honda CR-V', type: 'SUV', pickupDate: '2024-01-17', dropoffDate: '2024-01-25', status: 'pending', price: 60000, driver: null },
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterType, setFilterType] = useState('')
  const [selectedBooking, setSelectedBooking] = useState<number | null>(null)

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.vehicle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !filterStatus || booking.status === filterStatus
    const matchesType = !filterType || booking.type === filterType
    return matchesSearch && matchesStatus && matchesType
  })

  const handleApprove = (id: number) => {
    if (window.confirm('Approve this booking?')) {
      console.log('Approve booking', id)
    }
  }

  const handleReject = (id: number) => {
    if (window.confirm('Reject this booking?')) {
      console.log('Reject booking', id)
    }
  }

  const handleAssignDriver = (id: number) => {
    setSelectedBooking(id)
    // Open driver assignment modal
  }

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon: any }> = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Clock },
      confirmed: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle },
      onTrip: { bg: 'bg-blue-100', text: 'text-blue-800', icon: User },
      cancelled: { bg: 'bg-red-100', text: 'text-red-800', icon: XCircle },
    }
    const badge = badges[status] || badges.pending
    const Icon = badge.icon
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}>
        <Icon className="w-3 h-3" />
        <span>{status}</span>
      </span>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Bookings Management</h1>
        <Button variant="outline" className="flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </Button>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by user or vehicle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-field"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="onTrip">On Trip</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="input-field"
          >
            <option value="">All Types</option>
            <option value="Car">Car</option>
            <option value="SUV">SUV</option>
            <option value="PSV">PSV</option>
          </select>
        </div>
      </Card>

      {/* Bookings Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Booking ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">User</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Vehicle</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Dates</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Driver</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Price</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium">#{booking.id}</td>
                  <td className="py-3 px-4 text-sm">{booking.user}</td>
                  <td className="py-3 px-4 text-sm">
                    <div>
                      <div className="font-medium">{booking.vehicle}</div>
                      <div className="text-gray-600 text-xs">{booking.type}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div>{booking.pickupDate}</div>
                    <div className="text-gray-600 text-xs">to {booking.dropoffDate}</div>
                  </td>
                  <td className="py-3 px-4 text-sm">{getStatusBadge(booking.status)}</td>
                  <td className="py-3 px-4 text-sm">
                    {booking.driver ? (
                      <span className="text-gray-700">{booking.driver}</span>
                    ) : (
                      <span className="text-gray-400">Not assigned</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-sm font-medium">KES {booking.price.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex flex-wrap gap-2">
                      {booking.status === 'pending' && (
                        <>
                          <Button
                            variant="outline"
                            className="text-xs py-1 px-2"
                            onClick={() => handleApprove(booking.id)}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="secondary"
                            className="text-xs py-1 px-2"
                            onClick={() => handleReject(booking.id)}
                          >
                            Reject
                          </Button>
                        </>
                      )}
                      {!booking.driver && booking.status === 'confirmed' && (
                        <Button
                          variant="outline"
                          className="text-xs py-1 px-2"
                          onClick={() => handleAssignDriver(booking.id)}
                        >
                          Assign Driver
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        className="text-xs py-1 px-2"
                        onClick={() => console.log('View booking', booking.id)}
                      >
                        View
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {filteredBookings.length === 0 && (
        <Card className="text-center py-12">
          <p className="text-gray-600">No bookings found</p>
        </Card>
      )}

      {/* Driver Assignment Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Assign Driver</h2>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Driver</label>
                <select className="input-field">
                  <option>John Kamau</option>
                  <option>Peter Mwangi</option>
                  <option>David Ochieng</option>
                </select>
              </div>
              <div className="flex space-x-4">
                <Button className="flex-1">Assign</Button>
                <Button variant="outline" onClick={() => setSelectedBooking(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

