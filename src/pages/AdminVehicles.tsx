import { useState } from 'react'
import { Plus, Edit, Trash2, Search, Filter, CheckCircle, XCircle } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState([
    { id: 1, name: 'Toyota Corolla', type: 'Car', seats: 5, price: 5000, status: 'available', image: 'https://via.placeholder.com/300x200?text=Toyota+Corolla' },
    { id: 2, name: 'Nissan X-Trail', type: 'SUV', seats: 7, price: 8000, status: 'available', image: 'https://via.placeholder.com/300x200?text=Nissan+X-Trail' },
    { id: 3, name: 'Mazda Demio', type: 'Car', seats: 5, price: 4500, status: 'maintenance', image: 'https://via.placeholder.com/300x200?text=Mazda+Demio' },
    { id: 4, name: 'Honda CR-V', type: 'SUV', seats: 5, price: 7500, status: 'available', image: 'https://via.placeholder.com/300x200?text=Honda+CR-V' },
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = !filterType || vehicle.type === filterType
    const matchesStatus = !filterStatus || vehicle.status === filterStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      setVehicles(vehicles.filter(v => v.id !== id))
    }
  }

  const toggleStatus = (id: number) => {
    setVehicles(vehicles.map(v =>
      v.id === id
        ? { ...v, status: v.status === 'available' ? 'maintenance' : 'available' }
        : v
    ))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Vehicle Management</h1>
        <Button onClick={() => setShowAddModal(true)} className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add Vehicle</span>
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
                placeholder="Search vehicles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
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
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-field"
          >
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </Card>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVehicles.map((vehicle) => (
          <Card key={vehicle.id} className="hover:shadow-lg transition-shadow">
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{vehicle.name}</h3>
                <p className="text-gray-600 text-sm">{vehicle.type} • {vehicle.seats} seats</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                vehicle.status === 'available'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {vehicle.status}
              </span>
            </div>
            <div className="text-2xl font-bold text-primary-600 mb-4">
              KES {vehicle.price.toLocaleString()}/day
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                className="flex-1 flex items-center justify-center space-x-2"
                onClick={() => toggleStatus(vehicle.id)}
              >
                {vehicle.status === 'available' ? (
                  <>
                    <XCircle className="w-4 h-4" />
                    <span>Set Maintenance</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    <span>Set Available</span>
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="flex items-center justify-center"
                onClick={() => {
                  // Handle edit
                  console.log('Edit vehicle', vehicle.id)
                }}
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                className="flex items-center justify-center"
                onClick={() => handleDelete(vehicle.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredVehicles.length === 0 && (
        <Card className="text-center py-12">
          <p className="text-gray-600">No vehicles found</p>
        </Card>
      )}

      {/* Add Vehicle Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Add New Vehicle</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <Input label="Vehicle Name" placeholder="e.g., Toyota Corolla" />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select className="input-field">
                    <option>Car</option>
                    <option>SUV</option>
                    <option>PSV</option>
                  </select>
                </div>
                <Input label="Seats" type="number" placeholder="5" />
              </div>
              <Input label="Price per Day (KES)" type="number" placeholder="5000" />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Features</label>
                <div className="grid grid-cols-2 gap-2">
                  {['AC', 'GPS', 'Bluetooth', 'USB'].map(feature => (
                    <label key={feature} className="flex items-center space-x-2">
                      <input type="checkbox" className="w-4 h-4 text-primary-600 rounded" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Images</label>
                <input type="file" multiple accept="image/*" className="input-field" />
              </div>
              <div className="flex space-x-4">
                <Button className="flex-1">Add Vehicle</Button>
                <Button variant="outline" onClick={() => setShowAddModal(false)}>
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

