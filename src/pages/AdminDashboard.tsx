import { useNavigate } from 'react-router-dom'
import { Car, Calendar, DollarSign, TrendingUp, Plus, CheckCircle, Clock } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'

export default function AdminDashboard() {
  const navigate = useNavigate()

  // Mock data
  const kpis = [
    { label: 'Total Vehicles', value: '45', icon: Car, color: 'bg-blue-100 text-blue-600' },
    { label: 'Bookings Today', value: '12', icon: Calendar, color: 'bg-green-100 text-green-600' },
    { label: 'Revenue (This Month)', value: 'KES 2.4M', icon: DollarSign, color: 'bg-purple-100 text-purple-600' },
    { label: 'Active Trips', value: '8', icon: TrendingUp, color: 'bg-orange-100 text-orange-600' },
  ]

  const recentBookings = [
    { id: 1, user: 'John Doe', vehicle: 'Toyota Corolla', type: 'Car', date: '2024-01-15', status: 'confirmed', price: 25000 },
    { id: 2, user: 'Jane Smith', vehicle: 'Nissan X-Trail', type: 'SUV', date: '2024-01-15', status: 'pending', price: 40000 },
    { id: 3, user: 'Mike Johnson', vehicle: 'Mazda Demio', type: 'Car', date: '2024-01-14', status: 'onTrip', price: 22500 },
  ]

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon: any }> = {
      confirmed: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Clock },
      onTrip: { bg: 'bg-blue-100', text: 'text-blue-800', icon: TrendingUp },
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
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <div className="flex space-x-4">
          <Button onClick={() => navigate('/admin/vehicles')} className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add Vehicle</span>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{kpi.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                </div>
                <div className={`w-12 h-12 ${kpi.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Bookings */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Recent Bookings</h2>
              <Button variant="outline" onClick={() => navigate('/admin/bookings')}>
                View All
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">User</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Vehicle</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Price</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm">{booking.user}</td>
                      <td className="py-3 px-4 text-sm">
                        <div>
                          <div className="font-medium">{booking.vehicle}</div>
                          <div className="text-gray-600 text-xs">{booking.type}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm">{booking.date}</td>
                      <td className="py-3 px-4 text-sm">{getStatusBadge(booking.status)}</td>
                      <td className="py-3 px-4 text-sm font-medium">KES {booking.price.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm">
                        <Button
                          variant="outline"
                          className="text-xs py-1 px-3"
                          onClick={() => navigate(`/admin/bookings/${booking.id}`)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Quick Actions & Charts */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => navigate('/admin/vehicles')}
              >
                Manage Vehicles
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => navigate('/admin/bookings')}
              >
                Manage Bookings
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => navigate('/admin/vehicles?action=add')}
              >
                Add New Vehicle
              </Button>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold mb-4">Bookings Overview</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Today</span>
                <span className="font-semibold">12 bookings</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">This Week</span>
                <span className="font-semibold">78 bookings</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">This Month</span>
                <span className="font-semibold">342 bookings</span>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold mb-4">Vehicle Types</h2>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Cars</span>
                  <span className="text-sm font-medium">60%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: '60%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">SUVs</span>
                  <span className="text-sm font-medium">30%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: '30%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">PSV</span>
                  <span className="text-sm font-medium">10%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

