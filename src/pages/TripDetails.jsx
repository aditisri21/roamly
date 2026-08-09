import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { trips } from '../data/mockData';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import {
  Star, Clock, MapPin, Heart, ChevronDown, ChevronUp,
  Check, X, ShieldAlert, Calendar, Users, ArrowRight,
  Compass, Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const { isAuthenticated } = useAuth();

  const savedCustom = JSON.parse(localStorage.getItem('roamly_custom_trips') || '[]');
  const allTrips = [...trips, ...savedCustom];
  const trip = allTrips.find(t => t.id === parseInt(id));

  const [selectedDate, setSelectedDate] = useState(trip?.dates?.[0]);
  const [travelersCount, setTravelersCount] = useState(1);
  const [activeTab, setActiveTab] = useState('itinerary');
  const [openItineraryIndex, setOpenItineraryIndex] = useState(0);

  if (!trip) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6">
        <div className="w-16 h-16 rounded-2xl bg-navy-100 flex items-center justify-center mb-5">
          <Compass className="w-7 h-7 text-navy-400" />
        </div>
        <h2 className="text-2xl font-bold text-navy-800 mb-2">Trip Not Found</h2>
        <p className="text-sm text-navy-500 mb-6">We couldn't find the trip you're looking for.</p>
        <button onClick={() => navigate('/explore')} className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-xl shadow-sm transition-colors">
          Back to Explore
        </button>
      </div>
    );
  }

  const totalCost = travelersCount * trip.price;

  const handleBookNow = () => {
    if (!isAuthenticated) {
      showToast('Please log in to book this trip', 'info');
      navigate('/login', { state: { from: `/trips/${trip.id}` } });
      return;
    }
    navigate(`/booking/${trip.id}`, {
      state: { selectedDate, travelersCount, totalCost, tripTitle: trip.title, tripImage: trip.image }
    });
    showToast('Opening booking wizard…', 'success');
  };

  const handleWishlist = () => {
    const added = !isInWishlist(trip.id);
    toggleWishlist(trip.id);
    showToast(added ? 'Added to wishlist ❤️' : 'Removed from wishlist', added ? 'success' : 'info');
  };

  const tabs = [
    { label: 'Itinerary', value: 'itinerary' },
    { label: "What's Included", value: 'inclusions' },
    { label: 'Highlights', value: 'highlights' },
  ];

  const imgFallback = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80';
  };

  return (
    <div className="min-h-screen bg-navy-50 pb-24">

      {/* ══ HERO IMAGE GALLERY ══════════════════════════════════════ */}
      <section className="pt-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-0">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-3 rounded-2xl overflow-hidden h-[480px]">
            {/* Main image */}
            <div className="relative overflow-hidden group">
              <img
                src={trip.images?.[0] || trip.image}
                alt={trip.title}
                onError={imgFallback}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
              {/* Wishlist */}
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={handleWishlist}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm transition-colors ${
                  isInWishlist(trip.id) ? 'bg-red-500 text-white' : 'bg-white/85 text-navy-600 hover:text-red-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${isInWishlist(trip.id) ? 'fill-white' : ''}`} />
              </motion.button>
              {/* Destination badge */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-primary-600" />
                <span className="text-xs font-bold text-navy-800">{trip.destination}</span>
              </div>
            </div>

            {/* Side images */}
            <div className="hidden md:flex flex-col gap-3">
              <div className="flex-1 overflow-hidden rounded-r-none relative group">
                <img
                  src={trip.images?.[1] || trip.image}
                  alt="Gallery 2"
                  onError={imgFallback}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </div>
              <div className="flex-1 overflow-hidden relative group">
                <img
                  src={trip.images?.[2] || trip.image}
                  alt="Gallery 3"
                  onError={imgFallback}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-navy-950/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-white text-xs font-bold bg-navy-950/60 px-3 py-1 rounded-full">View All</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ MAIN CONTENT ════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">

        {/* ── Left Column ──────────────────────────────────────── */}
        <div className="lg:col-span-8 flex flex-col gap-8">

          {/* Title block */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-bold uppercase tracking-wider rounded-full">
                {trip.destination}
              </span>
              <span className="flex items-center gap-1 px-3 py-1 bg-amber-50 border border-amber-100 text-amber-700 text-xs font-semibold rounded-full">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                {trip.rating} · {trip.reviewCount} Reviews
              </span>
              {trip.tags.slice(0, 2).map(tag => (
                <span key={tag} className="px-2.5 py-1 bg-navy-50 text-navy-500 text-[10px] font-bold uppercase tracking-wider rounded-full flex items-center gap-1">
                  <Tag className="w-2.5 h-2.5" />{tag}
                </span>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight mb-6">
              {trip.title}
            </h1>

            {/* Quick specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white border border-navy-100 rounded-2xl shadow-sm">
              {[
                { icon: <Clock className="w-4 h-4" />, label: 'Duration', val: trip.duration },
                { icon: <MapPin className="w-4 h-4" />, label: 'Location', val: trip.destination },
                { icon: <Calendar className="w-4 h-4" />, label: 'Tour Dates', val: `${trip.dates.length} Options` },
                { icon: <Users className="w-4 h-4" />, label: 'Group Size', val: 'Max 10 guests' },
              ].map(({ icon, label, val }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-navy-400 uppercase tracking-wider block">{label}</span>
                    <span className="text-sm font-bold text-navy-800">{val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white border border-navy-100 rounded-2xl shadow-sm overflow-hidden">
            {/* Tab nav */}
            <div className="flex border-b border-navy-100 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`relative px-6 py-4 text-sm font-bold transition-colors whitespace-nowrap ${
                    activeTab === tab.value
                      ? 'text-primary-600'
                      : 'text-navy-400 hover:text-navy-700'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.value && (
                    <motion.span
                      layoutId="trip-tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 rounded-t-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {activeTab === 'itinerary' && (
                  <motion.div
                    key="itinerary"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="relative"
                  >
                    {/* Timeline */}
                    <div className="flex flex-col gap-0">
                      {trip.itinerary.map((day, idx) => (
                        <div key={day.day} className="flex gap-4">
                          {/* Timeline track */}
                          <div className="flex flex-col items-center shrink-0">
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-extrabold border-2 transition-colors ${
                              openItineraryIndex === idx
                                ? 'bg-primary-600 border-primary-600 text-white'
                                : 'bg-white border-navy-200 text-navy-500'
                            }`}>
                              {day.day}
                            </div>
                            {idx < trip.itinerary.length - 1 && (
                              <div className="w-0.5 flex-grow my-1 bg-navy-100" />
                            )}
                          </div>
                          {/* Content */}
                          <div className={`flex-grow pb-5 ${idx < trip.itinerary.length - 1 ? 'mb-0' : ''}`}>
                            <button
                              onClick={() => setOpenItineraryIndex(openItineraryIndex === idx ? null : idx)}
                              className="w-full flex items-center justify-between text-left py-2 group"
                            >
                              <span className="font-bold text-navy-800 group-hover:text-primary-600 transition-colors">
                                {day.title}
                              </span>
                              {openItineraryIndex === idx
                                ? <ChevronUp className="w-4 h-4 text-primary-500 shrink-0" />
                                : <ChevronDown className="w-4 h-4 text-navy-300 shrink-0" />}
                            </button>
                            <AnimatePresence>
                              {openItineraryIndex === idx && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <p className="text-sm text-navy-500 leading-relaxed pb-2 pr-4">
                                    {day.desc}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'inclusions' && (
                  <motion.div
                    key="inclusions"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                  >
                    <div>
                      <h4 className="font-bold text-navy-800 mb-4 flex items-center gap-2 text-sm">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                          <Check className="w-3 h-3 text-emerald-600" />
                        </span>
                        Included
                      </h4>
                      <ul className="flex flex-col gap-3">
                        {trip.inclusions.map((inc, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-navy-600">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-navy-800 mb-4 flex items-center gap-2 text-sm">
                        <span className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                          <X className="w-3 h-3 text-red-500" />
                        </span>
                        Not Included
                      </h4>
                      <ul className="flex flex-col gap-3">
                        {trip.exclusions.map((exc, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-navy-500">
                            <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                            <span>{exc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'highlights' && (
                  <motion.div
                    key="highlights"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {trip.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-3 bg-navy-50 p-4 rounded-xl border border-navy-100">
                        <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5">
                          {i + 1}
                        </div>
                        <span className="text-sm text-navy-700 leading-relaxed font-medium">{h}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Meeting Point + Policy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-navy-800 text-sm mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary-500" /> Meeting Point
              </h3>
              <p className="text-sm text-navy-600 leading-relaxed">{trip.meetingPoint}</p>
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-amber-800 text-sm mb-3 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-600" /> Cancellation Policy
              </h3>
              <p className="text-sm text-amber-700 leading-relaxed">{trip.cancellationPolicy}</p>
            </div>
          </div>
        </div>

        {/* ── Sticky Booking Card ───────────────────────────────── */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white border border-navy-100 rounded-2xl shadow-xl overflow-hidden">
            {/* Price header */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-700 px-6 py-5 text-white">
              <p className="text-primary-200 text-xs font-semibold uppercase tracking-widest mb-1">Price per traveler</p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold">${trip.price.toLocaleString()}</span>
                <span className="text-primary-300 text-sm font-medium">/person</span>
              </div>
              <p className="text-primary-300 text-[10px] mt-0.5">All taxes & fees included</p>
            </div>

            <div className="p-5 flex flex-col gap-5">
              {/* Date selection */}
              <div>
                <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2.5">
                  Select Departure Date
                </label>
                <div className="flex flex-col gap-2">
                  {trip.dates.map((date) => (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`w-full text-left py-2.5 px-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${
                        selectedDate === date
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-navy-100 text-navy-700 hover:border-primary-300'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-navy-400" />
                        {new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                      {selectedDate === date && <Check className="w-3.5 h-3.5 text-primary-600" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Travelers */}
              <div>
                <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2.5">
                  Travelers
                </label>
                <div className="flex items-center justify-between p-3.5 border border-navy-100 rounded-xl bg-navy-50">
                  <div>
                    <span className="text-sm font-bold text-navy-800">
                      {travelersCount} {travelersCount === 1 ? 'Traveler' : 'Travelers'}
                    </span>
                    <span className="block text-[10px] text-navy-400">Ages 12–99</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setTravelersCount(c => Math.max(c - 1, 1))}
                      className="w-8 h-8 rounded-lg border border-navy-200 bg-white text-navy-700 font-bold hover:bg-navy-100 transition-colors flex items-center justify-center text-lg leading-none"
                    >
                      −
                    </button>
                    <span className="text-sm font-bold text-navy-900 w-5 text-center">{travelersCount}</span>
                    <button
                      onClick={() => setTravelersCount(c => Math.min(c + 1, 10))}
                      className="w-8 h-8 rounded-lg border border-navy-200 bg-white text-navy-700 font-bold hover:bg-navy-100 transition-colors flex items-center justify-center text-lg leading-none"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Price breakdown */}
              <div className="bg-navy-50 border border-navy-100 rounded-xl p-4">
                <div className="flex justify-between text-xs text-navy-500 font-semibold mb-2.5">
                  <span>${trip.price.toLocaleString()} × {travelersCount} {travelersCount === 1 ? 'person' : 'people'}</span>
                  <span>${totalCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-navy-900 pt-2.5 border-t border-navy-200">
                  <span>Total</span>
                  <span className="text-primary-700">${totalCost.toLocaleString()}</span>
                </div>
              </div>

              {/* Book button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBookNow}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl transition-colors shadow-md shadow-primary-500/20 flex items-center justify-center gap-2"
              >
                Book Now
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <p className="text-center text-[10px] text-navy-400 font-medium">
                🔒 Secure payment · Free cancellation within 24h
              </p>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default TripDetails;
