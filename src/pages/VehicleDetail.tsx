import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, MapPin, Users, Gauge, Snowflake, Navigation, Star, Calendar } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'

export default function VehicleDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [currentImage, setCurrentImage] = useState(0)

  // Mock vehicle data
  const vehicle = {
    id: id,
    name: 'Toyota Corolla',
    type: 'Car',
    seats: 5,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    price: 5000,
    rating: 4.5,
    reviews: 128,
    images: [
      'https://via.placeholder.com/800x500?text=Toyota+Corolla+1',
      'https://via.placeholder.com/800x500?text=Toyota+Corolla+2',
      'https://via.placeholder.com/800x500?text=Toyota+Corolla+3',
    ],
    features: [
      { icon: Users, label: '5 Seats' },
      { icon: Gauge, label: 'Automatic' },
      { icon: Snowflake, label: 'AC' },
      { icon: Navigation, label: 'GPS' },
    ],
    description: 'A reliable and fuel-efficient sedan perfect for city driving and long trips.',
  }

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % vehicle.images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length)
  }

  const handleBookNow = () => {
    navigate(`/booking/step1/${id}`)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ChevronLeft className="w-5 h-5 mr-2" />
        Back to Search
      </button>

      {/* Image Carousel */}
      <div className="relative mb-8 rounded-xl overflow-hidden">
        <div className="relative h-[400px] md:h-[500px]">
          <img
            src={vehicle.images[currentImage]}
            alt={vehicle.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        <div className="flex justify-center space-x-2 mt-4">
          {vehicle.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentImage ? 'bg-primary-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{vehicle.name}</h1>
                <p className="text-gray-600">{vehicle.type} • {vehicle.seats} seats</p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 mb-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-lg font-semibold">{vehicle.rating}</span>
                </div>
                <p className="text-sm text-gray-600">{vehicle.reviews} reviews</p>
              </div>
            </div>
            <p className="text-gray-700">{vehicle.description}</p>
          </div>

          {/* Features */}
          <Card>
            <h2 className="text-xl font-semibold mb-4">Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {vehicle.features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div key={index} className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <Icon className="w-6 h-6 text-primary-600 mb-2" />
                    <span className="text-sm text-gray-700">{feature.label}</span>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Specifications */}
          <Card>
            <h2 className="text-xl font-semibold mb-4">Specifications</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-gray-600">Transmission:</span>
                <span className="ml-2 font-medium">{vehicle.transmission}</span>
              </div>
              <div>
                <span className="text-gray-600">Fuel Type:</span>
                <span className="ml-2 font-medium">{vehicle.fuelType}</span>
              </div>
              <div>
                <span className="text-gray-600">Seats:</span>
                <span className="ml-2 font-medium">{vehicle.seats}</span>
              </div>
              <div>
                <span className="text-gray-600">Type:</span>
                <span className="ml-2 font-medium">{vehicle.type}</span>
              </div>
            </div>
          </Card>

          {/* Location */}
          <Card>
            <h2 className="text-xl font-semibold mb-4">Pickup Location</h2>
            <div className="relative h-48 bg-gray-200 rounded-lg mb-4">
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin className="w-12 h-12 text-gray-400" />
              </div>
            </div>
            <Button variant="outline" className="w-full">
              View on Map
            </Button>
          </Card>

          {/* Availability Calendar */}
          <Card>
            <h2 className="text-xl font-semibold mb-4">Availability</h2>
            <div className="flex items-center space-x-2 text-gray-600 mb-4">
              <Calendar className="w-5 h-5" />
              <span>Check available dates</span>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center text-gray-600">
              Calendar view coming soon
            </div>
          </Card>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <div className="mb-6">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                KES {vehicle.price.toLocaleString()}
                <span className="text-lg text-gray-600 font-normal">/day</span>
              </div>
              <p className="text-gray-600 text-sm">Base rate</p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Base rate (1 day)</span>
                <span className="font-medium">KES {vehicle.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Extras</span>
                <span className="font-medium">KES 0</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-primary-600">
                    KES {vehicle.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <Button onClick={handleBookNow} className="w-full mb-4">
              Book Now
            </Button>

            <div className="text-sm text-gray-600 space-y-2">
              <p>✓ Free cancellation up to 24h before</p>
              <p>✓ Instant confirmation</p>
              <p>✓ 24/7 support</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

