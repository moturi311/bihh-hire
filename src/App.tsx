import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import SplashScreen from './pages/SplashScreen'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import VehicleDetail from './pages/VehicleDetail'
import BookingStep1 from './pages/BookingStep1'
import BookingStep2 from './pages/BookingStep2'
import Payment from './pages/Payment'
import MyBookings from './pages/MyBookings'
import BookingDetail from './pages/BookingDetail'
import Profile from './pages/Profile'
import Reviews from './pages/Reviews'
import AdminDashboard from './pages/AdminDashboard'
import AdminVehicles from './pages/AdminVehicles'
import AdminBookings from './pages/AdminBookings'
import Support from './pages/Support'
import Layout from './components/Layout'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/splash" element={<SplashScreen />} />
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/search" element={<Layout><SearchResults /></Layout>} />
        <Route path="/vehicle/:id" element={<Layout><VehicleDetail /></Layout>} />
        <Route path="/booking/step1/:vehicleId" element={<Layout><BookingStep1 /></Layout>} />
        <Route path="/booking/step2" element={<Layout><BookingStep2 /></Layout>} />
        <Route path="/payment" element={<Layout><Payment /></Layout>} />
        <Route path="/bookings" element={<Layout><MyBookings /></Layout>} />
        <Route path="/booking/:id" element={<Layout><BookingDetail /></Layout>} />
        <Route path="/profile" element={<Layout><Profile /></Layout>} />
        <Route path="/reviews" element={<Layout><Reviews /></Layout>} />
        <Route path="/admin" element={<Layout><AdminDashboard /></Layout>} />
        <Route path="/admin/vehicles" element={<Layout><AdminVehicles /></Layout>} />
        <Route path="/admin/bookings" element={<Layout><AdminBookings /></Layout>} />
        <Route path="/support" element={<Layout><Support /></Layout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App

