import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPinOff, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 bg-navy-50">
      
      {/* Icon block */}
      <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 mb-8 border border-primary-100 shadow-inner shadow-primary-500/5">
        <MapPinOff className="w-8 h-8" />
      </div>

      <span className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-3">Error 404</span>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 mb-3 tracking-tight">
        Looks like you've wandered off the map.
      </h1>

      <p className="text-sm text-navy-400 max-w-md leading-relaxed mb-8">
        The destination you are trying to visit does not exist or has been relocated to another coordinate. Let's redirect you back.
      </p>

      <button
        onClick={() => navigate('/')}
        className="bg-primary-600 hover:bg-primary-500 text-white font-bold text-sm px-6 py-3.5 rounded-2xl shadow-md shadow-primary-500/10 flex items-center gap-2 hover:gap-2.5 transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

    </div>
  );
};

export default NotFound;
