import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Explore from './pages/Explore';
import DestinationDetails from './pages/DestinationDetails';
import TripDetails from './pages/TripDetails';
import BookingFlow from './pages/BookingFlow';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import TravelerDashboard from './pages/TravelerDashboard';
import PartnerDashboard from './pages/PartnerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Experiences from './pages/Experiences';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <WishlistProvider>
          <Router>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow pt-16">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/explore" element={<Explore />} />
                  <Route path="/destinations/:id" element={<DestinationDetails />} />
                  <Route path="/trips/:id" element={<TripDetails />} />
                  
                  {/* Booking Flow */}
                  <Route path="/booking/:tripId" element={<BookingFlow step="details" />} />
                  <Route path="/booking/payment" element={<BookingFlow step="payment" />} />
                  <Route path="/booking/success" element={<BookingFlow step="success" />} />
                  
                  {/* Auth */}
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  
                  {/* Dashboards */}
                  <Route path="/dashboard" element={<TravelerDashboard tab="overview" />} />
                  <Route path="/dashboard/trips" element={<TravelerDashboard tab="trips" />} />
                  <Route path="/dashboard/wishlist" element={<TravelerDashboard tab="wishlist" />} />
                  <Route path="/dashboard/profile" element={<TravelerDashboard tab="profile" />} />
                  <Route path="/dashboard/settings" element={<TravelerDashboard tab="settings" />} />
                  
                  {/* Partner Dashboard */}
                  <Route path="/partner/dashboard" element={<PartnerDashboard tab="overview" />} />
                  <Route path="/partner/trips" element={<PartnerDashboard tab="trips" />} />
                  <Route path="/partner/trips/create" element={<PartnerDashboard tab="create" />} />
                  <Route path="/partner/bookings" element={<PartnerDashboard tab="bookings" />} />
                  <Route path="/partner/analytics" element={<PartnerDashboard tab="analytics" />} />
                  
                  {/* Admin Dashboard */}
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  
                  {/* Info pages */}
                  <Route path="/about" element={<About />} />
                  <Route path="/experiences" element={<Experiences />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogDetails />} />
                  <Route path="/contact" element={<Contact />} />
                  
                  {/* 404 */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </WishlistProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
