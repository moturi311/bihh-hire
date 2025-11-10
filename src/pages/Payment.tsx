import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ChevronLeft, CreditCard, Smartphone, Wallet, CheckCircle, XCircle } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function Payment() {
  const navigate = useNavigate()
  const location = useLocation()
  const bookingData = location.state || {}
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card' | 'cash'>('mpesa')
  const [mpesaPhone, setMpesaPhone] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const [cardName, setCardName] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'success' | 'failed'>('idle')

  const total = bookingData.total || 5000

  const handlePayment = async () => {
    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      setPaymentStatus('success')
      
      // Redirect to bookings page after 2 seconds
      setTimeout(() => {
        navigate('/bookings')
      }, 2000)
    }, 2000)
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(' ')
    } else {
      return v
    }
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\D/g, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  const isFormValid = () => {
    if (paymentMethod === 'mpesa') {
      return mpesaPhone.length >= 10
    } else if (paymentMethod === 'card') {
      return cardNumber.replace(/\s/g, '').length >= 16 && cardExpiry.length === 5 && cardCvv.length >= 3 && cardName.length > 0
    }
    return true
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment</h1>
        <p className="text-gray-600">Complete your booking</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Payment Method Selection */}
          <Card>
            <h2 className="text-xl font-semibold mb-4">Select Payment Method</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setPaymentMethod('mpesa')}
                className={`p-4 border-2 rounded-lg transition-colors ${
                  paymentMethod === 'mpesa'
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Smartphone className="w-8 h-8 mx-auto mb-2 text-primary-600" />
                <div className="font-medium">M-Pesa</div>
              </button>
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-4 border-2 rounded-lg transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CreditCard className="w-8 h-8 mx-auto mb-2 text-primary-600" />
                <div className="font-medium">Card</div>
              </button>
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`p-4 border-2 rounded-lg transition-colors ${
                  paymentMethod === 'cash'
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Wallet className="w-8 h-8 mx-auto mb-2 text-primary-600" />
                <div className="font-medium">Cash on Pickup</div>
              </button>
            </div>
          </Card>

          {/* Payment Form */}
          {paymentMethod === 'mpesa' && (
            <Card>
              <h2 className="text-xl font-semibold mb-4">M-Pesa Details</h2>
              <Input
                type="tel"
                label="Phone Number"
                value={mpesaPhone}
                onChange={(e) => setMpesaPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="0712345678"
                maxLength={10}
                required
              />
              <p className="text-sm text-gray-600 mt-2">
                You will receive an M-Pesa prompt to confirm payment
              </p>
            </Card>
          )}

          {paymentMethod === 'card' && (
            <Card>
              <h2 className="text-xl font-semibold mb-4">Card Details</h2>
              <div className="space-y-4">
                <Input
                  type="text"
                  label="Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="text"
                    label="Expiry Date"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                    placeholder="MM/YY"
                    maxLength={5}
                    required
                  />
                  <Input
                    type="text"
                    label="CVV"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                    placeholder="123"
                    maxLength={4}
                    required
                  />
                </div>
                <Input
                  type="text"
                  label="Cardholder Name"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>
            </Card>
          )}

          {paymentMethod === 'cash' && (
            <Card>
              <div className="text-center py-8">
                <Wallet className="w-16 h-16 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Cash on Pickup</h3>
                <p className="text-gray-600">
                  You will pay in cash when you pick up the vehicle
                </p>
              </div>
            </Card>
          )}

          {/* Payment Status */}
          {paymentStatus === 'success' && (
            <Card className="bg-green-50 border-green-200">
              <div className="flex items-center space-x-3 text-green-700">
                <CheckCircle className="w-6 h-6" />
                <div>
                  <p className="font-semibold">Payment Successful!</p>
                  <p className="text-sm">Redirecting to your bookings...</p>
                </div>
              </div>
            </Card>
          )}

          {paymentStatus === 'failed' && (
            <Card className="bg-red-50 border-red-200">
              <div className="flex items-center space-x-3 text-red-700">
                <XCircle className="w-6 h-6" />
                <div>
                  <p className="font-semibold">Payment Failed</p>
                  <p className="text-sm">Please try again or use a different payment method</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">KES {bookingData.subtotal?.toLocaleString() || '0'}</span>
              </div>
              {bookingData.discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount</span>
                  <span className="font-medium">-KES {bookingData.discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">KES {bookingData.tax?.toLocaleString() || '0'}</span>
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

            <Button
              onClick={handlePayment}
              className="w-full"
              disabled={!isFormValid() || isProcessing || paymentStatus === 'success'}
            >
              {isProcessing ? 'Processing...' : paymentStatus === 'success' ? 'Payment Successful' : 'Pay Now'}
            </Button>

            {paymentStatus === 'failed' && (
              <Button
                variant="outline"
                onClick={() => {
                  setPaymentStatus('idle')
                  setIsProcessing(false)
                }}
                className="w-full mt-4"
              >
                Retry Payment
              </Button>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

