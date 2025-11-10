import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Map, List, Star, SlidersHorizontal } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function SearchResults() {
  const navigate = useNavigate()
  const location = useLocation()
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    type: '',
    seats: '',
    transmission: '',
    minPrice: '',
    maxPrice: '',
    features: [] as string[],
  })

  // Mock vehicles data
  const vehicles = [
    { id: 1, name: 'Toyota Corolla', type: 'Car', seats: 5, transmission: 'Automatic', price: 5000, rating: 4.5, image: 'https://via.placeholder.com/300x200?text=Toyota+Corolla', features: ['AC', 'GPS'] },
    { id: 2, name: 'Nissan X-Trail', type: 'SUV', seats: 7, transmission: 'Automatic', price: 8000, rating: 4.8, image: 'https://via.placeholder.com/300x200?text=Nissan+X-Trail', features: ['AC', 'GPS', 'Bluetooth'] },
    { id: 3, name: 'Mazda Demio', type: 'Car', seats: 5, transmission: 'Manual', price: 4500, rating: 4.2, image: 'https://via.placeholder.com/300x200?text=Mazda+Demio', features: ['AC'] },
    { id: 4, name: 'Honda CR-V', type: 'SUV', seats: 5, transmission: 'Automatic', price: 7500, rating: 4.7, image: 'https://via.placeholder.com/300x200?text=Honda+CR-V', features: ['AC', 'GPS', 'Bluetooth'] },
  ]

  const [filteredVehicles, setFilteredVehicles] = useState(vehicles)

  useEffect(() => {
    // Apply filters dynamically
    let filtered = [...vehicles]
    
    if (filters.type) {
      filtered = filtered.filter(v => v.type.toLowerCase() === filters.type.toLowerCase())
    }
    if (filters.seats) {
      filtered = filtered.filter(v => v.seats >= parseInt(filters.seats))
    }
    if (filters.transmission) {
      filtered = filtered.filter(v => v.transmission === filters.transmission)
    }
    if (filters.minPrice) {
      filtered = filtered.filter(v => v.price >= parseInt(filters.minPrice))
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(v => v.price <= parseInt(filters.maxPrice))
    }
    if (filters.features.length > 0) {
      filtered = filtered.filter(v => 
        filters.features.every(f => v.features.includes(f))
      )
    }

    setFilteredVehicles(filtered)
  }, [filters])

  const handleFeatureToggle = (feature: string) => {
    setFilters(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }))
  }

  const resetFilters = () => {
    setFilters({
      type: '',
      seats: '',
      transmission: '',
      minPrice: '',
      maxPrice: '',
      features: [],
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header with View Toggle */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Search Results ({filteredVehicles.length})
        </h1>
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Filters</span>
          </Button>
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700'}`}
            >
              <List className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`p-2 ${viewMode === 'map' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700'}`}
            >
              <Map className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        {(showFilters || window.innerWidth >= 1024) && (
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button onClick={resetFilters} className="text-sm text-primary-600 hover:underline">
                  Reset
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    className="input-field"
                  >
                    <option value="">All Types</option>
                    <option value="car">Car</option>
                    <option value="suv">SUV</option>
                    <option value="psv">PSV</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Min Seats</label>
                  <Input
                    type="number"
                    value={filters.seats}
                    onChange={(e) => setFilters({ ...filters, seats: e.target.value })}
                    placeholder="Any"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Transmission</label>
                  <select
                    value={filters.transmission}
                    onChange={(e) => setFilters({ ...filters, transmission: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Any</option>
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="number"
                      value={filters.minPrice}
                      onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                      placeholder="Min"
                    />
                    <Input
                      type="number"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                      placeholder="Max"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Features</label>
                  <div className="space-y-2">
                    {['AC', 'GPS', 'Bluetooth', 'USB'].map(feature => (
                      <label key={feature} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.features.includes(feature)}
                          onChange={() => handleFeatureToggle(feature)}
                          className="w-4 h-4 text-primary-600 rounded"
                        />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Results */}
        <div className={`${(showFilters || window.innerWidth >= 1024) ? 'lg:col-span-3' : 'col-span-1'}`}>
          {viewMode === 'list' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredVehicles.map((vehicle) => (
                <Card
                  key={vehicle.id}
                  onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                  className="hover:shadow-lg transition-shadow"
                >
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{vehicle.name}</h3>
                      <p className="text-gray-600 text-sm">{vehicle.type} • {vehicle.seats} seats • {vehicle.transmission}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-medium">{vehicle.rating}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {vehicle.features.map(feature => (
                      <span key={feature} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary-600">
                      KES {vehicle.price.toLocaleString()}/day
                    </span>
                    <Button onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/vehicle/${vehicle.id}`)
                    }}>
                      Book Now
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="h-[600px] flex items-center justify-center">
              <div className="text-center">
                <Map className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Map view coming soon</p>
                <p className="text-sm text-gray-500 mt-2">Click on markers to view vehicle details</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

