import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { trips } from '../data/mockData';
import {
  Users, Calendar, LayoutDashboard, ShieldCheck, LogOut,
  Check, X, TrendingUp, DollarSign, Package, UserCheck,
  ShieldAlert, Star, ChevronRight, BarChart2, Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'approvals', label: 'Partner Approvals', icon: ShieldCheck },
  { id: 'bookings', label: 'Bookings', icon: Calendar },
];

// ── SVG Line Chart ──────────────────────────────────────────────────
const LineChart = ({ data }) => {
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value));
  const range = max - min || 1;
  const W = 100, H = 50;
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((d.value - min) / range) * H;
    return `${x},${y}`;
  });
  const pathD = `M ${pts.join(' L ')}`;
  const areaD = `M ${pts[0]} L ${pts.join(' L ')} L ${W},${H} L 0,${H} Z`;

  return (
    <div className="relative h-24">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#areaGrad)" />
        <path d={pathD} fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="flex justify-between mt-1 px-1">
        {data.map(d => (
          <span key={d.label} className="text-[9px] text-navy-400 font-bold">{d.label}</span>
        ))}
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('overview');
  const [usersList, setUsersList] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [partnerRequests, setPartnerRequests] = useState([
    { id: 1, name: 'Alpine Peaks Guiding', email: 'alpine@peaks.com', country: 'Switzerland', date: '2026-08-08' },
    { id: 2, name: 'Desert Winds Safaris', email: 'contact@desertwinds.ae', country: 'UAE', date: '2026-08-09' },
    { id: 3, name: 'Coastal Dive Tours', email: 'info@coastaldive.au', country: 'Australia', date: '2026-08-10' },
  ]);

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      showToast('Access restricted to Administrators', 'error');
      navigate('/login');
      return;
    }
    const allBookings = JSON.parse(localStorage.getItem('roamly_bookings') || '[]');
    setBookings(allBookings);
    const allUsers = JSON.parse(localStorage.getItem('roamly_users') || '[]');
    // Always show some mock data
    setUsersList(allUsers.length > 0 ? allUsers : [
      { id: 1, name: 'Alex Johnson', email: 'traveler@roamly.com', role: 'traveler', createdAt: '2026-01-10' },
      { id: 2, name: 'Horizon Tours', email: 'partner@roamly.com', role: 'partner', createdAt: '2026-01-14' },
      { id: 3, name: 'Sara Mensah', email: 'sara@email.com', role: 'traveler', createdAt: '2026-03-22' },
      { id: 4, name: 'Marco DiVenturi', email: 'marco@travel.it', role: 'traveler', createdAt: '2026-04-01' },
    ]);
  }, [currentUser]);

  const handleApprovePartner = (id, name) => {
    setPartnerRequests(p => p.filter(r => r.id !== id));
    showToast(`${name} approved as official partner! ✓`, 'success');
  };
  const handleRejectPartner = (id, name) => {
    setPartnerRequests(p => p.filter(r => r.id !== id));
    showToast(`Partner request for ${name} rejected.`, 'info');
  };

  const handleLogout = () => { logout(); navigate('/'); showToast('Logged out', 'info'); };

  const totalRevenue = bookings.reduce((s, b) => s + (b.totalCost || 0), 0) + 47250;
  const totalTrips = [...trips, ...JSON.parse(localStorage.getItem('roamly_custom_trips') || '[]')].length;

  const kpis = [
    { label: 'Total Users', value: usersList.length + 1242, icon: <Users className="w-5 h-5 text-primary-600" />, bg: 'bg-primary-50', sub: '+18% this month' },
    { label: 'Total Bookings', value: bookings.length + 348, icon: <Calendar className="w-5 h-5 text-accent-600" />, bg: 'bg-accent-50', sub: '+9% this week' },
    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: <DollarSign className="w-5 h-5 text-emerald-600" />, bg: 'bg-emerald-50', sub: 'All time' },
    { label: 'Active Trips', value: totalTrips, icon: <Package className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-50', sub: `Across ${Math.round(totalTrips * 0.7)} destinations` },
    { label: 'Pending Approvals', value: partnerRequests.length, icon: <ShieldAlert className="w-5 h-5 text-purple-600" />, bg: 'bg-purple-50', sub: 'Awaiting review' },
  ];

  const chartData = [
    { label: 'Mar', value: 12000 }, { label: 'Apr', value: 19500 },
    { label: 'May', value: 15000 }, { label: 'Jun', value: 28000 },
    { label: 'Jul', value: 22000 }, { label: 'Aug', value: 35000 },
  ];

  const roleColors = {
    traveler: 'bg-primary-100 text-primary-700',
    partner: 'bg-accent-100 text-accent-700',
    admin: 'bg-purple-100 text-purple-700',
  };

  const fadeIn = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4 } };

  return (
    <div className="min-h-screen bg-navy-50 flex">

      {/* ── Sidebar ── */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-navy-900 min-h-screen sticky top-0 pt-16">
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/30 border border-purple-400/30 flex items-center justify-center text-white font-extrabold text-sm uppercase">
              {currentUser?.name?.charAt(0) || 'A'}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-white text-sm truncate">{currentUser?.name}</p>
              <p className="text-[10px] text-white/40 truncate">{currentUser?.email}</p>
            </div>
          </div>
          <div className="mt-3 px-2 py-1 bg-purple-500/20 border border-purple-400/20 rounded-lg">
            <span className="text-[10px] font-extrabold text-purple-300 uppercase tracking-widest">System Administrator</span>
          </div>
        </div>

        <nav className="flex flex-col gap-1 p-3 flex-grow">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all text-left ${
                activeTab === id
                  ? 'bg-white/10 text-white shadow-sm'
                  : 'text-white/50 hover:bg-white/5 hover:text-white/80'
              }`}
            >
              <Icon className={`w-4 h-4 ${activeTab === id ? 'text-purple-300' : 'text-white/30'}`} />
              {label}
              {id === 'approvals' && partnerRequests.length > 0 && (
                <span className="ml-auto bg-purple-500/40 text-purple-200 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                  {partnerRequests.length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-400 hover:bg-white/5 transition-colors">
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
                activeTab === id ? 'bg-navy-900 text-white' : 'bg-white border border-navy-100 text-navy-600'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />{label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* ══ OVERVIEW ══ */}
          {activeTab === 'overview' && (
            <motion.div key="overview" {...fadeIn} className="flex flex-col gap-8">
              <div>
                <h1 className="text-2xl font-extrabold text-navy-900 tracking-tight">Admin Console</h1>
                <p className="text-sm text-navy-500 mt-1">Platform health and performance summary.</p>
              </div>

              {/* KPI grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
                {kpis.map((k, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-white border border-navy-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className={`w-10 h-10 rounded-xl ${k.bg} flex items-center justify-center mb-3`}>{k.icon}</div>
                    <p className="text-xl font-extrabold text-navy-900">{k.value}</p>
                    <p className="text-xs font-semibold text-navy-500 mt-0.5">{k.label}</p>
                    <p className="text-[10px] text-navy-300 mt-0.5">{k.sub}</p>
                  </motion.div>
                ))}
              </div>

              {/* Charts row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h2 className="font-bold text-navy-900">Revenue Trend</h2>
                    <span className="flex items-center gap-1 text-xs text-emerald-600 font-bold">
                      <TrendingUp className="w-3.5 h-3.5" />+41%
                    </span>
                  </div>
                  <p className="text-xs text-navy-400 mb-4">Last 6 months</p>
                  <LineChart data={chartData} />
                </div>

                {/* Partner pending summary */}
                <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-navy-900">Pending Approvals</h2>
                    <button onClick={() => setActiveTab('approvals')} className="text-xs text-purple-600 font-bold flex items-center gap-1">
                      Review all <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                  {partnerRequests.length === 0 ? (
                    <div className="text-center py-6 text-navy-400">
                      <ShieldCheck className="w-8 h-8 mx-auto mb-2 opacity-40 text-emerald-500" />
                      <p className="text-sm font-medium">All caught up!</p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {partnerRequests.map(req => (
                        <div key={req.id} className="flex items-center gap-3 p-3 bg-navy-50 rounded-xl">
                          <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-extrabold shrink-0">
                            {req.name.charAt(0)}
                          </div>
                          <div className="flex-grow min-w-0">
                            <p className="text-sm font-bold text-navy-800 truncate">{req.name}</p>
                            <p className="text-[10px] text-navy-400">{req.country}</p>
                          </div>
                          <div className="flex gap-1 shrink-0">
                            <button onClick={() => handleApprovePartner(req.id, req.name)} className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 hover:bg-emerald-200 flex items-center justify-center transition-colors">
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => handleRejectPartner(req.id, req.name)} className="w-7 h-7 rounded-lg bg-red-100 text-red-500 hover:bg-red-200 flex items-center justify-center transition-colors">
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* ══ USERS ══ */}
          {activeTab === 'users' && (
            <motion.div key="users" {...fadeIn}>
              <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-navy-900">User Management</h1>
                <p className="text-sm text-navy-500 mt-1">{usersList.length} registered users</p>
              </div>
              <div className="bg-white border border-navy-100 rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-navy-50 border-b border-navy-100">
                        <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">User</th>
                        <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Email</th>
                        <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Role</th>
                        <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Joined</th>
                        <th className="text-center px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-navy-50">
                      {usersList.map((user, i) => (
                        <tr key={user.id || i} className="hover:bg-navy-50/50 transition-colors">
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-extrabold shrink-0 uppercase">
                                {user.name?.charAt(0)}
                              </div>
                              <span className="font-semibold text-navy-800">{user.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-navy-500 text-xs">{user.email}</td>
                          <td className="px-5 py-3.5">
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${roleColors[user.role] || 'bg-navy-100 text-navy-600'}`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-navy-500 text-xs">
                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                          </td>
                          <td className="px-5 py-3.5 text-center">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Active
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* ══ PARTNER APPROVALS ══ */}
          {activeTab === 'approvals' && (
            <motion.div key="approvals" {...fadeIn}>
              <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-navy-900">Partner Approvals</h1>
                <p className="text-sm text-navy-500 mt-1">{partnerRequests.length} pending application{partnerRequests.length !== 1 ? 's' : ''}</p>
              </div>
              {partnerRequests.length === 0 ? (
                <div className="bg-white border border-navy-100 rounded-2xl p-14 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4">
                    <ShieldCheck className="w-7 h-7 text-emerald-500" />
                  </div>
                  <p className="font-bold text-navy-700 mb-1">All applications reviewed</p>
                  <p className="text-sm text-navy-400">New partner applications will appear here.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {partnerRequests.map((req) => (
                    <motion.div
                      key={req.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center gap-5"
                    >
                      <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-700 font-extrabold text-lg flex items-center justify-center shrink-0 uppercase">
                        {req.name.charAt(0)}
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-bold text-navy-900">{req.name}</h3>
                        <p className="text-sm text-navy-500 mt-0.5">{req.email}</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-navy-400 font-medium">
                          <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{req.country}</span>
                          <span>•</span>
                          <span>Applied {new Date(req.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                      </div>
                      <div className="flex gap-3 shrink-0">
                        <button
                          onClick={() => handleRejectPartner(req.id, req.name)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 border border-red-200 font-bold text-sm rounded-xl hover:bg-red-100 transition-colors"
                        >
                          <X className="w-4 h-4" /> Reject
                        </button>
                        <button
                          onClick={() => handleApprovePartner(req.id, req.name)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white font-bold text-sm rounded-xl hover:bg-emerald-700 transition-colors shadow-sm"
                        >
                          <Check className="w-4 h-4" /> Approve
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ══ BOOKINGS ══ */}
          {activeTab === 'bookings' && (
            <motion.div key="bookings" {...fadeIn}>
              <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-navy-900">All Bookings</h1>
                <p className="text-sm text-navy-500 mt-1">{bookings.length} total bookings on the platform</p>
              </div>
              <div className="bg-white border border-navy-100 rounded-2xl shadow-sm overflow-hidden">
                {bookings.length === 0 ? (
                  <div className="flex flex-col items-center py-14 text-center px-6">
                    <Calendar className="w-10 h-10 text-navy-200 mb-3" />
                    <p className="font-bold text-navy-700 mb-1">No bookings yet</p>
                    <p className="text-sm text-navy-400">Platform booking activity will appear here.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-navy-50 border-b border-navy-100">
                          <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Trip</th>
                          <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Traveler</th>
                          <th className="text-left px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Departure</th>
                          <th className="text-right px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Amount</th>
                          <th className="text-center px-5 py-3.5 text-[10px] font-bold text-navy-400 uppercase tracking-widest">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-navy-50">
                        {bookings.map((b, i) => (
                          <tr key={i} className="hover:bg-navy-50/50 transition-colors">
                            <td className="px-5 py-3.5 font-semibold text-navy-800 truncate max-w-[200px]">{b.tripTitle || '—'}</td>
                            <td className="px-5 py-3.5 text-navy-500 text-xs">{b.userEmail || '—'}</td>
                            <td className="px-5 py-3.5 text-navy-500 text-xs">
                              {b.selectedDate ? new Date(b.selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                            </td>
                            <td className="px-5 py-3.5 text-right font-extrabold text-emerald-600">
                              ${(b.totalCost || 0).toLocaleString()}
                            </td>
                            <td className="px-5 py-3.5 text-center">
                              <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                b.status === 'cancelled' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-700'
                              }`}>
                                {b.status || 'confirmed'}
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

        </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminDashboard;
