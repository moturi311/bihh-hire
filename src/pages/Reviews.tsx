import { useState } from 'react'
import { Star, Calendar, Car, User } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function Reviews() {
  const [completedTrips] = useState([
    {
      id: 1,
      vehicle: 'Toyota Corolla',
      image: 'https://via.placeholder.com/300x200?text=Toyota+Corolla',
      date: '2023-12-15',
      driver: 'John Kamau',
      reviewed: false,
    },
    {
      id: 2,
      vehicle: 'Mazda Demio',
      image: 'https://via.placeholder.com/300x200?text=Mazda+Demio',
      date: '2023-11-20',
      driver: 'Peter Mwangi',
      reviewed: true,
      rating: 5,
      comment: 'Great experience! The car was clean and the driver was professional.',
    },
  ])

  const [activeReview, setActiveReview] = useState<number | null>(null)
  const [ratings, setRatings] = useState<Record<number, number>>({})
  const [comments, setComments] = useState<Record<number, string>>({})

  const handleSubmitReview = (tripId: number) => {
    // Handle review submission
    console.log('Submit review for trip', tripId, ratings[tripId], comments[tripId])
    setActiveReview(null)
  }

  const renderStars = (tripId: number, interactive = false) => {
    const rating = ratings[tripId] || 0
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => interactive && setRatings({ ...ratings, [tripId]: star })}
            className={interactive ? 'cursor-pointer' : ''}
            disabled={!interactive}
          >
            <Star
              className={`w-5 h-5 ${
                star <= rating
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Reviews & History</h1>

      <div className="space-y-6">
        {completedTrips.map((trip) => (
          <Card key={trip.id}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-1">
                <img
                  src={trip.image}
                  alt={trip.vehicle}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="md:col-span-3">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{trip.vehicle}</h3>
                    <div className="flex items-center space-x-4 text-gray-600 text-sm">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {trip.date}
                      </div>
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {trip.driver}
                      </div>
                    </div>
                  </div>
                </div>

                {trip.reviewed ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">Your Rating:</span>
                      {renderStars(trip.id)}
                    </div>
                    <p className="text-gray-700">{trip.comment}</p>
                    <Button
                      variant="outline"
                      className="text-sm"
                      onClick={() => setActiveReview(trip.id)}
                    >
                      Edit Review
                    </Button>
                  </div>
                ) : (
                  <div>
                    {activeReview === trip.id ? (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Rate your experience
                          </label>
                          {renderStars(trip.id, true)}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Write a review
                          </label>
                          <textarea
                            value={comments[trip.id] || ''}
                            onChange={(e) =>
                              setComments({ ...comments, [trip.id]: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                            rows={4}
                            placeholder="Share your experience..."
                          />
                        </div>
                        <div className="flex space-x-3">
                          <Button
                            onClick={() => handleSubmitReview(trip.id)}
                            disabled={!ratings[trip.id]}
                          >
                            Submit Review
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => {
                              setActiveReview(null)
                              setRatings({ ...ratings, [trip.id]: 0 })
                              setComments({ ...comments, [trip.id]: '' })
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button onClick={() => setActiveReview(trip.id)}>
                        Write a Review
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {completedTrips.length === 0 && (
        <Card className="text-center py-12">
          <Car className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No completed trips to review</p>
        </Card>
      )}
    </div>
  )
}

