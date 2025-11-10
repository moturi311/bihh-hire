import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Car, Bus, Route } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function Home() {
  const navigate = useNavigate()
  const [location, setLocation] = useState('')
  const [pickupDate, setPickupDate] = useState('')
  const [dropoffDate, setDropoffDate] = useState('')

  const handleSearch = () => {
    navigate('/search', {
      state: { location, pickupDate, dropoffDate }
    })
  }

  const categories = [
    { id: 'car', name: 'Car', icon: Car, color: 'bg-blue-100 text-blue-600' },
    { id: 'psv', name: 'PSV', icon: Bus, color: 'bg-green-100 text-green-600' },
    { id: 'roadtrip', name: 'Roadtrip', icon: Route, color: 'bg-purple-100 text-purple-600' },
  ]

  const featuredVehicles = [
    { id: 1, name: 'Toyota Corolla', type: 'Car', seats: 5, price: 5000, image: 'https://via.placeholder.com/300x200?text=Toyota+Corolla' },
    { id: 2, name: 'Nissan X-Trail', type: 'SUV', seats: 7, price: 8000, image: 'https://via.placeholder.com/300x200?text=Nissan+X-Trail' },
    { id: 3, name: 'Mazda Demio', type: 'Car', seats: 5, price: 4500, image: 'https://via.placeholder.com/300x200?text=Mazda+Demio' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Search Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
          Find Your Perfect Ride
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Search for vehicles by location and dates
        </p>

        {/* Search Bar */}
        <Card className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Pickup location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Input
              type="date"
              placeholder="Pickup date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
            <Input
              type="date"
              placeholder="Dropoff date"
              value={dropoffDate}
              onChange={(e) => setDropoffDate(e.target.value)}
              min={pickupDate || new Date().toISOString().split('T')[0]}
            />
          </div>
          <div className="mt-4">
            <Button onClick={handleSearch} className="w-full md:w-auto">
              <Search className="w-5 h-5 inline mr-2" />
              Search Vehicles
            </Button>
          </div>
        </Card>
      </div>

      {/* Categories Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.id}
                onClick={() => navigate(`/search?type=${category.id}`)}
                className="text-center hover:scale-105 transition-transform"
              >
                <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{category.name}</h3>
                <p className="text-gray-600 mt-2">Browse {category.name.toLowerCase()} rentals</p>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Featured Vehicles Carousel */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Vehicles</h2>
        <div className="overflow-x-auto pb-4">
          <div className="flex space-x-6" style={{ width: 'max-content' }}>
            {featuredVehicles.map((vehicle) => (
              <Card
                key={vehicle.id}
                onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                className="min-w-[280px] hover:scale-105 transition-transform"
              >
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-900">{vehicle.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{vehicle.type} • {vehicle.seats} seats</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-primary-600">KES {vehicle.price.toLocaleString()}/day</span>
                  <Button variant="outline" className="text-sm py-2 px-4">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Promotions Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-4">Special Offer</h2>
        <p className="text-lg mb-6">Get 20% off on your first booking. Use code: FIRST20</p>
        <Button variant="secondary" onClick={handleSearch}>
          Book Now
        </Button>
      </div>
    </div>
  )
}

