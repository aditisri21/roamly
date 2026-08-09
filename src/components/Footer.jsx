import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { Mail, Phone, MapPin, Send, ArrowUp } from 'lucide-react';

const Instagram = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Twitter = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const Facebook = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Footer = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    showToast(`Subscribed! Thank you for joining Roamly.`, "success");
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-navy-200 border-t border-navy-900 pt-16 pb-8 relative overflow-hidden">
      
      {/* Dynamic graphic glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-accent-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
                R
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Roamly</span>
            </Link>
            <p className="text-navy-400 text-sm leading-relaxed">
              Go farther. Feel more. Discover curated stays, signature experiences, and guided trips around the globe.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-navy-900 hover:bg-primary-600 hover:text-white flex items-center justify-center transition-all text-navy-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-navy-900 hover:bg-primary-600 hover:text-white flex items-center justify-center transition-all text-navy-400">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-navy-900 hover:bg-primary-600 hover:text-white flex items-center justify-center transition-all text-navy-400">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Explore</h4>
            <ul className="flex flex-col gap-3.5 text-sm text-navy-400">
              <li>
                <Link to="/explore" className="hover:text-primary-400 transition-colors">Popular Stays</Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-primary-400 transition-colors">Trending Tours</Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-primary-400 transition-colors">Signature Experiences</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary-400 transition-colors">Travel Stories & Blog</Link>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Company</h4>
            <ul className="flex flex-col gap-3.5 text-sm text-navy-400">
              <li>
                <Link to="/about" className="hover:text-primary-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-400 transition-colors">Contact Support</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-400 transition-colors">Our Team</Link>
              </li>
              <li>
                <a href="#" className="hover:text-primary-400 transition-colors">Partnerships</a>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">Newsletter</h4>
            <p className="text-navy-400 text-sm mb-4 leading-relaxed">
              Subscribe to unlock secret deals and receive curated itineraries directly in your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 bg-navy-900 border border-navy-800 rounded-xl p-1.5 focus-within:border-primary-500 transition-all">
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-0 ring-0 outline-none text-white text-sm px-3 flex-1 min-w-0"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-lg bg-primary-600 hover:bg-primary-500 text-white flex items-center justify-center transition-all shrink-0 shadow-md shadow-primary-500/10"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Divider */}
        <hr className="border-navy-900 mb-8" />

        {/* Lower Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-navy-500">
          <div className="flex items-center gap-6">
            <span>&copy; {new Date().getFullYear()} Roamly. All rights reserved.</span>
            <a href="#" className="hover:text-navy-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-navy-300 transition-colors">Terms of Service</a>
          </div>
          
          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-white transition-colors bg-navy-900/60 hover:bg-navy-900 border border-navy-800 px-3.5 py-1.5 rounded-full"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
