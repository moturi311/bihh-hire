import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, Calendar, MapPin, User, Baby, Fuel } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function BookingStep1() {
  const navigate = useNavigate()
  const { vehicleId } = useParams()
  const [pickupDate, setPickupDate] = useState('')
  const [pickupTime, setPickupTime] = useState('')
  const [dropoffDate, setDropoffDate] = useState('')
  const [dropoffTime, setDropoffTime] = useState('')
  const [pickupLocation, setPickupLocation] = useState('')
  const [dropoffLocation, setDropoffLocation] = useState('')
  const [extras, setExtras] = useState({
    driver: false,
    childSeat: false,
    fuelPlan: false,
  })

  const basePrice = 5000
  const extrasPrices = {
    driver: 2000,
    childSeat: 500,
    fuelPlan: 1500,
  }

  const calculateTotal = () => {
    let total = basePrice
    if (extras.driver) total += extrasPrices.driver
    if (extras.childSeat) total += extrasPrices.childSeat
    if (extras.fuelPlan) total += extrasPrices.fuelPlan
    return total
  }

  const handleContinue = () => {
    navigate('/booking/step2', {
      state: {
        vehicleId,
        pickupDate,
        pickupTime,
        dropoffDate,
        dropoffTime,
        pickupLocation,
        dropoffLocation,
        extras,
        total: calculateTotal(),
      }
    })
  }

  const minDate = new Date().toISOString().split('T')[0]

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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Duration & Options</h1>
        <p className="text-gray-600">Step 1 of 2</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Date & Time Pickers */}
          <Card>
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-primary-600" />
              Rental Period
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Date</label>
                <Input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  min={minDate}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Time</label>
                <Input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dropoff Date</label>
                <Input
                  type="date"
                  value={dropoffDate}
                  onChange={(e) => setDropoffDate(e.target.value)}
                  min={pickupDate || minDate}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dropoff Time</label>
                <Input
                  type="time"
                  value={dropoffTime}
                  onChange={(e) => setDropoffTime(e.target.value)}
                  required
                />
              </div>
            </div>
          </Card>

          {/* Location Pickers */}
          <Card>
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-primary-600" />
              Pickup & Dropoff Locations
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="Enter pickup location"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dropoff Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                    placeholder="Enter dropoff location"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Extras */}
          <Card>
            <h2 className="text-xl font-semibold mb-4">Additional Options</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-300 transition-colors">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-primary-600" />
                  <div>
                    <div className="font-medium">Professional Driver</div>
                    <div className="text-sm text-gray-600">KES {extrasPrices.driver.toLocaleString()}/day</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={extras.driver}
                  onChange={(e) => setExtras({ ...extras, driver: e.target.checked })}
                  className="w-5 h-5 text-primary-600 rounded"
                />
              </label>

              <label className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-300 transition-colors">
                <div className="flex items-center space-x-3">
                  <Baby className="w-5 h-5 text-primary-600" />
                  <div>
                    <div className="font-medium">Child Seat</div>
                    <div className="text-sm text-gray-600">KES {extrasPrices.childSeat.toLocaleString()}/day</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={extras.childSeat}
                  onChange={(e) => setExtras({ ...extras, childSeat: e.target.checked })}
                  className="w-5 h-5 text-primary-600 rounded"
                />
              </label>

              <label className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-300 transition-colors">
                <div className="flex items-center space-x-3">
                  <Fuel className="w-5 h-5 text-primary-600" />
                  <div>
                    <div className="font-medium">Fuel Plan</div>
                    <div className="text-sm text-gray-600">KES {extrasPrices.fuelPlan.toLocaleString()}/day</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={extras.fuelPlan}
                  onChange={(e) => setExtras({ ...extras, fuelPlan: e.target.checked })}
                  className="w-5 h-5 text-primary-600 rounded"
                />
              </label>
            </div>
          </Card>
        </div>

        {/* Price Preview */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Price Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Base rate</span>
                <span className="font-medium">KES {basePrice.toLocaleString()}</span>
              </div>
              {extras.driver && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Driver</span>
                  <span className="font-medium">KES {extrasPrices.driver.toLocaleString()}</span>
                </div>
              )}
              {extras.childSeat && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Child Seat</span>
                  <span className="font-medium">KES {extrasPrices.childSeat.toLocaleString()}</span>
                </div>
              )}
              {extras.fuelPlan && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Fuel Plan</span>
                  <span className="font-medium">KES {extrasPrices.fuelPlan.toLocaleString()}</span>
                </div>
              )}
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="font-semibold">Subtotal</span>
                  <span className="text-xl font-bold text-primary-600">
                    KES {calculateTotal().toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <Button
              onClick={handleContinue}
              className="w-full"
              disabled={!pickupDate || !dropoffDate || !pickupLocation || !dropoffLocation}
            >
              Continue
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}

