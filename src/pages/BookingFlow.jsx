import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { trips } from '../data/mockData';
import {
  Check, ShieldCheck, CreditCard, Calendar, Users, MapPin,
  ArrowRight, Download, Home as HomeIcon, Clock, Lock, Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Step Indicator ────────────────────────────────────────────────
const StepIndicator = ({ currentStep }) => {
  const steps = ['Traveler Details', 'Payment', 'Confirmation'];
  const stepIndex = currentStep === 'details' ? 0 : currentStep === 'payment' ? 1 : 2;

  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((label, i) => {
        const done = i < stepIndex;
        const active = i === stepIndex;
        return (
          <React.Fragment key={label}>
            <div className="flex flex-col items-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-sm border-2 transition-all ${
                done ? 'bg-emerald-500 border-emerald-500 text-white' :
                active ? 'bg-primary-600 border-primary-600 text-white' :
                'bg-white border-navy-200 text-navy-400'
              }`}>
                {done ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`mt-1.5 text-[10px] font-bold whitespace-nowrap ${
                active ? 'text-primary-600' : done ? 'text-emerald-600' : 'text-navy-400'
              }`}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-0.5 w-16 sm:w-24 mx-1 mb-5 rounded-full transition-colors ${done ? 'bg-emerald-400' : 'bg-navy-200'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ── Input helper ──────────────────────────────────────────────────
const Field = ({ label, value, onChange, type = 'text', placeholder, required }) => (
  <div>
    <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">
      {label}{required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
    <input
      type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
      className="w-full bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 text-sm font-medium text-navy-800 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all placeholder-navy-300"
    />
  </div>
);

// ── Trip summary sidebar ──────────────────────────────────────────
const TripSummary = ({ trip, date, travelers, totalCost }) => (
  <div className="bg-white border border-navy-100 rounded-2xl overflow-hidden shadow-sm sticky top-24">
    <div className="relative h-36 overflow-hidden">
      <img
        src={trip?.image}
        alt={trip?.title}
        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80'; }}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
      <div className="absolute bottom-3 left-3">
        <span className="text-xs font-bold text-white flex items-center gap-1">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />{trip?.rating}
        </span>
      </div>
    </div>
    <div className="p-5">
      <p className="text-xs font-bold text-primary-600 mb-1 flex items-center gap-1">
        <MapPin className="w-3 h-3" />{trip?.destination}
      </p>
      <h3 className="font-bold text-navy-900 text-sm leading-snug mb-4">{trip?.title}</h3>
      <div className="flex flex-col gap-2.5 text-xs text-navy-500 mb-5">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-navy-400 shrink-0" />
          <span>{trip?.duration}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-navy-400 shrink-0" />
          <span>{date ? new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '—'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-3.5 h-3.5 text-navy-400 shrink-0" />
          <span>{travelers} traveler{travelers !== 1 ? 's' : ''}</span>
        </div>
      </div>
      <div className="border-t border-navy-100 pt-4">
        <div className="flex justify-between text-xs text-navy-500 mb-2">
          <span>${trip?.price?.toLocaleString()} × {travelers}</span>
          <span>${totalCost?.toLocaleString()}</span>
        </div>
        <div className="flex justify-between font-extrabold text-navy-900">
          <span>Total</span>
          <span className="text-primary-700">${totalCost?.toLocaleString()}</span>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-[10px] text-navy-400 font-medium">
        <Lock className="w-3 h-3" /> Secure 256-bit SSL encryption
      </div>
    </div>
  </div>
);

// ── Main component ────────────────────────────────────────────────
const BookingFlow = ({ step }) => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const currentTripId = tripId ? parseInt(tripId) : (location.state?.tripId || null);
  const allTrips = [...trips, ...JSON.parse(localStorage.getItem('roamly_custom_trips') || '[]')];
  const trip = allTrips.find(t => t.id === currentTripId);

  const [formData, setFormData] = useState({
    fullName: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    country: currentUser?.country || 'United States',
    travelersCount: location.state?.travelersCount || 1,
    selectedDate: location.state?.selectedDate || (trip ? trip.dates[0] : ''),
  });

  const [paymentData, setPaymentData] = useState({ cardName: '', cardNumber: '', expiry: '', cvv: '' });
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      showToast('Please log in to proceed with booking', 'info');
      navigate('/login');
    }
  }, [currentUser]);

  const handleDetailsSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      showToast('Please fill in all required fields', 'error'); return;
    }
    const total = formData.travelersCount * (trip ? trip.price : 1000);
    navigate('/booking/payment', { state: { tripId: currentTripId, formData, totalCost: total } });
    showToast('Proceeding to secure payment…', 'success');
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    const { cardName, cardNumber, expiry, cvv } = paymentData;
    if (!cardName || !cardNumber || !expiry || !cvv) {
      showToast('Please fill in all card details', 'error'); return;
    }
    setProcessingPayment(true);
    showToast('Processing payment…', 'info');

    setTimeout(() => {
      const bookingId = 'RM-' + Math.random().toString(36).substr(2, 7).toUpperCase();
      const currentTrip = allTrips.find(t => t.id === location.state?.tripId);
      const newBooking = {
        id: bookingId,
        tripId: location.state?.tripId,
        tripTitle: currentTrip?.title || 'Signature Tour',
        destination: currentTrip?.destination || 'Global',
        tripImage: currentTrip?.image,
        selectedDate: location.state?.formData?.selectedDate,
        travelersCount: location.state?.formData?.travelersCount,
        totalCost: location.state?.totalCost,
        status: 'upcoming',
        userEmail: currentUser.email,
        createdAt: new Date().toISOString(),
      };
      const existing = JSON.parse(localStorage.getItem('roamly_bookings') || '[]');
      localStorage.setItem('roamly_bookings', JSON.stringify([...existing, newBooking]));
      setProcessingPayment(false);
      showToast('Payment approved! Booking confirmed 🎉', 'success');
      navigate('/booking/success', { state: { booking: newBooking } });
    }, 1800);
  };

  const totalCost = (step === 'payment' ? location.state?.totalCost : null)
    || formData.travelersCount * (trip?.price || 1000);

  const currentTrip = step === 'payment'
    ? allTrips.find(t => t.id === location.state?.tripId)
    : trip;

  const currentFormData = step === 'payment' ? (location.state?.formData || formData) : formData;
  const currentTotalCost = step === 'payment' ? location.state?.totalCost : totalCost;

  return (
    <div className="min-h-screen bg-navy-50 pt-20 pb-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">

        {/* Step indicator */}
        {step !== 'success' && <StepIndicator currentStep={step} />}

        {/* ══ STEP 1: TRAVELER DETAILS ══ */}
        {step === 'details' && (
          <AnimatePresence mode="wait">
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-7">
                {!trip ? (
                  <div className="bg-white border border-navy-100 rounded-2xl p-12 text-center shadow-sm">
                    <p className="font-bold text-navy-700 mb-2">Trip not found</p>
                    <button onClick={() => navigate('/explore')} className="text-primary-600 font-bold text-sm hover:underline">Browse all trips</button>
                  </div>
                ) : (
                  <div className="bg-white border border-navy-100 rounded-2xl p-6 sm:p-8 shadow-sm">
                    <h2 className="text-xl font-extrabold text-navy-900 mb-6">Traveler Information</h2>
                    <form onSubmit={handleDetailsSubmit} className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field label="Full Name" value={formData.fullName} onChange={e => setFormData(f => ({ ...f, fullName: e.target.value }))} placeholder="Alex Johnson" required />
                        <Field label="Email" type="email" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} placeholder="you@example.com" required />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field label="Phone Number" value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} placeholder="+1 (555) 000-0000" required />
                        <Field label="Country" value={formData.country} onChange={e => setFormData(f => ({ ...f, country: e.target.value }))} placeholder="United States" />
                      </div>

                      <div className="border-t border-navy-50 pt-5">
                        <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">Departure Date</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {trip.dates.map((d) => (
                            <button
                              key={d}
                              type="button"
                              onClick={() => setFormData(f => ({ ...f, selectedDate: d }))}
                              className={`flex items-center justify-between px-4 py-2.5 border rounded-xl text-xs font-bold transition-all ${
                                formData.selectedDate === d
                                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                                  : 'border-navy-100 text-navy-600 hover:border-primary-300'
                              }`}
                            >
                              <span className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-navy-400" />
                                {new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                              </span>
                              {formData.selectedDate === d && <Check className="w-3.5 h-3.5 text-primary-600" />}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-navy-50 pt-5">
                        <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">Number of Travelers</label>
                        <div className="flex items-center gap-4 p-3.5 bg-navy-50 border border-navy-100 rounded-xl w-fit">
                          <button type="button" onClick={() => setFormData(f => ({ ...f, travelersCount: Math.max(f.travelersCount - 1, 1) }))} className="w-8 h-8 rounded-lg border border-navy-200 bg-white font-bold hover:bg-navy-100 transition-colors flex items-center justify-center text-lg leading-none">−</button>
                          <span className="w-6 text-center font-extrabold text-navy-900">{formData.travelersCount}</span>
                          <button type="button" onClick={() => setFormData(f => ({ ...f, travelersCount: Math.min(f.travelersCount + 1, 10) }))} className="w-8 h-8 rounded-lg border border-navy-200 bg-white font-bold hover:bg-navy-100 transition-colors flex items-center justify-center text-lg leading-none">+</button>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 mt-2"
                      >
                        Continue to Payment <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </form>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                <TripSummary
                  trip={trip}
                  date={formData.selectedDate}
                  travelers={formData.travelersCount}
                  totalCost={totalCost}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* ══ STEP 2: PAYMENT ══ */}
        {step === 'payment' && (
          <AnimatePresence mode="wait">
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-7">
                <div className="bg-white border border-navy-100 rounded-2xl p-6 sm:p-8 shadow-sm">
                  <h2 className="text-xl font-extrabold text-navy-900 mb-2">Secure Payment</h2>
                  <p className="text-sm text-navy-400 mb-6 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" /> 256-bit SSL encrypted — demo mode, no real charges
                  </p>

                  {/* Mock card visual */}
                  <div className="bg-gradient-to-br from-primary-700 to-accent-600 rounded-2xl p-5 mb-6 text-white shadow-lg">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <p className="text-[10px] text-primary-200 font-bold uppercase tracking-widest">Card Number</p>
                        <p className="text-sm font-mono font-bold tracking-widest mt-0.5">
                          {paymentData.cardNumber
                            ? paymentData.cardNumber.replace(/\d(?=\d{4})/g, '•').match(/.{1,4}/g)?.join(' ')
                            : '•••• •••• •••• ••••'
                          }
                        </p>
                      </div>
                      <CreditCard className="w-7 h-7 text-white/60" />
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[9px] text-primary-200 uppercase tracking-widest">Cardholder</p>
                        <p className="text-sm font-bold mt-0.5">{paymentData.cardName || 'YOUR NAME'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] text-primary-200 uppercase tracking-widest">Expires</p>
                        <p className="text-sm font-bold mt-0.5">{paymentData.expiry || 'MM/YY'}</p>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handlePaymentSubmit} className="flex flex-col gap-4">
                    <Field label="Cardholder Name" value={paymentData.cardName} onChange={e => setPaymentData(p => ({ ...p, cardName: e.target.value }))} placeholder="Alex Johnson" required />
                    <Field
                      label="Card Number"
                      value={paymentData.cardNumber}
                      onChange={e => setPaymentData(p => ({ ...p, cardNumber: e.target.value.replace(/\D/g, '').slice(0, 16) }))}
                      placeholder="4242 4242 4242 4242"
                      required
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Expiry Date" value={paymentData.expiry} onChange={e => setPaymentData(p => ({ ...p, expiry: e.target.value }))} placeholder="MM/YY" required />
                      <Field label="CVV" value={paymentData.cvv} onChange={e => setPaymentData(p => ({ ...p, cvv: e.target.value.slice(0, 4) }))} placeholder="•••" required />
                    </div>

                    {/* Test card helper */}
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700 font-medium">
                      <strong>Demo mode:</strong> Use card 4242 4242 4242 4242, any future date & any 3-digit CVV.
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={processingPayment}
                      className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-70 text-white font-bold py-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 mt-2"
                    >
                      {processingPayment ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Processing…
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4" /> Confirm & Pay ${currentTotalCost?.toLocaleString()}
                        </>
                      )}
                    </motion.button>
                  </form>
                </div>
              </div>

              <div className="lg:col-span-5">
                <TripSummary
                  trip={currentTrip}
                  date={currentFormData?.selectedDate}
                  travelers={currentFormData?.travelersCount}
                  totalCost={currentTotalCost}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* ══ STEP 3: SUCCESS ══ */}
        {step === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl mx-auto text-center"
          >
            {/* Celebration */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/30"
            >
              <Check className="w-10 h-10 text-white" />
            </motion.div>

            <h1 className="text-3xl font-extrabold text-navy-900 mb-3 tracking-tight">Booking Confirmed!</h1>
            <p className="text-navy-500 text-sm mb-8 leading-relaxed">
              Your adventure awaits. We've sent a confirmation email with your booking details and e-ticket.
            </p>

            {/* Booking card */}
            {location.state?.booking && (
              <div className="bg-white border border-navy-100 rounded-2xl p-6 shadow-sm mb-8 text-left">
                <div className="flex items-start gap-4 mb-5 pb-5 border-b border-navy-50">
                  {location.state.booking.tripImage && (
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-navy-100">
                      <img src={location.state.booking.tripImage} alt="" className="w-full h-full object-cover" onError={e => { e.target.style.display='none'; }} />
                    </div>
                  )}
                  <div className="flex-grow min-w-0">
                    <h3 className="font-bold text-navy-900 text-sm leading-snug mb-1">{location.state.booking.tripTitle}</h3>
                    <p className="text-xs text-primary-600 font-bold flex items-center gap-1">
                      <MapPin className="w-3 h-3" />{location.state.booking.destination}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs mb-5">
                  {[
                    { icon: <Calendar className="w-3.5 h-3.5" />, label: 'Departure', val: location.state.booking.selectedDate ? new Date(location.state.booking.selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '—' },
                    { icon: <Users className="w-3.5 h-3.5" />, label: 'Travelers', val: `${location.state.booking.travelersCount} guest${location.state.booking.travelersCount > 1 ? 's' : ''}` },
                  ].map(({ icon, label, val }) => (
                    <div key={label}>
                      <p className="text-navy-400 font-semibold mb-0.5 flex items-center gap-1">{icon}{label}</p>
                      <p className="font-bold text-navy-800">{val}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between py-4 border-t border-navy-100">
                  <span className="font-bold text-navy-700">Booking ID</span>
                  <span className="font-extrabold text-primary-700 font-mono">{location.state.booking.id}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-700">Total Paid</span>
                  <span className="font-extrabold text-2xl text-emerald-600">${location.state.booking.totalCost?.toLocaleString()}</span>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => showToast('Downloading e-ticket…', 'success')}
                className="flex items-center justify-center gap-2 px-6 py-3 border border-navy-200 text-navy-700 font-bold rounded-xl hover:bg-navy-50 transition-colors"
              >
                <Download className="w-4 h-4" /> Download Ticket
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/dashboard')}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-md transition-colors"
              >
                <HomeIcon className="w-4 h-4" /> My Dashboard
              </motion.button>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default BookingFlow;
