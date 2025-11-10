import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Calendar, MapPin, DollarSign, User, Phone, Download, XCircle, CheckCircle, Clock, Car } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'

export default function BookingDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  // Mock booking data
  const booking = {
    id: id,
    vehicle: 'Toyota Corolla',
    image: 'https://via.placeholder.com/300x200?text=Toyota+Corolla',
    pickupDate: '2024-01-15',
    pickupTime: '10:00',
    dropoffDate: '2024-01-20',
    dropoffTime: '18:00',
    pickupLocation: 'Nairobi CBD, Kenyatta Avenue',
    dropoffLocation: 'Nairobi CBD, Kenyatta Avenue',
    status: 'confirmed',
    total: 25000,
    subtotal: 21552,
    tax: 3448,
    driver: {
      name: 'John Kamau',
      phone: '+254712345678',
      rating: 4.8,
    },
    timeline: [
      { status: 'requested', date: '2024-01-10', time: '14:30', completed: true },
      { status: 'confirmed', date: '2024-01-10', time: '15:00', completed: true },
      { status: 'driverAssigned', date: '2024-01-12', time: '09:00', completed: true },
      { status: 'onTrip', date: null, time: null, completed: false },
      { status: 'completed', date: null, time: null, completed: false },
    ],
  }

  const getTimelineIcon = (status: string, completed: boolean) => {
    if (completed) {
      return <CheckCircle className="w-6 h-6 text-green-600" />
    }
    return <Clock className="w-6 h-6 text-gray-400" />
  }

  const getTimelineLabel = (status: string) => {
    const labels: Record<string, string> = {
      requested: 'Booking Requested',
      confirmed: 'Booking Confirmed',
      driverAssigned: 'Driver Assigned',
      onTrip: 'On Trip',
      completed: 'Completed',
    }
    return labels[status] || status
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ChevronLeft className="w-5 h-5 mr-2" />
        Back to Bookings
      </button>

      {/* Booking Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Details</h1>
        <p className="text-gray-600">Booking ID: #{booking.id}</p>
      </div>

      <div className="space-y-6">
        {/* Vehicle Card */}
        <Card>
          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={booking.image}
              alt={booking.vehicle}
              className="w-full md:w-48 h-48 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">{booking.vehicle}</h2>
              <div className="grid grid-cols-2 gap-4 text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  <div>
                    <div className="text-sm">Pickup: {booking.pickupDate} at {booking.pickupTime}</div>
                    <div className="text-sm">Dropoff: {booking.dropoffDate} at {booking.dropoffTime}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  <div>
                    <div className="text-sm">{booking.pickupLocation}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                KES {booking.total.toLocaleString()}
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                <CheckCircle className="w-4 h-4 mr-1" />
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
            </div>
          </div>
        </Card>

        {/* Timeline */}
        <Card>
          <h2 className="text-xl font-semibold mb-6">Booking Timeline</h2>
          <div className="space-y-4">
            {booking.timeline.map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {getTimelineIcon(step.status, step.completed)}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">
                    {getTimelineLabel(step.status)}
                  </div>
                  {step.date && (
                    <div className="text-sm text-gray-600">
                      {step.date} at {step.time}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Driver Info */}
        {booking.driver && (
          <Card>
            <h2 className="text-xl font-semibold mb-4">Driver Information</h2>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-primary-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{booking.driver.name}</div>
                  <div className="text-gray-600">{booking.driver.phone}</div>
                  <div className="text-sm text-gray-600">Rating: {booking.driver.rating} ⭐</div>
                </div>
              </div>
              <Button variant="outline" className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>Contact Driver</span>
              </Button>
            </div>
          </Card>
        )}

        {/* Price Breakdown */}
        <Card>
          <h2 className="text-xl font-semibold mb-4">Price Breakdown</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">KES {booking.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax (16% VAT)</span>
              <span className="font-medium">KES {booking.tax.toLocaleString()}</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-xl font-bold text-primary-600">
                  KES {booking.total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Pickup Instructions */}
        <Card>
          <h2 className="text-xl font-semibold mb-4">Pickup Instructions</h2>
          <div className="space-y-2 text-gray-700">
            <p>• Please arrive 15 minutes before your scheduled pickup time</p>
            <p>• Bring a valid driving license and ID</p>
            <p>• The vehicle will be inspected before handover</p>
            <p>• Contact support if you have any questions</p>
          </div>
        </Card>

        {/* Cancellation Policy */}
        <Card>
          <h2 className="text-xl font-semibold mb-4">Cancellation Policy</h2>
          <div className="space-y-2 text-gray-700">
            <p>• Free cancellation up to 24 hours before pickup</p>
            <p>• 50% refund for cancellations within 24 hours</p>
            <p>• No refund for no-shows</p>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Download Invoice</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Phone className="w-4 h-4" />
            <span>Contact Support</span>
          </Button>
          {booking.status !== 'completed' && booking.status !== 'cancelled' && (
            <Button
              variant="secondary"
              onClick={() => {
                // Handle cancel booking
                console.log('Cancel booking')
              }}
              className="flex items-center space-x-2"
            >
              <XCircle className="w-4 h-4" />
              <span>Cancel Booking</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

