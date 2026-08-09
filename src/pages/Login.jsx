import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Mail, Lock, LogIn, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

const QUICK_LOGINS = [
  { label: 'Traveler', email: 'traveler@roamly.com', color: 'bg-primary-100 text-primary-700' },
  { label: 'Partner', email: 'partner@roamly.com', color: 'bg-accent-100 text-accent-700' },
  { label: 'Admin', email: 'admin@roamly.com', color: 'bg-purple-100 text-purple-700' },
];

const InputField = ({ icon: Icon, label, type = 'text', value, onChange, placeholder, extra }) => {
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
        {extra}
      </div>
    </div>
  );
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
  }, [isAuthenticated]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) { showToast('Please enter email and password', 'error'); return; }
    const result = login(email, password);
    if (result.success) {
      showToast(`Welcome back, ${result.user.name}! 👋`, 'success');
      const from = location.state?.from || (
        result.user.role === 'partner' ? '/partner/dashboard' :
        result.user.role === 'admin' ? '/admin/dashboard' : '/dashboard'
      );
      navigate(from, { replace: true });
    } else {
      showToast(result.message, 'error');
    }
  };

  const handleQuickLogin = (quickEmail) => {
    setEmail(quickEmail);
    setPassword('password');
    showToast('Credentials pre-filled — click Log In', 'info');
  };

  return (
    <div className="min-h-screen flex">
      {/* ── Left Panel — Image ── */}
      <div className="hidden lg:flex lg:w-[52%] relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=80"
          alt="Travel"
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1400&q=80'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-navy-900/60 to-navy-950/90" />
        <div className="absolute inset-0 flex flex-col justify-end p-14 text-white">
          <Link to="/" className="flex items-center gap-2.5 mb-auto">
            <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 backdrop-blur-sm flex items-center justify-center text-white font-extrabold text-sm">
              R
            </div>
            <span className="font-extrabold text-xl tracking-tight">Roamly</span>
          </Link>
          <div>
            <p className="text-xs font-bold text-primary-300 uppercase tracking-widest mb-4">50,000+ travelers worldwide</p>
            <h2 className="text-3xl font-extrabold leading-tight mb-4">
              Your next<br />adventure starts here.
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Premium trips, trusted partners, and 24/7 support — all in one place.
            </p>
            <div className="flex gap-4 mt-8">
              {[
                { label: '120+', sub: 'Destinations' },
                { label: '4.9★', sub: 'Avg. Rating' },
                { label: '99%', sub: 'Satisfaction' },
              ].map(({ label, sub }) => (
                <div key={sub}>
                  <p className="text-lg font-extrabold">{label}</p>
                  <p className="text-[10px] text-white/50 font-semibold uppercase tracking-wider">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Right Panel — Form ── */}
      <div className="flex-grow flex items-center justify-center bg-white px-6 py-12">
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

          <h2 className="text-2xl font-extrabold text-navy-900 mb-1">Welcome back</h2>
          <p className="text-sm text-navy-400 mb-8">Enter your credentials to access your account.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <InputField icon={Mail} label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
            <InputField icon={Lock} label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 font-medium text-navy-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)}
                  className="rounded accent-primary-600 w-4 h-4"
                />
                Remember me
              </label>
              <Link to="/forgot-password" className="font-bold text-primary-600 hover:text-primary-700">
                Forgot password?
              </Link>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-md shadow-primary-500/20 flex items-center justify-center gap-2 mt-2"
            >
              <LogIn className="w-4 h-4" />
              Log In
            </motion.button>
          </form>

          <p className="text-center text-sm text-navy-500 mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-primary-600 hover:text-primary-700">
              Sign up free <ArrowRight className="w-3.5 h-3.5 inline" />
            </Link>
          </p>

          {/* Quick login */}
          <div className="mt-8 pt-6 border-t border-navy-100">
            <p className="text-[10px] font-bold text-navy-400 uppercase tracking-widest mb-3 text-center">
              Demo Accounts
            </p>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_LOGINS.map(({ label, email: qEmail, color }) => (
                <button
                  key={label}
                  onClick={() => handleQuickLogin(qEmail)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all hover:scale-[1.03] ${color} border border-transparent`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-navy-300 text-center mt-2">Password: <code className="font-mono">password</code></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
