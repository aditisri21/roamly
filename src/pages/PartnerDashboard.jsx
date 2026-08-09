import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { trips as initialTrips } from '../data/mockData';
import {
  LayoutDashboard, PlusCircle, Calendar, BarChart3, Settings,
  LogOut, MapPin, DollarSign, Star, Trash2, ArrowRight,
  TrendingUp, Users, Eye, Package, Check, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'trips', label: 'My Trips', icon: Package },
  { id: 'bookings', label: 'Bookings', icon: Calendar },
  { id: 'create', label: 'Add Trip', icon: PlusCircle },
];

// ── Simple SVG bar chart ───────────────────────────────────────────
const RevenueChart = ({ data }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div className="flex items-end gap-2 h-28">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: i * 0.06, duration: 0.5, ease: 'easeOut' }}
            style={{ height: `${(d.value / max) * 100}%`, originY: 1 }}
            className="w-full bg-primary-500 rounded-t-lg opacity-80 hover:opacity-100 transition-opacity"
          />
          <span className="text-[9px] text-navy-400 font-bold">{d.label}</span>
        </div>
      ))}
    </div>
  );
};

const PartnerDashboard = ({ tab }) => {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState(tab || 'overview');
  const [customTrips, setCustomTrips] = useState([]);
  const [partnerBookings, setPartnerBookings] = useState([]);

  const [form, setForm] = useState({
    title: '', destination: '', duration: '5', price: '1200',
    category: 'Adventure', image: '', date: '2026-09-15',
    inclusions: 'Gourmet Breakfast, Airport Transfers, Professional Tour Guide',
    exclusions: 'International Flights, Personal Travel Insurance, Tips',
    description: 'An incredible custom local experience with guided walks and cultural highlights.',
  });

  useEffect(() => { setActiveTab(tab || 'overview'); }, [tab]);

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'partner') {
      showToast('Access restricted to Tour Operators', 'error');
      navigate('/login');
      return;
    }
    const saved = JSON.parse(localStorage.getItem('roamly_custom_trips') || '[]');
    setCustomTrips(saved);
    const allBookings = JSON.parse(localStorage.getItem('roamly_bookings') || '[]');
    setPartnerBookings(allBookings.slice(0, 5));
  }, [currentUser]);

  const handleCreateTrip = (e) => {
    e.preventDefault();
    if (!form.title || !form.destination || !form.price) {
      showToast('Please fill in required fields', 'error'); return;
    }
    const newTrip = {
      id: Date.now(),
      title: form.title,
      destination: form.destination,
      destinationId: form.destination.toLowerCase(),
      duration: form.duration + ' Days',
      rating: 5.0, reviewCount: 0,
      price: parseInt(form.price),
      tags: [form.category, 'Featured'],
      image: form.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
      images: [
        form.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80',
      ],
      inclusions: form.inclusions.split(',').map(s => s.trim()),
      exclusions: form.exclusions.split(',').map(s => s.trim()),
      highlights: [form.description.substring(0, 100)],
      meetingPoint: 'Airport Main Arrivals Terminal',
      cancellationPolicy: 'Free cancellation up to 7 days before departure',
      dates: [form.date],
      itinerary: [
        { day: 1, title: 'Arrival & Welcome', desc: 'Arrive and settle in, welcome dinner.' },
        { day: 2, title: 'Exploration Day', desc: 'Full day guided sightseeing tour.' },
        { day: 3, title: 'Cultural Experience', desc: 'Authentic local experiences and culture.' },
        { day: parseInt(form.duration) || 5, title: 'Farewell & Departure', desc: 'Last morning activities and transfer to airport.' },
      ],
      partnerEmail: currentUser?.email,
    };

    const existing = JSON.parse(localStorage.getItem('roamly_custom_trips') || '[]');
    const updated = [...existing, newTrip];
    localStorage.setItem('roamly_custom_trips', JSON.stringify(updated));
    setCustomTrips(updated);
    setForm({ title: '', destination: '', duration: '5', price: '1200', category: 'Adventure', image: '', date: '2026-09-15', inclusions: 'Gourmet Breakfast, Airport Transfers, Professional Tour Guide', exclusions: 'International Flights, Personal Travel Insurance, Tips', description: 'An incredible custom local experience.' });
    showToast(`Trip "${newTrip.title}" published successfully! 🚀`, 'success');
    setActiveTab('trips');
  };

  const handleDeleteTrip = (id) => {
    const updated = customTrips.filter(t => t.id !== id);
    localStorage.setItem('roamly_custom_trips', JSON.stringify(updated));
    setCustomTrips(updated);
    showToast('Trip deleted', 'info');
  };

  const handleLogout = () => { logout(); navigate('/'); showToast('Logged out', 'info'); };

  const allTrips = [...initialTrips.slice(0, 3), ...customTrips];
  const totalRevenue = partnerBookings.reduce((acc, b) => acc + (b.totalCost || 0), 0);
  const avgRating = allTrips.reduce((acc, t) => acc + (t.rating || 0), 0) / Math.max(allTrips.length, 1);

  const stats = [
    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: <DollarSign className="w-5 h-5 text-emerald-600" />, bg: 'bg-emerald-50', sub: 'All time' },
    { label: 'Bookings', value: partnerBookings.length, icon: <Calendar className="w-5 h-5 text-primary-600" />, bg: 'bg-primary-50', sub: 'Total received' },
    { label: 'Active Trips', value: allTrips.length, icon: <Package className="w-5 h-5 text-accent-600" />, bg: 'bg-accent-50', sub: 'Currently listed' },
    { label: 'Avg. Rating', value: avgRating.toFixed(1), icon: <Star className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-50', sub: 'Customer score' },
  ];

  const chartData = [
    { label: 'Mar', value: 1200 }, { label: 'Apr', value: 2400 },
    { label: 'May', value: 1800 }, { label: 'Jun', value: 3600 },
    { label: 'Jul', value: 2900 }, { label: 'Aug', value: 4100 },
  ];

  const fadeIn = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4 } };

  const InputField = ({ label, value, onChange, type = 'text', placeholder, required }) => (
    <div>
      <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-sm font-medium text-navy-800 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-navy-50 flex">

      {/* ── Sidebar ── */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white border-r border-navy-100 min-h-screen sticky top-0 pt-16">
        <div className="p-5 border-b border-navy-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center text-white font-extrabold text-base uppercase shrink-0">
              {currentUser?.name?.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-navy-900 text-sm truncate">{currentUser?.name}</p>
              <p className="text-[10px] text-navy-400 truncate">{currentUser?.email}</p>
            </div>
          </div>
          <div className="mt-3 px-2 py-1 bg-accent-50 rounded-lg">
            <span className="text-[10px] font-extrabold text-accent-700 uppercase tracking-widest">Tour Operator</span>
          </div>
        </div>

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
              {id === 'create' && (
                <span className="ml-auto bg-primary-100 text-primary-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">New</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-navy-100">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors">
            <LogOut className="w-4 h-4" /> Log Out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-grow pt-16 p-6 lg:p-8 overflow-x-hidden">

        {/* Mobile tabs */}
        <div className="flex lg:hidden gap-1 overflow-x-auto mb-6 pb-1 -mx-2 px-2">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                activeTab === id ? 'bg-primary-600 text-white' : 'bg-white border border-navy-100 text-navy-600'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* ══ OVERVIEW ══ */}
          {activeTab === 'overview' && (
            <motion.div key="overview" {...fadeIn} className="flex flex-col gap-8">
              <div>
                <h1 className="text-2xl font-extrabold text-navy-900 tracking-tight">
                  Partner Dashboard
                </h1>
                <p className="text-sm text-navy-500 mt-1">Welcome back, {currentUser?.name?.split(' ')[0]}. Here's your business summary.</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="bg-white border border-navy-100 rounded-2xl p-5 shadow-sm"
                  >
                    <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>{s.icon}</div>
                    <p className="text-2xl font-extrabold text-navy-900">{s.value}</p>
                    <p className="text-xs font-semibold text-navy-500 mt-0.5">{s.label}</p>
                    <p className="text-[10px] text-navy-300 mt-0.5">{s.sub}</p>
                  </motion.div>
                ))}
              </div>

              {/* Revenue chart + recent bookings */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-bold text-navy-900">Revenue Overview</h2>
                    <span className="text-xs text-navy-400 bg-navy-50 px-2 py-1 rounded-lg font-medium">Last 6 months</span>
                  </div>
                  <RevenueChart data={chartData} />
                  <div className="mt-4 pt-4 border-t border-navy-50 flex items-center gap-2 text-sm text-emerald-600 font-bold">
                    <TrendingUp className="w-4 h-4" />
                    <span>+41% vs. last period</span>
                  </div>
                </div>

                <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-bold text-navy-900">Recent Bookings</h2>
                    <button onClick={() => setActiveTab('bookings')} className="text-xs text-primary-600 font-bold flex items-center gap-1">
                      See all <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                  {partnerBookings.length === 0 ? (
                    <div className="text-center py-8 text-navy-400">
                      <Calendar className="w-8 h-8 mx-auto mb-2 opacity-40" />
                      <p className="text-sm">No bookings yet</p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {partnerBookings.slice(0, 4).map((b, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-navy-50 rounded-xl">
                          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-extrabold shrink-0">
                            {(b.travelerName || 'G')?.charAt(0)}
                          </div>
                          <div className="flex-grow min-w-0">
                            <p className="text-sm font-bold text-navy-800 truncate">{b.tripTitle || 'Custom Tour'}</p>
                            <p className="text-[10px] text-navy-400">{b.travelersCount || 1} guest{(b.travelersCount || 1) > 1 ? 's' : ''}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-sm font-extrabold text-emerald-600">${(b.totalCost || 0).toLocaleString()}</p>
                            <span className="text-[10px] font-bold text-emerald-500">confirmed</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* ══ MY TRIPS ══ */}
          {activeTab === 'trips' && (
            <motion.div key="trips" {...fadeIn}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-extrabold text-navy-900">My Trips</h1>
                  <p className="text-sm text-navy-500 mt-1">{customTrips.length} custom trip{customTrips.length !== 1 ? 's' : ''} published</p>
                </div>
                <button
                  onClick={() => setActiveTab('create')}
                  className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold px-4 py-2.5 rounded-xl shadow-sm transition-colors text-sm"
                >
                  <PlusCircle className="w-4 h-4" /> Add Trip
                </button>
              </div>

              {customTrips.length === 0 ? (
                <div className="bg-white border border-navy-100 rounded-2xl p-14 text-center flex flex-col items-center">
                  <Package className="w-10 h-10 text-navy-200 mb-4" />
                  <p className="font-bold text-navy-700 mb-2">No trips published yet</p>
                  <p className="text-sm text-navy-400 mb-6">Create your first trip listing to start receiving bookings.</p>
                  <button onClick={() => setActiveTab('create')} className="flex items-center gap-2 bg-primary-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-primary-700 transition-colors">
                    <PlusCircle className="w-4 h-4" /> Create First Trip
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {customTrips.map((trip) => (
                    <div key={trip.id} className="bg-white border border-navy-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={trip.image}
                          alt={trip.title}
                          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
                          className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
                        <div className="absolute top-3 right-3 flex gap-2">
                          <button
                            onClick={() => navigate(`/trips/${trip.id}`)}
                            className="w-7 h-7 bg-white/90 rounded-lg flex items-center justify-center text-navy-600 hover:text-primary-600 hover:bg-white shadow-sm transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTrip(trip.id)}
                            className="w-7 h-7 bg-white/90 rounded-lg flex items-center justify-center text-navy-600 hover:text-red-500 hover:bg-red-50 shadow-sm transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="absolute bottom-3 left-3">
                          <span className="px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-bold rounded-full">Live</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="text-xs font-bold text-primary-600 mb-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />{trip.destination}
                        </p>
                        <h3 className="font-bold text-navy-900 text-sm leading-snug mb-3 line-clamp-2">{trip.title}</h3>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[9px] text-navy-400 block">Price</span>
                            <span className="font-extrabold text-navy-900">${trip.price.toLocaleString()}</span>
                            <span className="text-[10px] text-navy-400"> /person</span>
                          </div>
                          <span className="text-xs text-navy-400 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />{trip.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ══ BOOKINGS ══ */}
          {activeTab === 'bookings' && (
            <motion.div key="bookings" {...fadeIn}>
              <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-navy-900">Bookings</h1>
                <p className="text-sm text-navy-500 mt-1">{partnerBookings.length} booking{partnerBookings.length !== 1 ? 's' : ''} received</p>
              </div>
              <div className="bg-white border border-navy-100 rounded-2xl shadow-sm overflow-hidden">
                {partnerBookings.length === 0 ? (
                  <div className="flex flex-col items-center py-14 text-center px-6">
                    <Calendar className="w-10 h-10 text-navy-200 mb-3" />
                    <p className="font-bold text-navy-700 mb-1">No bookings yet</p>
                    <p className="text-sm text-navy-400">Bookings for your listed trips will appear here.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-navy-50 border-b border-navy-100">
                          <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Trip</th>
                          <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Traveler</th>
                          <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Date</th>
                          <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Guests</th>
                          <th className="text-right px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Revenue</th>
                          <th className="text-center px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-navy-50">
                        {partnerBookings.map((b, i) => (
                          <tr key={i} className="hover:bg-navy-50/50 transition-colors">
                            <td className="px-5 py-3.5">
                              <p className="font-semibold text-navy-800 truncate max-w-[180px]">{b.tripTitle || 'Custom Tour'}</p>
                            </td>
                            <td className="px-5 py-3.5">
                              <p className="font-medium text-navy-600">{b.travelerName || b.userEmail?.split('@')[0] || 'Guest'}</p>
                            </td>
                            <td className="px-5 py-3.5 text-navy-500 text-xs">
                              {b.selectedDate ? new Date(b.selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                            </td>
                            <td className="px-5 py-3.5 text-navy-600 font-medium">
                              {b.travelersCount || 1}
                            </td>
                            <td className="px-5 py-3.5 text-right font-extrabold text-emerald-600">
                              ${(b.totalCost || 0).toLocaleString()}
                            </td>
                            <td className="px-5 py-3.5 text-center">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                                <Check className="w-2.5 h-2.5 mr-1" />Confirmed
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ══ CREATE TRIP ══ */}
          {activeTab === 'create' && (
            <motion.div key="create" {...fadeIn}>
              <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-navy-900">Add New Trip</h1>
                <p className="text-sm text-navy-500 mt-1">Fill in the details below to publish a new trip listing.</p>
              </div>

              <form onSubmit={handleCreateTrip} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left — main fields */}
                <div className="lg:col-span-2 bg-white border border-navy-100 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
                  <h2 className="font-bold text-navy-900 border-b border-navy-50 pb-4">Trip Details</h2>
                  <InputField label="Trip Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g., 10-Day Bali Cultural Odyssey" required />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="Destination" value={form.destination} onChange={e => setForm(f => ({ ...f, destination: e.target.value }))} placeholder="e.g., Bali, Indonesia" required />
                    <InputField label="Duration (Days)" type="number" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} placeholder="7" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="Price per Person ($)" type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="1200" required />
                    <div>
                      <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">Category</label>
                      <select
                        value={form.category}
                        onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                        className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-sm font-medium text-navy-800 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none"
                      >
                        {['Adventure', 'Luxury', 'Culture', 'Nature', 'Romantic'].map(c => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="Departure Date" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
                    <InputField label="Cover Image URL" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="https://..." />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">Description</label>
                    <textarea
                      rows={3}
                      value={form.description}
                      onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                      placeholder="Describe the trip experience..."
                      className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-sm font-medium text-navy-800 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none resize-none"
                    />
                  </div>
                </div>

                {/* Right — inclusions + publish */}
                <div className="flex flex-col gap-5">
                  <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
                    <h2 className="font-bold text-navy-900">Inclusions & Exclusions</h2>
                    <div>
                      <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">Included (comma-separated)</label>
                      <textarea
                        rows={3}
                        value={form.inclusions}
                        onChange={e => setForm(f => ({ ...f, inclusions: e.target.value }))}
                        className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-sm font-medium text-navy-800 focus:border-primary-400 outline-none resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">Excluded (comma-separated)</label>
                      <textarea
                        rows={3}
                        value={form.exclusions}
                        onChange={e => setForm(f => ({ ...f, exclusions: e.target.value }))}
                        className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-sm font-medium text-navy-800 focus:border-primary-400 outline-none resize-none"
                      />
                    </div>
                  </div>

                  <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm">
                    <h2 className="font-bold text-navy-900 mb-3">Publish Trip</h2>
                    <p className="text-xs text-navy-500 mb-5 leading-relaxed">
                      Your trip will be immediately visible to all Roamly travelers after publishing.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl shadow-md transition-colors"
                    >
                      <PlusCircle className="w-4 h-4" /> Publish Trip
                    </motion.button>
                  </div>
                </div>
              </form>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default PartnerDashboard;
