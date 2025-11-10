import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Calendar, User, HelpCircle } from 'lucide-react'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Bihh Hire</span>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-primary-600">Home</Link>
              <Link to="/bookings" className="text-gray-700 hover:text-primary-600">My Bookings</Link>
              <Link to="/profile" className="text-gray-700 hover:text-primary-600">Profile</Link>
              {isAdmin && <Link to="/admin" className="text-gray-700 hover:text-primary-600">Admin</Link>}
              <Link to="/support" className="text-gray-700 hover:text-primary-600">Support</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Link to="/profile" className="p-2 rounded-full hover:bg-gray-100">
                <User className="w-5 h-5 text-gray-700" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="flex justify-around items-center h-16">
          <Link to="/" className="flex flex-col items-center space-y-1">
            <Home className="w-5 h-5 text-gray-600" />
            <span className="text-xs text-gray-600">Home</span>
          </Link>
          <Link to="/bookings" className="flex flex-col items-center space-y-1">
            <Calendar className="w-5 h-5 text-gray-600" />
            <span className="text-xs text-gray-600">Bookings</span>
          </Link>
          <Link to="/profile" className="flex flex-col items-center space-y-1">
            <User className="w-5 h-5 text-gray-600" />
            <span className="text-xs text-gray-600">Profile</span>
          </Link>
          <Link to="/support" className="flex flex-col items-center space-y-1">
            <HelpCircle className="w-5 h-5 text-gray-600" />
            <span className="text-xs text-gray-600">Help</span>
          </Link>
        </div>
      </nav>

      {/* Spacer for mobile nav */}
      <div className="md:hidden h-16" />
    </div>
  )
}

