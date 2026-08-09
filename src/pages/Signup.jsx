import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { User, Mail, Lock, Globe, Eye, EyeOff, Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const InputField = ({ icon: Icon, label, type = 'text', value, onChange, placeholder }) => {
  const [showPw, setShowPw] = useState(false);
  const isPassword = type === 'password';
  return (
    <div>
      {label && (
        <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">
          {label}
        </label>
      )}
      <div className="flex items-center gap-2 bg-navy-50 border border-navy-100 rounded-xl px-3.5 py-2.5 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
        <Icon className="w-4 h-4 text-navy-400 shrink-0" />
        <input
          type={isPassword && showPw ? 'text' : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="flex-grow bg-transparent border-0 outline-none text-sm font-semibold text-navy-800 placeholder-navy-300"
        />
        {isPassword && (
          <button type="button" onClick={() => setShowPw(v => !v)} className="text-navy-400 hover:text-navy-600 transition-colors">
            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );
};

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    country: 'United States', role: 'traveler', agreeTerms: false,
  });

  const update = (key, val) => setFormData(d => ({ ...d, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword, country, role, agreeTerms } = formData;
    if (!name || !email || !password || !confirmPassword) { showToast('Please fill all required fields', 'error'); return; }
    if (password !== confirmPassword) { showToast('Passwords do not match', 'error'); return; }
    if (!agreeTerms) { showToast('Please agree to our Terms & Privacy policy', 'error'); return; }
    const result = signup(name, email, password, country, role);
    if (result.success) {
      showToast(`Welcome to Roamly, ${name}! 🎉`, 'success');
      navigate(role === 'partner' ? '/partner/dashboard' : '/dashboard');
    } else {
      showToast(result.message, 'error');
    }
  };

  const perks = [
    'Access 340+ curated trips worldwide',
    'Save trips to your personal wishlist',
    'Secure booking with 24/7 support',
    'Best price guarantee on every trip',
  ];

  return (
    <div className="min-h-screen flex">
      {/* ── Left Panel — Image ── */}
      <div className="hidden lg:flex lg:w-[48%] relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80"
          alt="Travel beach"
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1400&q=80'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-accent-900/80 via-navy-900/60 to-navy-950/90" />
        <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
          <Link to="/" className="flex items-center gap-2.5 mb-auto">
            <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 backdrop-blur-sm flex items-center justify-center text-white font-extrabold text-sm">
              R
            </div>
            <span className="font-extrabold text-xl tracking-tight">Roamly</span>
          </Link>
          <div>
            <p className="text-xs font-bold text-accent-300 uppercase tracking-widest mb-4">Free to join, always</p>
            <h2 className="text-3xl font-extrabold leading-tight mb-6">
              Join 50,000+<br />explorers today.
            </h2>
            <div className="flex flex-col gap-3">
              {perks.map(perk => (
                <div key={perk} className="flex items-center gap-2.5 text-sm text-white/80">
                  <div className="w-5 h-5 rounded-full bg-accent-500/30 border border-accent-400/40 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent-300" />
                  </div>
                  {perk}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Right Panel — Form ── */}
      <div className="flex-grow flex items-start justify-center bg-white px-6 py-10 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-600 to-accent-500 flex items-center justify-center text-white font-extrabold text-sm">
              R
            </div>
            <span className="font-extrabold text-lg text-navy-900">Roamly</span>
          </Link>

          <h2 className="text-2xl font-extrabold text-navy-900 mb-1">Create your account</h2>
          <p className="text-sm text-navy-400 mb-7">Free forever. No credit card required.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Role selector */}
            <div>
              <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-2">I am a…</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { val: 'traveler', label: '✈️ Traveler', sub: 'Book & explore' },
                  { val: 'partner', label: '🌐 Tour Operator', sub: 'List & sell trips' },
                ].map(({ val, label, sub }) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => update('role', val)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      formData.role === val
                        ? 'border-primary-500 bg-primary-50 shadow-sm'
                        : 'border-navy-100 hover:border-navy-200 hover:bg-navy-50'
                    }`}
                  >
                    <p className="text-sm font-bold text-navy-800">{label}</p>
                    <p className="text-[10px] text-navy-400 mt-0.5">{sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <InputField icon={User} label="Full Name" value={formData.name} onChange={e => update('name', e.target.value)} placeholder="Alex Johnson" />
            <InputField icon={Mail} label="Email Address" type="email" value={formData.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com" />
            <div className="grid grid-cols-2 gap-3">
              <InputField icon={Lock} label="Password" type="password" value={formData.password} onChange={e => update('password', e.target.value)} placeholder="••••••••" />
              <InputField icon={Lock} label="Confirm" type="password" value={formData.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} placeholder="••••••••" />
            </div>
            <InputField icon={Globe} label="Country" value={formData.country} onChange={e => update('country', e.target.value)} placeholder="United States" />

            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-navy-600 font-medium">
              <input
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={e => update('agreeTerms', e.target.checked)}
                className="rounded accent-primary-600 w-4 h-4 mt-0.5 shrink-0"
              />
              I agree to Roamly's Terms of Service and Privacy Policy.
            </label>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-md shadow-primary-500/20 flex items-center justify-center gap-2 mt-1"
            >
              Create Free Account
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </form>

          <p className="text-center text-sm text-navy-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-primary-600 hover:text-primary-700">
              Log in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
