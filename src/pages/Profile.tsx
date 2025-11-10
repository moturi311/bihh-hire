import { useState } from 'react'
import { User, Mail, Phone, MapPin, CreditCard, FileText, Upload, CheckCircle, XCircle } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function Profile() {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+254712345678',
  })

  const [documents, setDocuments] = useState({
    id: { uploaded: false, file: null as File | null },
    license: { uploaded: false, file: null as File | null },
  })

  const [addresses, setAddresses] = useState([
    { id: 1, label: 'Home', address: '123 Main St, Nairobi', isDefault: true },
    { id: 2, label: 'Work', address: '456 Business Ave, Nairobi', isDefault: false },
  ])

  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, type: 'card', last4: '4242', expiry: '12/25', isDefault: true },
    { id: 2, type: 'mpesa', phone: '+254712345678', isDefault: false },
  ])

  const handleFileUpload = (type: 'id' | 'license', file: File | null) => {
    if (file) {
      setDocuments(prev => ({
        ...prev,
        [type]: { uploaded: true, file }
      }))
    }
  }

  const handleAddAddress = () => {
    const newAddress = {
      id: addresses.length + 1,
      label: 'New Address',
      address: '',
      isDefault: false,
    }
    setAddresses([...addresses, newAddress])
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile & Documents</h1>

      <div className="space-y-6">
        {/* Profile Info */}
        <Card>
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <User className="w-5 h-5 mr-2 text-primary-600" />
            Profile Information
          </h2>
          <div className="space-y-4">
            <Input
              label="Full Name"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              icon={User}
            />
            <Input
              label="Email"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              icon={Mail}
            />
            <Input
              label="Phone Number"
              type="tel"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              icon={Phone}
            />
            <Button>Save Changes</Button>
          </div>
        </Card>

        {/* Documents */}
        <Card>
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-primary-600" />
            Documents
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                National ID / Passport
              </label>
              <div className="flex items-center space-x-4">
                <label className="flex-1 cursor-pointer">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileUpload('id', e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
                    {documents.id.uploaded ? (
                      <div className="flex items-center justify-center space-x-2 text-green-600">
                        <CheckCircle className="w-5 h-5" />
                        <span>Document uploaded</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center space-y-2">
                        <Upload className="w-8 h-8 text-gray-400" />
                        <span className="text-gray-600">Click to upload or drag and drop</span>
                      </div>
                    )}
                  </div>
                </label>
                {documents.id.uploaded && (
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm">Verified</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driving License
              </label>
              <div className="flex items-center space-x-4">
                <label className="flex-1 cursor-pointer">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileUpload('license', e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
                    {documents.license.uploaded ? (
                      <div className="flex items-center justify-center space-x-2 text-green-600">
                        <CheckCircle className="w-5 h-5" />
                        <span>Document uploaded</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center space-y-2">
                        <Upload className="w-8 h-8 text-gray-400" />
                        <span className="text-gray-600">Click to upload or drag and drop</span>
                      </div>
                    )}
                  </div>
                </label>
                {documents.license.uploaded && (
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm">Verified</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Payment Methods */}
        <Card>
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <CreditCard className="w-5 h-5 mr-2 text-primary-600" />
            Payment Methods
          </h2>
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <CreditCard className="w-6 h-6 text-primary-600" />
                  <div>
                    {method.type === 'card' ? (
                      <div>
                        <div className="font-medium">Card ending in {method.last4}</div>
                        <div className="text-sm text-gray-600">Expires {method.expiry}</div>
                      </div>
                    ) : (
                      <div>
                        <div className="font-medium">M-Pesa</div>
                        <div className="text-sm text-gray-600">{method.phone}</div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  {method.isDefault && (
                    <span className="px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                      Default
                    </span>
                  )}
                  <Button variant="outline" className="text-sm py-2 px-4">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              Add Payment Method
            </Button>
          </div>
        </Card>

        {/* Saved Addresses */}
        <Card>
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-primary-600" />
            Saved Addresses
          </h2>
          <div className="space-y-4">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  <div>
                    <div className="font-medium">{address.label}</div>
                    <div className="text-sm text-gray-600">{address.address}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  {address.isDefault && (
                    <span className="px-3 py-1 bg-primary-100 text-primary-800 text-sm rounded-full">
                      Default
                    </span>
                  )}
                  <Button variant="outline" className="text-sm py-2 px-4">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
            <Button variant="outline" onClick={handleAddAddress} className="w-full">
              Add Address
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

