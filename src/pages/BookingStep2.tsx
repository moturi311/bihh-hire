import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ChevronLeft, Edit, CheckCircle, Info } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'

export default function BookingStep2() {
  const navigate = useNavigate()
  const location = useLocation()
  const bookingData = location.state || {}
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)

  const subtotal = bookingData.total || 5000
  const tax = subtotal * 0.16 // 16% VAT
  const discount = promoApplied ? subtotal * 0.1 : 0 // 10% discount
  const total = subtotal + tax - discount

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'FIRST20') {
      setPromoApplied(true)
    }
  }

  const handleConfirm = () => {
    navigate('/payment', {
      state: {
        ...bookingData,
        subtotal,
        tax,
        discount,
        total,
        promoCode: promoApplied ? promoCode : '',
      }
    })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ChevronLeft className="w-5 h-5 mr-2" />
        Back
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Confirm Booking</h1>
        <p className="text-gray-600">Step 2 of 2</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Booking Summary */}
          <Card>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-semibold">Booking Summary</h2>
              <Button
                variant="outline"
                onClick={() => navigate(-1)}
                className="flex items-center space-x-2"
              >
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Vehicle</h3>
                <p className="text-gray-600">Toyota Corolla • 5 seats</p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-2">Rental Period</h3>
                <p className="text-gray-600">
                  {bookingData.pickupDate || 'Not set'} at {bookingData.pickupTime || '--:--'}
                </p>
                <p className="text-gray-600">
                  to {bookingData.dropoffDate || 'Not set'} at {bookingData.dropoffTime || '--:--'}
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-2">Locations</h3>
                <p className="text-gray-600">Pickup: {bookingData.pickupLocation || 'Not set'}</p>
                <p className="text-gray-600">Dropoff: {bookingData.dropoffLocation || 'Not set'}</p>
              </div>

              {Object.values(bookingData.extras || {}).some(Boolean) && (
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Extras</h3>
                  <div className="space-y-1">
                    {bookingData.extras?.driver && (
                      <p className="text-gray-600">✓ Professional Driver</p>
                    )}
                    {bookingData.extras?.childSeat && (
                      <p className="text-gray-600">✓ Child Seat</p>
                    )}
                    {bookingData.extras?.fuelPlan && (
                      <p className="text-gray-600">✓ Fuel Plan</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Cancellation Policy */}
          <Card>
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Info className="w-5 h-5 mr-2 text-primary-600" />
              Cancellation Policy
            </h2>
            <div className="space-y-2 text-gray-700">
              <p>• Free cancellation up to 24 hours before pickup</p>
              <p>• 50% refund for cancellations within 24 hours</p>
              <p>• No refund for no-shows</p>
            </div>
          </Card>

          {/* Notes */}
          <Card>
            <h2 className="text-xl font-semibold mb-4">Special Instructions</h2>
            <textarea
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows={4}
              placeholder="Add any special requests or instructions..."
            />
          </Card>
        </div>

        {/* Price Breakdown */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Price Breakdown</h2>

            {/* Promo Code */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Promo Code</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  disabled={promoApplied}
                />
                {!promoApplied ? (
                  <Button onClick={handleApplyPromo} className="px-4">
                    Apply
                  </Button>
                ) : (
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">KES {subtotal.toLocaleString()}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount (10%)</span>
                  <span className="font-medium">-KES {discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (16% VAT)</span>
                <span className="font-medium">KES {tax.toLocaleString()}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-primary-600">
                    KES {total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <Button onClick={handleConfirm} className="w-full mb-4">
              Confirm & Proceed to Payment
            </Button>

            <button className="w-full text-sm text-gray-600 hover:text-gray-900 text-center">
              Save for Later
            </button>
          </Card>
        </div>
      </div>
    </div>
  )
}

