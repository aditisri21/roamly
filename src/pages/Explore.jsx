import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { trips } from '../data/mockData';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import {
  Search, Grid, List, SlidersHorizontal, Star, Heart,
  Clock, RefreshCw, X, ArrowRight, MapPin, Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Shared TripCard (Grid + List adaptive) ─────────────────────────
const TripCard = ({ trip, isListView, inWishlist, onWishlist, onView }) => {
  if (isListView) {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        className="group bg-white border border-navy-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-primary-100 transition-all flex flex-col sm:flex-row"
      >
        {/* Image */}
        <div className="relative sm:w-56 sm:shrink-0 h-48 sm:h-auto overflow-hidden">
          <img
            src={trip.image}
            alt={trip.title}
            loading="lazy"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
            className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.06]"
          />
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={(e) => { e.stopPropagation(); onWishlist(trip.id); }}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow backdrop-blur-sm transition-colors ${
              inWishlist ? 'bg-red-500 text-white' : 'bg-white/85 text-navy-500 hover:text-red-500'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${inWishlist ? 'fill-white' : ''}`} />
          </motion.button>
        </div>
        {/* Content */}
        <div className="p-5 flex-grow flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold text-primary-600 uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3" />{trip.destination}
              </span>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-navy-700">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {trip.rating}
                <span className="text-navy-400 font-normal">({trip.reviewCount})</span>
              </span>
            </div>
            <h3 className="font-bold text-navy-900 text-base mb-2 leading-snug group-hover:text-primary-700 transition-colors line-clamp-2">
              {trip.title}
            </h3>
            <div className="flex items-center gap-2 text-[11px] text-navy-400 mb-3">
              <Clock className="w-3 h-3" />
              <span>{trip.duration}</span>
              <span className="text-navy-200">•</span>
              <span className="truncate">{trip.meetingPoint}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {trip.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-[10px] font-medium bg-navy-50 text-navy-500 px-2 py-0.5 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between pt-4 mt-3 border-t border-navy-50">
            <div>
              <span className="text-[9px] font-bold text-navy-400 uppercase tracking-wide block">From</span>
              <span className="text-xl font-extrabold text-navy-900">${trip.price.toLocaleString()}</span>
              <span className="text-[10px] text-navy-400"> /person</span>
            </div>
            <motion.button
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onView(trip.id)}
              className="flex items-center gap-1.5 text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-xl shadow-sm transition-colors"
            >
              View <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="group bg-white rounded-2xl overflow-hidden border border-navy-100 shadow-sm hover:shadow-xl hover:border-primary-100 transition-shadow flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={trip.image}
          alt={trip.title}
          loading="lazy"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 via-transparent to-transparent" />
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={(e) => { e.stopPropagation(); onWishlist(trip.id); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow backdrop-blur-sm transition-colors ${
            inWishlist ? 'bg-red-500 text-white' : 'bg-white/85 text-navy-500 hover:text-red-500'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${inWishlist ? 'fill-white' : ''}`} />
        </motion.button>
        <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/95 text-navy-800 text-[10px] font-bold rounded-full shadow-sm flex items-center gap-1">
          <Clock className="w-3 h-3" /> {trip.duration}
        </span>
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-primary-600 uppercase tracking-wider flex items-center gap-1">
            <MapPin className="w-3 h-3" />{trip.destination}
          </span>
          <span className="flex items-center gap-1 text-[11px] font-semibold text-navy-700">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {trip.rating}
            <span className="text-navy-400 font-normal">({trip.reviewCount})</span>
          </span>
        </div>
        <h3 className="font-bold text-navy-900 leading-snug mb-3 line-clamp-2 group-hover:text-primary-700 transition-colors flex-grow">
          {trip.title}
        </h3>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {trip.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] font-medium bg-navy-50 text-navy-500 px-2 py-0.5 rounded-md">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-navy-50 mt-auto">
          <div>
            <span className="text-[9px] font-bold text-navy-400 uppercase tracking-wide block">From</span>
            <span className="text-lg font-extrabold text-navy-900">${trip.price.toLocaleString()}</span>
            <span className="text-[10px] text-navy-400"> /person</span>
          </div>
          <motion.button
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onView(trip.id)}
            className="flex items-center gap-1.5 text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-xl shadow-sm transition-colors"
          >
            View <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// ── Filter Sidebar (shared between desktop + mobile) ───────────────
const FilterPanel = ({ categories, selectedCategory, setSelectedCategory, selectedDuration, setSelectedDuration, maxPrice, setMaxPrice, minRating, setMinRating, resetFilters }) => (
  <div className="flex flex-col gap-6">
    <div className="flex items-center justify-between">
      <h3 className="font-bold text-navy-900 text-base">Filters</h3>
      <button
        onClick={resetFilters}
        className="text-xs font-bold text-navy-400 hover:text-primary-600 flex items-center gap-1 transition-colors"
      >
        <RefreshCw className="w-3 h-3" /> Reset
      </button>
    </div>

    {/* Theme */}
    <div>
      <h4 className="text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-3">Theme</h4>
      <div className="flex flex-col gap-1">
        {categories.map((c) => (
          <button
            key={c.value}
            onClick={() => setSelectedCategory(c.value)}
            className={`text-left text-sm py-2 px-3 rounded-xl font-semibold transition-all ${
              selectedCategory === c.value
                ? 'bg-primary-50 text-primary-700 shadow-sm'
                : 'text-navy-600 hover:bg-navy-50 hover:text-navy-900'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>

    {/* Duration */}
    <div>
      <h4 className="text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-3">Duration</h4>
      <div className="flex flex-col gap-2">
        {[
          { label: 'All Durations', value: 'all' },
          { label: 'Short (≤5 Days)', value: 'short' },
          { label: 'Medium (6–7 Days)', value: 'medium' },
          { label: 'Long (8+ Days)', value: 'long' },
        ].map((d) => (
          <label key={d.value} className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="radio"
              name="duration-filter"
              value={d.value}
              checked={selectedDuration === d.value}
              onChange={() => setSelectedDuration(d.value)}
              className="text-primary-600 accent-primary-600 w-4 h-4"
            />
            <span className="text-sm text-navy-600 font-medium">{d.label}</span>
          </label>
        ))}
      </div>
    </div>

    {/* Price slider */}
    <div>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-[10px] font-bold text-navy-400 uppercase tracking-widest">Max Price</h4>
        <span className="text-sm font-extrabold text-primary-600">${maxPrice.toLocaleString()}</span>
      </div>
      <input
        type="range"
        min="500"
        max="4000"
        step="100"
        value={maxPrice}
        onChange={(e) => setMaxPrice(parseInt(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-primary-600 bg-navy-100"
      />
      <div className="flex justify-between text-[10px] text-navy-400 font-bold mt-1.5">
        <span>$500</span><span>$4,000</span>
      </div>
    </div>

    {/* Rating */}
    <div>
      <h4 className="text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-3">Min Rating</h4>
      <div className="flex flex-col gap-1.5">
        {[{ label: 'Any Rating', val: 0 }, { label: '4.8+ Stars', val: 4.8 }, { label: '4.9+ Stars', val: 4.9 }].map(({ label, val }) => (
          <button
            key={val}
            onClick={() => setMinRating(val)}
            className={`flex items-center gap-2 py-2 px-3 rounded-xl text-sm font-semibold transition-all ${
              minRating === val ? 'bg-primary-50 text-primary-700' : 'text-navy-600 hover:bg-navy-50'
            }`}
          >
            <Star className={`w-4 h-4 ${val > 0 ? 'fill-amber-400 text-amber-400' : 'text-navy-300'}`} />
            {label}
          </button>
        ))}
      </div>
    </div>
  </div>
);

// ── Main Explore Component ──────────────────────────────────────────
const Explore = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [filteredTrips, setFilteredTrips] = useState(trips);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [maxPrice, setMaxPrice] = useState(4000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('recommended');
  const [isListView, setIsListView] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (location.state?.destination) setSearchQuery(location.state.destination);
  }, [location.state]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('roamly_custom_trips') || '[]');
    let result = [...trips, ...saved];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.destination.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }
    if (selectedCategory !== 'all') result = result.filter(t => t.tags.includes(selectedCategory));
    if (selectedDuration !== 'all') {
      result = result.filter(t => {
        const d = parseInt(t.duration);
        if (selectedDuration === 'short') return d <= 5;
        if (selectedDuration === 'medium') return d > 5 && d <= 7;
        if (selectedDuration === 'long') return d > 7;
        return true;
      });
    }
    result = result.filter(t => t.price <= maxPrice);
    if (minRating > 0) result = result.filter(t => t.rating >= minRating);
    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else result.sort((a, b) => b.reviewCount - a.reviewCount);
    setFilteredTrips(result);
  }, [searchQuery, selectedCategory, selectedDuration, maxPrice, minRating, sortBy]);

  const resetFilters = () => {
    setSearchQuery(''); setSelectedCategory('all'); setSelectedDuration('all');
    setMaxPrice(4000); setMinRating(0); setSortBy('recommended');
    showToast('Filters reset', 'info');
  };

  const handleWishlist = (id) => {
    const added = !isInWishlist(id);
    toggleWishlist(id);
    showToast(added ? 'Added to wishlist ❤️' : 'Removed from wishlist', added ? 'success' : 'info');
  };

  const categories = [
    { label: 'All Themes', value: 'all' },
    { label: 'Romantic', value: 'Romantic' },
    { label: 'Adventure', value: 'Adventure' },
    { label: 'Luxury', value: 'Luxury' },
    { label: 'Culture', value: 'Culture' },
    { label: 'Nature', value: 'Nature' },
  ];

  const activeFilterCount = [
    selectedCategory !== 'all',
    selectedDuration !== 'all',
    maxPrice < 4000,
    minRating > 0,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-navy-50">
      {/* ── Hero Header ── */}
      <div className="bg-white border-b border-navy-100 pt-24 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">
              {filteredTrips.length} curated trips
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mb-1">
              Explore Trips
            </h1>
            <p className="text-sm text-navy-500">
              Discover your next adventure from our premium selection of guided tours worldwide.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* ── Toolbar ── */}
        <div className="bg-white border border-navy-100 rounded-2xl p-3 shadow-sm flex flex-col sm:flex-row items-center gap-3 mb-8">
          {/* Search */}
          <div className="relative flex-grow w-full sm:max-w-xs flex items-center bg-navy-50 border border-navy-100 rounded-xl px-3.5 py-2.5 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
            <Search className="w-4 h-4 text-navy-400 shrink-0 mr-2" />
            <input
              type="text"
              placeholder="Search destinations, titles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-0 outline-none text-sm w-full text-navy-800 placeholder-navy-300 font-medium"
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setSearchQuery('')}
                  className="text-navy-400 hover:text-navy-600 ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-bold text-navy-400 uppercase tracking-widest hidden sm:block">Sort</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-navy-50 border border-navy-100 rounded-xl px-3 py-2.5 text-xs font-bold text-navy-700 cursor-pointer outline-none hover:border-navy-200 transition-colors"
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price ↑</option>
              <option value="price-high">Price ↓</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {/* View toggle */}
          <div className="flex items-center bg-navy-50 border border-navy-100 rounded-xl p-1 shrink-0">
            <button
              onClick={() => setIsListView(false)}
              className={`p-2 rounded-lg transition-all ${!isListView ? 'bg-white text-primary-600 shadow-sm' : 'text-navy-400 hover:text-navy-600'}`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsListView(true)}
              className={`p-2 rounded-lg transition-all ${isListView ? 'bg-white text-primary-600 shadow-sm' : 'text-navy-400 hover:text-navy-600'}`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile filter trigger */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden relative flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white font-bold text-xs rounded-xl transition-colors shadow-sm shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </motion.button>
        </div>

        {/* ── Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar — Desktop */}
          <aside className="hidden lg:block lg:col-span-3 self-start">
            <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm sticky top-20">
              <FilterPanel
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedDuration={selectedDuration}
                setSelectedDuration={setSelectedDuration}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                minRating={minRating}
                setMinRating={setMinRating}
                resetFilters={resetFilters}
              />
            </div>
          </aside>

          {/* Results */}
          <main className="lg:col-span-9">
            {/* Results count */}
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-navy-500 font-medium">
                <span className="font-bold text-navy-900">{filteredTrips.length}</span>{' '}
                trip{filteredTrips.length !== 1 ? 's' : ''} found
                {searchQuery && <span> for "<span className="text-primary-600">{searchQuery}</span>"</span>}
              </p>
              {activeFilterCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-red-500 font-semibold hover:underline flex items-center gap-1"
                >
                  <X className="w-3 h-3" /> Clear {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''}
                </button>
              )}
            </div>

            {/* Empty state */}
            {filteredTrips.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-navy-100 rounded-2xl p-16 text-center shadow-sm flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-navy-50 flex items-center justify-center mb-5">
                  <Compass className="w-7 h-7 text-navy-300" />
                </div>
                <h3 className="text-xl font-bold text-navy-800 mb-2">No trips found</h3>
                <p className="text-sm text-navy-500 mb-6 max-w-sm leading-relaxed">
                  We couldn't find trips matching your filters. Try expanding your search or reset all filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-xl transition-colors shadow-sm"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <AnimatePresence mode="popLayout">
                <div
                  className={
                    isListView
                      ? 'flex flex-col gap-5'
                      : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                  }
                >
                  {filteredTrips.map((trip) => (
                    <TripCard
                      key={trip.id}
                      trip={trip}
                      isListView={isListView}
                      inWishlist={isInWishlist(trip.id)}
                      onWishlist={handleWishlist}
                      onView={(id) => navigate(`/trips/${id}`)}
                    />
                  ))}
                </div>
              </AnimatePresence>
            )}
          </main>
        </div>
      </div>

      {/* ── Mobile Filters Drawer ── */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className="fixed top-0 left-0 bottom-0 w-80 max-w-[88vw] bg-white z-50 shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-navy-100 shrink-0">
                <h3 className="font-bold text-navy-900">Filter Trips</h3>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1.5 text-navy-500 hover:text-navy-700 rounded-lg hover:bg-navy-50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-grow overflow-y-auto px-5 py-5">
                <FilterPanel
                  categories={categories}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  selectedDuration={selectedDuration}
                  setSelectedDuration={setSelectedDuration}
                  maxPrice={maxPrice}
                  setMaxPrice={setMaxPrice}
                  minRating={minRating}
                  setMinRating={setMinRating}
                  resetFilters={resetFilters}
                />
              </div>
              <div className="px-5 pb-6 pt-4 border-t border-navy-100 shrink-0 flex gap-3">
                <button
                  onClick={resetFilters}
                  className="flex-1 bg-navy-100 hover:bg-navy-200 text-navy-700 font-bold py-3 rounded-xl text-sm transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl text-sm transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Explore;
