import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { trips as allTripsData } from '../data/mockData';
import {
  LayoutDashboard, Heart, User, Settings, LogOut, MapPin,
  Clock, Calendar, CheckCircle, Trash2, Save, Lock, Bell,
  Globe, ChevronRight, TrendingUp, Star, ArrowRight, Eye, EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Sidebar nav items ──
const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const TravelerDashboard = ({ tab }) => {
  const navigate = useNavigate();
  const { currentUser, logout, updateProfile, updatePreferences, changePassword } = useAuth();
  const { wishlist, removeFromWishlist } = useWishlist();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState(tab || 'overview');
  const [bookings, setBookings] = useState([]);

  useEffect(() => { setActiveTab(tab || 'overview'); }, [tab]);

  useEffect(() => {
    if (currentUser) {
      const all = JSON.parse(localStorage.getItem('roamly_bookings') || '[]');
      setBookings(all.filter(b => b.userEmail === currentUser.email));
    }
  }, [currentUser]);

  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '', phone: currentUser?.phone || '',
    country: currentUser?.country || '', bio: currentUser?.bio || '',
    travelType: currentUser?.preferences?.travelType || 'Adventure',
  });

  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [showPws, setShowPws] = useState({ current: false, new: false, confirm: false });
  const [notifPrefs, setNotifPrefs] = useState({
    bookingUpdates: true, wishlistAlerts: true, promotions: false, newsletter: true,
  });

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    updateProfile({ name: profileForm.name, phone: profileForm.phone, country: profileForm.country, bio: profileForm.bio });
    updatePreferences({ travelType: profileForm.travelType });
    showToast('Profile updated successfully ✓', 'success');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordForm.new !== passwordForm.confirm) { showToast('Passwords do not match', 'error'); return; }
    if (passwordForm.new.length < 6) { showToast('Password must be at least 6 characters', 'error'); return; }
    const result = changePassword(passwordForm.current, passwordForm.new);
    if (result?.success) {
      showToast('Password changed successfully', 'success');
      setPasswordForm({ current: '', new: '', confirm: '' });
    } else {
      showToast(result?.message || 'Failed to change password', 'error');
    }
  };

  const handleLogout = () => { logout(); navigate('/'); showToast('Logged out', 'info'); };

  // Wishlist trips
  const wishlistTrips = [...allTripsData, ...JSON.parse(localStorage.getItem('roamly_custom_trips') || '[]')]
    .filter(t => wishlist.includes(t.id));

  const upcomingBookings = bookings.filter(b => b.status === 'upcoming' || b.status === 'confirmed');
  const pastBookings = bookings.filter(b => b.status === 'completed' || b.status === 'cancelled');

  const stats = [
    { label: 'Trips Booked', value: bookings.length, icon: <Calendar className="w-5 h-5 text-primary-600" />, bg: 'bg-primary-50' },
    { label: 'Wishlist Items', value: wishlist.length, icon: <Heart className="w-5 h-5 text-red-500" />, bg: 'bg-red-50' },
    { label: 'Countries Visited', value: Math.min(bookings.length, 6), icon: <Globe className="w-5 h-5 text-accent-600" />, bg: 'bg-accent-50' },
    { label: 'Travel Credits', value: `$${bookings.length * 25}`, icon: <TrendingUp className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-50' },
  ];

  const fadeIn = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4 } };

  return (
    <div className="min-h-screen bg-navy-50 flex">

      {/* ── Sidebar ── */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white border-r border-navy-100 min-h-screen sticky top-0 pt-16">
        {/* User card */}
        <div className="p-5 border-b border-navy-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-extrabold text-base uppercase shrink-0">
              {currentUser?.name?.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-navy-900 text-sm truncate">{currentUser?.name}</p>
              <p className="text-[10px] text-navy-400 truncate">{currentUser?.email}</p>
            </div>
          </div>
          <div className="mt-3 px-2 py-1 bg-primary-50 rounded-lg">
            <span className="text-[10px] font-extrabold text-primary-600 uppercase tracking-widest">Traveler Account</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 p-3 flex-grow">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all text-left ${
                activeTab === id
                  ? 'bg-primary-50 text-primary-700 shadow-sm'
                  : 'text-navy-600 hover:bg-navy-50 hover:text-navy-900'
              }`}
            >
              <Icon className={`w-4 h-4 ${activeTab === id ? 'text-primary-600' : 'text-navy-400'}`} />
              {label}
              {id === 'wishlist' && wishlist.length > 0 && (
                <span className="ml-auto bg-red-100 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-navy-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="flex-grow pt-16 p-6 lg:p-8 overflow-x-hidden">

        {/* Mobile tab bar */}
        <div className="flex lg:hidden gap-1 overflow-x-auto mb-6 pb-1 -mx-2 px-2">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                activeTab === id ? 'bg-primary-600 text-white' : 'bg-white border border-navy-100 text-navy-600'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* ══ OVERVIEW ══ */}
          {activeTab === 'overview' && (
            <motion.div key="overview" {...fadeIn} className="flex flex-col gap-8">
              <div>
                <h1 className="text-2xl font-extrabold text-navy-900 tracking-tight">
                  Welcome back, {currentUser?.name?.split(' ')[0]} 👋
                </h1>
                <p className="text-sm text-navy-500 mt-1">Here's a summary of your travel activity.</p>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="bg-white border border-navy-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                      {s.icon}
                    </div>
                    <p className="text-2xl font-extrabold text-navy-900">{s.value}</p>
                    <p className="text-xs text-navy-400 font-medium mt-0.5">{s.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Upcoming bookings */}
              <div className="bg-white border border-navy-100 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-navy-50">
                  <h2 className="font-bold text-navy-900">Upcoming Trips</h2>
                  <span className="text-xs text-navy-400 font-medium">{upcomingBookings.length} trip{upcomingBookings.length !== 1 ? 's' : ''}</span>
                </div>
                {upcomingBookings.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center px-6">
                    <div className="w-12 h-12 rounded-2xl bg-navy-50 flex items-center justify-center mb-4">
                      <Calendar className="w-5 h-5 text-navy-300" />
                    </div>
                    <p className="font-bold text-navy-700 mb-1">No upcoming trips</p>
                    <p className="text-sm text-navy-400 mb-5">Ready to start your next adventure?</p>
                    <button
                      onClick={() => navigate('/explore')}
                      className="px-5 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold rounded-xl shadow-sm transition-colors"
                    >
                      Explore Trips
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-navy-50">
                    {upcomingBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center gap-4 px-6 py-4">
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-navy-100">
                          {booking.tripImage && (
                            <img src={booking.tripImage} alt="" className="w-full h-full object-cover" onError={e => { e.target.style.display='none'; }} />
                          )}
                        </div>
                        <div className="flex-grow min-w-0">
                          <p className="font-bold text-navy-900 text-sm truncate">{booking.tripTitle}</p>
                          <p className="text-xs text-navy-400 flex items-center gap-1 mt-0.5">
                            <Calendar className="w-3 h-3" />
                            {new Date(booking.selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-extrabold text-navy-900">${booking.totalCost?.toLocaleString()}</p>
                          <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full mt-0.5">
                            {booking.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Wishlist preview */}
              {wishlistTrips.length > 0 && (
                <div className="bg-white border border-navy-100 rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-navy-50">
                    <h2 className="font-bold text-navy-900">Saved Trips</h2>
                    <button onClick={() => setActiveTab('wishlist')} className="text-xs text-primary-600 font-bold flex items-center gap-1">
                      View all <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
                    {wishlistTrips.slice(0, 3).map((trip) => (
                      <div
                        key={trip.id}
                        onClick={() => navigate(`/trips/${trip.id}`)}
                        className="flex gap-3 items-center p-3 rounded-xl border border-navy-100 hover:border-primary-200 hover:bg-primary-50/30 cursor-pointer transition-all"
                      >
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-navy-100">
                          <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" onError={e => { e.target.style.display='none'; }} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-navy-800 truncate">{trip.title}</p>
                          <p className="text-xs text-navy-400 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />{trip.destination}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-navy-300 shrink-0 ml-auto" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ══ WISHLIST ══ */}
          {activeTab === 'wishlist' && (
            <motion.div key="wishlist" {...fadeIn}>
              <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-navy-900">My Wishlist</h1>
                <p className="text-sm text-navy-500 mt-1">{wishlistTrips.length} saved trip{wishlistTrips.length !== 1 ? 's' : ''}</p>
              </div>

              {wishlistTrips.length === 0 ? (
                <div className="bg-white border border-navy-100 rounded-2xl p-16 text-center flex flex-col items-center">
                  <Heart className="w-10 h-10 text-navy-200 mb-4" />
                  <p className="font-bold text-navy-700 mb-2">Your wishlist is empty</p>
                  <p className="text-sm text-navy-400 mb-6">Tap the heart on any trip to save it here.</p>
                  <button onClick={() => navigate('/explore')} className="px-5 py-2.5 bg-primary-600 text-white font-bold text-sm rounded-xl shadow-sm hover:bg-primary-700 transition-colors">
                    Explore Trips
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {wishlistTrips.map((trip) => (
                    <div key={trip.id} className="bg-white border border-navy-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={trip.image} alt={trip.title}
                          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
                          className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent" />
                        <button
                          onClick={() => { removeFromWishlist(trip.id); showToast('Removed from wishlist', 'info'); }}
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-red-500 flex items-center justify-center shadow hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <span className="absolute bottom-3 left-3 flex items-center gap-1 text-[10px] font-bold text-white">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />{trip.rating}
                        </span>
                      </div>
                      <div className="p-4">
                        <p className="text-xs font-bold text-primary-600 mb-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />{trip.destination}
                        </p>
                        <h3 className="font-bold text-navy-900 text-sm leading-snug mb-3 line-clamp-2">{trip.title}</h3>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[9px] text-navy-400 block">From</span>
                            <span className="font-extrabold text-navy-900">${trip.price.toLocaleString()}</span>
                          </div>
                          <button
                            onClick={() => navigate(`/trips/${trip.id}`)}
                            className="text-xs font-bold text-primary-600 border border-primary-200 hover:bg-primary-50 px-3 py-1.5 rounded-xl transition-colors"
                          >
                            View Trip
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ══ PROFILE ══ */}
          {activeTab === 'profile' && (
            <motion.div key="profile" {...fadeIn}>
              <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-navy-900">My Profile</h1>
                <p className="text-sm text-navy-500 mt-1">Update your personal details and preferences.</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Avatar section */}
                <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-extrabold text-3xl uppercase mb-4">
                    {currentUser?.name?.charAt(0)}
                  </div>
                  <p className="font-bold text-navy-900">{currentUser?.name}</p>
                  <p className="text-xs text-navy-400 mt-0.5 mb-3">{currentUser?.email}</p>
                  <span className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-bold rounded-full uppercase tracking-wider">
                    Traveler
                  </span>
                  <div className="mt-5 w-full pt-5 border-t border-navy-50 text-left">
                    <p className="text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-3">Travel Preference</p>
                    <div className="flex flex-wrap gap-2">
                      {['Adventure', 'Luxury', 'Culture', 'Nature', 'Romantic'].map(type => (
                        <button
                          key={type}
                          onClick={() => setProfileForm(f => ({ ...f, travelType: type }))}
                          className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                            profileForm.travelType === type
                              ? 'bg-primary-600 text-white'
                              : 'bg-navy-100 text-navy-600 hover:bg-navy-200'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Form */}
                <div className="lg:col-span-2 bg-white border border-navy-100 rounded-2xl p-6 shadow-sm">
                  <h2 className="font-bold text-navy-900 mb-5">Personal Information</h2>
                  <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { key: 'name', label: 'Full Name', placeholder: 'Alex Johnson' },
                      { key: 'phone', label: 'Phone Number', placeholder: '+1 (555) 000-0000' },
                      { key: 'country', label: 'Country', placeholder: 'United States' },
                    ].map(({ key, label, placeholder }) => (
                      <div key={key}>
                        <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">{label}</label>
                        <input
                          type="text"
                          value={profileForm[key]}
                          onChange={e => setProfileForm(f => ({ ...f, [key]: e.target.value }))}
                          placeholder={placeholder}
                          className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-sm font-medium text-navy-800 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                        />
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">Bio</label>
                      <textarea
                        rows={3}
                        value={profileForm.bio}
                        onChange={e => setProfileForm(f => ({ ...f, bio: e.target.value }))}
                        placeholder="Tell us a bit about yourself and your travel style..."
                        className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-sm font-medium text-navy-800 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
                      />
                    </div>
                    <div className="sm:col-span-2 flex justify-end pt-2">
                      <button type="submit" className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-sm transition-colors">
                        <Save className="w-4 h-4" /> Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          )}

          {/* ══ SETTINGS ══ */}
          {activeTab === 'settings' && (
            <motion.div key="settings" {...fadeIn} className="flex flex-col gap-6">
              <div>
                <h1 className="text-2xl font-extrabold text-navy-900">Settings</h1>
                <p className="text-sm text-navy-500 mt-1">Manage your security and notification preferences.</p>
              </div>

              {/* Change password */}
              <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-navy-900 mb-5 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-primary-500" /> Change Password
                </h2>
                <form onSubmit={handlePasswordSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { key: 'current', label: 'Current Password' },
                    { key: 'new', label: 'New Password' },
                    { key: 'confirm', label: 'Confirm New' },
                  ].map(({ key, label }) => (
                    <div key={key}>
                      <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">{label}</label>
                      <div className="flex items-center bg-navy-50 border border-navy-100 rounded-xl px-3.5 py-2.5 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
                        <input
                          type={showPws[key] ? 'text' : 'password'}
                          value={passwordForm[key]}
                          onChange={e => setPasswordForm(f => ({ ...f, [key]: e.target.value }))}
                          placeholder="••••••••"
                          className="flex-grow bg-transparent outline-none text-sm font-medium text-navy-800"
                        />
                        <button type="button" onClick={() => setShowPws(p => ({ ...p, [key]: !p[key] }))} className="text-navy-400 hover:text-navy-600">
                          {showPws[key] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="sm:col-span-3 flex justify-end">
                    <button type="submit" className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-sm transition-colors">
                      <Lock className="w-4 h-4" /> Update Password
                    </button>
                  </div>
                </form>
              </div>

              {/* Notification prefs */}
              <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-navy-900 mb-5 flex items-center gap-2">
                  <Bell className="w-4 h-4 text-primary-500" /> Notification Preferences
                </h2>
                <div className="flex flex-col gap-4">
                  {Object.entries({
                    bookingUpdates: { label: 'Booking Updates', desc: 'Get notified about booking confirmations and changes.' },
                    wishlistAlerts: { label: 'Wishlist Price Alerts', desc: 'Be notified when saved trips go on sale.' },
                    promotions: { label: 'Promotions & Deals', desc: 'Receive our weekly deals and special offers.' },
                    newsletter: { label: 'Travel Newsletter', desc: 'Monthly travel inspiration and destination guides.' },
                  }).map(([key, { label, desc }]) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-navy-50 last:border-b-0">
                      <div>
                        <p className="font-semibold text-navy-800 text-sm">{label}</p>
                        <p className="text-xs text-navy-400">{desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifPrefs(p => ({ ...p, [key]: !p[key] }))}
                        className={`relative w-11 h-6 rounded-full transition-colors ${notifPrefs[key] ? 'bg-primary-500' : 'bg-navy-200'}`}
                      >
                        <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${notifPrefs[key] ? 'left-6' : 'left-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => showToast('Notification preferences saved', 'success')}
                    className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-2.5 rounded-xl shadow-sm transition-colors text-sm"
                  >
                    <Save className="w-4 h-4" /> Save Preferences
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default TravelerDashboard;
