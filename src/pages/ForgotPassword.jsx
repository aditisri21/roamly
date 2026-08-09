import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { Mail, ArrowLeft, Send } from 'lucide-react';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    showToast(`Password recovery link dispatched to ${email}`, "success");
    setTimeout(() => {
      navigate('/reset-password');
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-navy-50 py-12 px-6">
      <div className="max-w-md w-full bg-white border border-navy-100 rounded-3xl shadow-xl p-8 text-left">
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-navy-900">Forgot Password?</h2>
          <p className="text-xs text-navy-400 mt-2">
            No worries! Enter your email below and we will send you a link to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative flex items-center bg-navy-50 border border-navy-100 rounded-xl px-3.5 py-2.5 text-navy-700">
              <Mail className="w-4 h-4 text-navy-400 mr-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your-email@example.com"
                className="bg-transparent border-0 ring-0 outline-none text-sm w-full font-semibold text-navy-800"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-3.5 rounded-2xl transition-all shadow-md shadow-primary-500/10 flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Send Reset Link</span>
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-500 hover:text-navy-700 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Log In</span>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;
