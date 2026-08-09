import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { destinations, trips, experiences, testimonials, blogPosts } from '../data/mockData';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import {
  Search, MapPin, Calendar, Users, ArrowRight, Star, Heart,
  CheckCircle2, ShieldCheck, Headphones, Percent, Globe, Clock, TrendingUp, Award
} from 'lucide-react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

// ─── Reusable TripCard ───────────────────────────────────────────────
const TripCard = ({ trip, onWishlist, inWishlist, onView }) => (
  <motion.div
    whileHover={{ y: -6 }}
    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    className="group bg-white rounded-2xl overflow-hidden border border-navy-100 shadow-sm hover:shadow-xl hover:border-navy-200 transition-shadow flex flex-col"
  >
    {/* Image */}
    <div className="relative h-52 overflow-hidden">
      <img
        src={trip.image}
        alt={trip.title}
        loading="lazy"
        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />

      {/* Heart */}
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={(e) => { e.stopPropagation(); onWishlist(trip.id); }}
        className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-md backdrop-blur-sm transition-colors ${
          inWishlist ? 'bg-red-500 text-white' : 'bg-white/80 text-navy-500 hover:text-red-500'
        }`}
      >
        <Heart className={`w-3.5 h-3.5 ${inWishlist ? 'fill-white' : ''}`} />
      </motion.button>

      {/* Duration badge */}
      <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/95 text-navy-800 text-[10px] font-bold rounded-full shadow-sm flex items-center gap-1">
        <Clock className="w-3 h-3" /> {trip.duration}
      </span>
    </div>

    {/* Content */}
    <div className="p-5 flex-grow flex flex-col">
      {/* Top row */}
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

      {/* Title */}
      <h3 className="font-bold text-navy-900 leading-snug mb-3 line-clamp-2 group-hover:text-primary-700 transition-colors">
        {trip.title}
      </h3>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4 flex-grow">
        {trip.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-[10px] font-medium bg-navy-50 text-navy-500 px-2 py-0.5 rounded-md">
            {tag}
          </span>
        ))}
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between pt-4 border-t border-navy-100">
        <div>
          <span className="block text-[9px] text-navy-400 font-semibold uppercase tracking-wide">From</span>
          <span className="text-lg font-extrabold text-navy-900">${trip.price.toLocaleString()}</span>
          <span className="text-[10px] text-navy-400 font-medium"> /person</span>
        </div>
        <motion.button
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => onView(trip.id)}
          className="flex items-center gap-1.5 text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-xl transition-colors shadow-sm"
        >
          View <ArrowRight className="w-3.5 h-3.5" />
        </motion.button>
      </div>
    </div>
  </motion.div>
);

// ─── Animated counter ────────────────────────────────────────────────
const CountUp = ({ target, suffix = '' }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
};

// ─── Home ────────────────────────────────────────────────────────────
const Home = () => {
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const [searchWhere, setSearchWhere] = useState('');
  const [searchGuests, setSearchGuests] = useState('1 Guest');
  const heroRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/explore', { state: { destination: searchWhere, guests: searchGuests } });
    if (searchWhere) showToast(`Searching trips to ${searchWhere}…`, 'info');
  };

  const handleWishlist = (id) => {
    const added = !isInWishlist(id);
    toggleWishlist(id);
    showToast(added ? 'Added to wishlist ❤️' : 'Removed from wishlist', added ? 'success' : 'info');
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  const stats = [
    { label: 'Happy Travelers', value: 50000, suffix: '+', icon: <Globe className="w-5 h-5" /> },
    { label: 'Destinations', value: 120, suffix: '+', icon: <MapPin className="w-5 h-5" /> },
    { label: 'Curated Trips', value: 340, suffix: '+', icon: <TrendingUp className="w-5 h-5" /> },
    { label: 'Award Winning', value: 14, suffix: ' Awards', icon: <Award className="w-5 h-5" /> },
  ];

  const features = [
    { title: 'Best Price Guarantee', desc: 'Found it cheaper? We match the price, no questions asked.', icon: <Percent className="w-5 h-5 text-primary-600" /> },
    { title: 'Trusted Partners', desc: 'Every operator is vetted for local safety and standards.', icon: <CheckCircle2 className="w-5 h-5 text-primary-600" /> },
    { title: '24/7 Global Support', desc: 'Our global support team is always available, no matter the timezone.', icon: <Headphones className="w-5 h-5 text-primary-600" /> },
    { title: 'Secure Booking', desc: 'Fully encrypted transactions keeping your data completely safe.', icon: <ShieldCheck className="w-5 h-5 text-primary-600" /> },
  ];

  return (
    <div className="overflow-x-hidden">

      {/* ══════════════════════════════════════════
          1. HERO SECTION
      ══════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-[96vh] flex items-center justify-center bg-navy-950 overflow-hidden">
        {/* BG Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80"
            alt="Scenic travel destination"
            className="w-full h-full object-cover opacity-55"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1920&q=80'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-navy-950/30 to-navy-950/90" />
        </div>

        {/* Floating glow orbs */}
        <div className="absolute top-1/3 left-[5%] w-80 h-80 bg-primary-500/12 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-[8%] w-96 h-96 bg-accent-500/10 rounded-full blur-[140px] pointer-events-none" />

        {/* Hero content */}
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10 text-white pt-10">
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 border border-white/20 backdrop-blur-md rounded-full text-xs font-semibold text-primary-200 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
            Curated travel experiences, trusted by 50,000+ explorers
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold tracking-tight leading-[1.05] mb-6"
            style={{ fontSize: 'clamp(2.4rem, 7vw, 5.25rem)' }}
          >
            Discover places you'll{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-accent-300">
              never forget.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-base sm:text-lg md:text-xl text-white/75 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Go farther. Feel more. Curated stays, signature experiences,
            and guided journeys across 120+ destinations worldwide.
          </motion.p>

          {/* ── Search Widget ── */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-4xl mx-auto"
          >
            <form
              onSubmit={handleSearch}
              className="bg-white rounded-2xl shadow-2xl shadow-navy-950/30 p-2 grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-2"
            >
              {/* Destination input */}
              <div className="flex items-center gap-3 px-4 py-3 border border-navy-100 rounded-xl focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
                <MapPin className="w-4 h-4 text-primary-500 shrink-0" />
                <div className="flex-grow text-left">
                  <label className="block text-[9px] font-bold text-navy-400 uppercase tracking-widest mb-0.5">Where to?</label>
                  <input
                    type="text"
                    placeholder="Search destinations, cities..."
                    value={searchWhere}
                    onChange={(e) => setSearchWhere(e.target.value)}
                    className="w-full bg-transparent border-0 outline-none text-navy-800 text-sm font-semibold placeholder-navy-300"
                  />
                </div>
              </div>

              {/* Dates */}
              <div className="flex items-center gap-3 px-4 py-3 border border-navy-100 rounded-xl focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
                <Calendar className="w-4 h-4 text-primary-500 shrink-0" />
                <div className="text-left">
                  <label className="block text-[9px] font-bold text-navy-400 uppercase tracking-widest mb-0.5">When?</label>
                  <select className="bg-transparent border-0 outline-none text-navy-800 text-sm font-semibold cursor-pointer w-full">
                    <option>Anytime</option>
                    <option>Sep 2026</option>
                    <option>Oct 2026</option>
                    <option>Nov 2026</option>
                    <option>Dec 2026</option>
                  </select>
                </div>
              </div>

              {/* Guests */}
              <div className="flex items-center gap-3 px-4 py-3 border border-navy-100 rounded-xl focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
                <Users className="w-4 h-4 text-primary-500 shrink-0" />
                <div className="text-left">
                  <label className="block text-[9px] font-bold text-navy-400 uppercase tracking-widest mb-0.5">Travelers</label>
                  <select
                    value={searchGuests}
                    onChange={(e) => setSearchGuests(e.target.value)}
                    className="bg-transparent border-0 outline-none text-navy-800 text-sm font-semibold cursor-pointer"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6+ Guests">6+ Guests</option>
                  </select>
                </div>
              </div>

              {/* Search button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold px-7 py-3 rounded-xl shadow-md shadow-primary-500/20 transition-colors"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-2 mt-6"
          >
            {['Bali', 'Paris', 'Tokyo', 'Maldives', 'Switzerland'].map((d) => (
              <button
                key={d}
                onClick={() => { setSearchWhere(d); navigate('/explore', { state: { destination: d } }); }}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-xs font-medium text-white/80 hover:text-white transition-all backdrop-blur-sm"
              >
                {d}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          2. STATS BAR
      ══════════════════════════════════════════ */}
      <section className="bg-white border-y border-navy-100 py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="flex items-center justify-center gap-2 text-primary-500 mb-1">
                {s.icon}
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-navy-900 tracking-tight">
                <CountUp target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-xs text-navy-400 font-medium mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          3. POPULAR DESTINATIONS
      ══════════════════════════════════════════ */}
      <section id="popular-destinations" className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">World's Best</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">Popular Destinations</h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:gap-3 transition-all"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Destination grid — featured layout */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {destinations.slice(0, 4).map((dest, i) => (
              <motion.div
                key={dest.id}
                variants={fadeUp}
                onClick={() => navigate(`/destinations/${dest.id}`)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all ${i === 0 ? 'sm:row-span-2 sm:col-span-1' : ''}`}
                style={{ minHeight: i === 0 ? '420px' : '200px', height: i > 0 ? '200px' : undefined }}
              >
                <img
                  src={dest.image}
                  alt={dest.title}
                  loading="lazy"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-900/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-accent-300 uppercase tracking-wider">{dest.country}</span>
                    <span className="flex items-center gap-1 text-[10px] font-bold bg-white/15 backdrop-blur-md px-2 py-0.5 rounded-full">
                      <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />{dest.rating}
                    </span>
                  </div>
                  <h3 className={`font-bold tracking-tight ${i === 0 ? 'text-2xl' : 'text-lg'}`}>{dest.title}</h3>
                  {i === 0 && (
                    <p className="text-xs text-white/70 mt-1 line-clamp-2 leading-relaxed">{dest.description}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Second row */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5"
          >
            {destinations.slice(4, 7).map((dest) => (
              <motion.div
                key={dest.id}
                variants={fadeUp}
                onClick={() => navigate(`/destinations/${dest.id}`)}
                className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
              >
                <img
                  src={dest.image}
                  alt={dest.title}
                  loading="lazy"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[10px] font-bold text-accent-300 uppercase block mb-0.5">{dest.country}</span>
                  <h3 className="text-lg font-bold">{dest.title}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          4. TRENDING TRIPS
      ══════════════════════════════════════════ */}
      <section className="py-24 bg-navy-50/70 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">Editor's Pick</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">Trending Trips</h2>
            </div>
            <Link to="/explore" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:gap-3 transition-all">
              All trips <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {trips.slice(0, 6).map((trip) => (
              <motion.div key={trip.id} variants={fadeUp}>
                <TripCard
                  trip={trip}
                  inWishlist={isInWishlist(trip.id)}
                  onWishlist={handleWishlist}
                  onView={(id) => navigate(`/trips/${id}`)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          5. WHY CHOOSE US
      ══════════════════════════════════════════ */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-3">Why Roamly</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight mb-4">Travel with complete confidence</h2>
            <p className="text-navy-500 max-w-lg mx-auto text-sm leading-relaxed">
              We've built a platform you can trust — backed by thousands of verified reviews and a dedicated team.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((f, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="p-6 rounded-2xl border border-navy-100 bg-white hover:border-primary-200 hover:shadow-md transition-all text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-bold text-navy-800 mb-2 leading-tight">{f.title}</h3>
                <p className="text-sm text-navy-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          6. EXPERIENCE CATEGORIES
      ══════════════════════════════════════════ */}
      <section className="py-24 bg-navy-50/70 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-3">Explore Themes</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">Travel by Mood</h2>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                onClick={() => navigate(`/experiences?category=${exp.id}`)}
                className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  loading="lazy"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-xl font-bold mb-1.5">{exp.title}</h3>
                  <p className="text-xs text-white/70 mb-3 line-clamp-2 leading-relaxed">{exp.description}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-300 group-hover:gap-2.5 transition-all">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          7. SPECIAL OFFER BANNER
      ══════════════════════════════════════════ */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-accent-600 px-8 py-14 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent_60%)] pointer-events-none" />
            <div className="max-w-lg text-center lg:text-left">
              <span className="inline-block bg-white/15 border border-white/25 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full backdrop-blur-md mb-4">
                Limited Time
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3">
                Autumn Sale — 15% off signature trips!
              </h3>
              <p className="text-primary-100/80 text-sm leading-relaxed">
                Book before September 1st with code{' '}
                <strong className="text-white bg-white/15 px-2 py-0.5 rounded border border-white/25">ROAM15</strong>
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/explore')}
              className="shrink-0 bg-white text-primary-700 font-bold px-7 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              Explore Deals <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          8. TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section className="py-24 bg-navy-50/70 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-3">Guest Reviews</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">What Travelers Say</h2>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                variants={fadeUp}
                className="bg-white rounded-2xl border border-navy-100 shadow-sm p-7 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-navy-700 leading-relaxed mb-6 italic">"{t.review}"</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-navy-50">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0ea5e9&color=fff`; }}
                    className="w-10 h-10 rounded-full object-cover border border-navy-100"
                  />
                  <div>
                    <p className="text-sm font-bold text-navy-800">{t.name}</p>
                    <p className="text-[10px] text-navy-400 font-medium">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          9. BLOG / TRAVEL STORIES
      ══════════════════════════════════════════ */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">Travel Blog</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight">Stories & Inspiration</h2>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:gap-3 transition-all">
              All stories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {blogPosts.map((post) => (
              <motion.article
                key={post.slug}
                variants={fadeUp}
                onClick={() => navigate(`/blog/${post.slug}`)}
                className="group bg-white rounded-2xl overflow-hidden border border-navy-100 shadow-sm hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 text-navy-700 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[10px] text-navy-400 font-medium mb-2.5">
                    <span>{post.date}</span>
                    <span>•</span>
                    <Clock className="w-3 h-3" /><span>{post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-navy-900 leading-snug mb-2 group-hover:text-primary-700 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-navy-500 line-clamp-2 leading-relaxed mb-4">{post.summary}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 group-hover:gap-2 transition-all">
                    Read more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          10. CTA FOOTER SECTION
      ══════════════════════════════════════════ */}
      <section className="py-20 bg-navy-900 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          <p className="text-xs font-bold text-primary-400 uppercase tracking-widest mb-4">Start Your Journey</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-5">
            Your next adventure is<br />one click away.
          </h2>
          <p className="text-navy-300/80 text-sm mb-8 leading-relaxed">
            Join 50,000+ travelers who trust Roamly to craft their most
            meaningful journeys. No stress, just travel.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/explore')}
              className="px-7 py-3.5 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl shadow-lg transition-colors"
            >
              Explore Trips
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/signup')}
              className="px-7 py-3.5 bg-white/10 border border-white/20 hover:bg-white/15 text-white font-bold rounded-xl transition-colors"
            >
              Create Free Account
            </motion.button>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Home;
