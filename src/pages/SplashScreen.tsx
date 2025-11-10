import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

export default function SplashScreen() {
  const navigate = useNavigate()
  const [fadeIn, setFadeIn] = useState(false)

  useEffect(() => {
    setFadeIn(true)
    const timer = setTimeout(() => {
      navigate('/')
    }, 3000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex flex-col items-center justify-center relative">
      {/* Logo Animation */}
      <div className={`flex flex-col items-center space-y-4 transition-all duration-1000 ${fadeIn ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
        <div className="w-24 h-24 bg-primary-600 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
          <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-gray-900">Bihh Hire</h1>
        <p className="text-gray-600">Your trusted vehicle rental partner</p>
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-20 flex space-x-2">
        <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse" />
        <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
        <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
      </div>

      {/* Skip Button */}
      <div className="absolute bottom-8">
        <Button variant="outline" onClick={() => navigate('/')}>
          Skip
        </Button>
      </div>
    </div>
  )
}

