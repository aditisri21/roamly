import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { Lock, ShieldCheck } from 'lucide-react';

const ResetPassword = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      showToast("Passwords do not match", "error");
      return;
    }

    showToast("Password updated successfully!", "success");
    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-navy-50 py-12 px-6">
      <div className="max-w-md w-full bg-white border border-navy-100 rounded-3xl shadow-xl p-8 text-left">
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-navy-900">Set New Password</h2>
          <p className="text-xs text-navy-400 mt-2">
            Please enter your new password below. Ensure it is at least 6 characters long.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-2">New Password</label>
            <div className="relative flex items-center bg-navy-50 border border-navy-100 rounded-xl px-3.5 py-2.5 text-navy-700">
              <Lock className="w-4 h-4 text-navy-400 mr-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;"
                className="bg-transparent border-0 ring-0 outline-none text-sm w-full font-semibold text-navy-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-2">Confirm New Password</label>
            <div className="relative flex items-center bg-navy-50 border border-navy-100 rounded-xl px-3.5 py-2.5 text-navy-700">
              <Lock className="w-4 h-4 text-navy-400 mr-2.5" />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;"
                className="bg-transparent border-0 ring-0 outline-none text-sm w-full font-semibold text-navy-800"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-3.5 rounded-2xl transition-all shadow-md shadow-primary-500/10 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4.5 h-4.5" />
            <span>Reset Password</span>
          </button>
        </form>

      </div>
    </div>
  );
};

export default ResetPassword;
