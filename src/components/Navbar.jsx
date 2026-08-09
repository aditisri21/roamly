import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  Menu, X, Search, Globe, User, LogOut, ChevronDown,
  Heart, Briefcase, Settings, Compass, LayoutDashboard, MapPin, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Nav links — each has a unique route prefix for active matching
const NAV_LINKS = [
  { name: 'Explore', path: '/explore' },
  { name: 'Destinations', path: '/destinations' },
  { name: 'Experiences', path: '/experiences' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const { currentUser, logout, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Scroll detection for shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'info');
    navigate('/');
  };

  // Active check: path starts with the nav link's path
  const isNavActive = (path) => {
    if (path === '/explore') return location.pathname === '/explore';
    return location.pathname.startsWith(path);
  };

  const getDashboardPath = () => {
    if (currentUser?.role === 'partner') return '/partner/dashboard';
    if (currentUser?.role === 'admin') return '/admin/dashboard';
    return '/dashboard';
  };

  return (
    <>
      {/* ─── Main Header ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_1px_20px_rgba(0,0,0,0.07)] border-b border-navy-100'
            : 'border-b border-navy-100/0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <motion.div
              whileHover={{ scale: 1.08, rotate: 3 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-600 to-accent-500 flex items-center justify-center text-white font-extrabold text-sm shadow-md shadow-primary-500/20"
            >
              R
            </motion.div>
            <div className="flex flex-col -gap-0.5">
              <span className="font-extrabold text-[1.05rem] tracking-tight text-navy-900 leading-none group-hover:text-primary-600 transition-colors">
                Roamly
              </span>
              <span className="text-[9px] font-semibold text-navy-400 tracking-[0.12em] uppercase leading-none">
                Go Farther
              </span>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    active
                      ? 'text-primary-600'
                      : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50'
                  }`}
                >
                  {link.name}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── Right Controls ── */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/explore')}
              className="p-2 text-navy-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
              title="Search trips"
            >
              <Search className="w-4 h-4" />
            </motion.button>

            {isAuthenticated ? (
              <div ref={dropdownRef} className="relative">
                {/* Avatar button */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border transition-all ${
                    dropdownOpen
                      ? 'border-primary-300 bg-primary-50 shadow-sm'
                      : 'border-navy-200 hover:border-navy-300 hover:bg-navy-50'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-xs uppercase">
                    {currentUser?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="text-xs font-semibold text-navy-700 max-w-[90px] truncate">
                    {currentUser?.name?.split(' ')[0]}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-navy-400 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </motion.button>

                {/* Dropdown */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 top-full mt-2 w-56 bg-white border border-navy-100 rounded-2xl shadow-xl shadow-navy-900/8 overflow-hidden z-50"
                    >
                      {/* Header */}
                      <div className="px-4 py-3 bg-navy-50/80 border-b border-navy-100">
                        <p className="text-xs text-navy-400 font-medium">Signed in as</p>
                        <p className="text-sm font-bold text-navy-800 truncate">{currentUser?.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-primary-100 text-primary-700">
                          {currentUser?.role}
                        </span>
                      </div>

                      <div className="p-1.5">
                        <Link
                          to={getDashboardPath()}
                          className="flex items-center gap-2.5 px-3 py-2 text-sm text-navy-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          <span>Dashboard</span>
                        </Link>
                        {currentUser?.role === 'traveler' && (
                          <Link
                            to="/dashboard/wishlist"
                            className="flex items-center gap-2.5 px-3 py-2 text-sm text-navy-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                          >
                            <Heart className="w-4 h-4" />
                            <span>My Wishlist</span>
                          </Link>
                        )}
                        <Link
                          to={currentUser?.role === 'traveler' ? '/dashboard/profile' : getDashboardPath()}
                          className="flex items-center gap-2.5 px-3 py-2 text-sm text-navy-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                        >
                          <Settings className="w-4 h-4" />
                          <span>Settings</span>
                        </Link>
                        <hr className="my-1 border-navy-100" />
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-all text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-sm font-semibold text-navy-700 hover:text-primary-600 px-4 py-2 rounded-xl hover:bg-navy-50 transition-colors"
                >
                  Log In
                </Link>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/signup"
                    className="text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-xl shadow-md shadow-primary-500/20 transition-colors inline-block"
                  >
                    Get Started
                  </Link>
                </motion.div>
              </div>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-navy-700 hover:text-primary-600 hover:bg-navy-100 rounded-xl transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </header>

      {/* ─── Mobile Drawer ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-navy-950/30 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-white z-50 lg:hidden flex flex-col shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 h-16 border-b border-navy-100">
                <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-primary-600 to-accent-500 flex items-center justify-center text-white font-extrabold text-xs">
                    R
                  </div>
                  <span className="font-extrabold text-navy-900">Roamly</span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-navy-500 hover:text-navy-700 rounded-lg hover:bg-navy-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex-grow px-4 py-5 overflow-y-auto">
                <p className="text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-3 px-2">Navigation</p>
                <div className="flex flex-col gap-0.5">
                  {NAV_LINKS.map((link, i) => {
                    const active = isNavActive(link.path);
                    return (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <Link
                          to={link.path}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all ${
                            active
                              ? 'bg-primary-50 text-primary-700'
                              : 'text-navy-700 hover:bg-navy-50 hover:text-navy-900'
                          }`}
                        >
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />}
                          {link.name}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </nav>

              {/* Drawer Footer */}
              <div className="px-4 pb-6 pt-3 border-t border-navy-100">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center gap-3 p-3 bg-navy-50 rounded-xl mb-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm uppercase shrink-0">
                        {currentUser?.name?.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-navy-800 truncate">{currentUser?.name}</p>
                        <p className="text-xs text-navy-400 truncate">{currentUser?.email}</p>
                      </div>
                    </div>
                    <Link
                      to={getDashboardPath()}
                      onClick={() => setMobileOpen(false)}
                      className="w-full flex items-center justify-center gap-2 font-semibold text-sm text-navy-700 bg-navy-100 hover:bg-navy-200 py-2.5 rounded-xl transition-colors mb-2"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center justify-center gap-2 font-semibold text-sm text-red-500 border border-red-200 hover:bg-red-50 py-2.5 rounded-xl transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Log Out
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="w-full text-center font-semibold text-sm text-navy-700 border border-navy-200 hover:bg-navy-50 py-2.5 rounded-xl transition-colors"
                    >
                      Log In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="w-full text-center font-bold text-sm text-white bg-primary-600 hover:bg-primary-700 py-2.5 rounded-xl transition-colors"
                    >
                      Get Started Free
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
