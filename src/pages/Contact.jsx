import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { Mail, Phone, MapPin, Send, HelpCircle } from 'lucide-react';

const Contact = () => {
  const { showToast } = useToast();
  
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast("Please fill in required fields", "error");
      return;
    }

    showToast("Feedback sent! Our customer dispatch will reach out shortly.", "success");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="bg-navy-50 min-h-screen py-12 px-6 text-left">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">Support desk</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mb-3">Contact Us</h1>
          <p className="text-sm text-navy-500 leading-relaxed">
            Need booking assistance or looking to customize a group tour package? Our support agents are active 24/7.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Information Block */}
          <div className="lg:col-span-4 flex flex-col gap-6 text-left">
            
            <div className="bg-white border border-navy-100 p-6 rounded-3xl shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-sm font-bold text-navy-850 mb-0.5">Email Support</strong>
                <a href="mailto:support@roamly.com" className="text-xs text-navy-500 hover:text-primary-600">support@roamly.com</a>
              </div>
            </div>

            <div className="bg-white border border-navy-100 p-6 rounded-3xl shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-sm font-bold text-navy-850 mb-0.5">Hotline Dispatch</strong>
                <a href="tel:+1234567890" className="text-xs text-navy-500 hover:text-primary-600">+1 (800) 555-ROAM</a>
              </div>
            </div>

            <div className="bg-white border border-navy-100 p-6 rounded-3xl shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <strong className="block text-sm font-bold text-navy-850 mb-0.5">Main Office Location</strong>
                <span className="text-xs text-navy-500 leading-normal block">
                  Bahnhofstrasse 12, 8001 Zürich, Switzerland
                </span>
              </div>
            </div>

            <div className="bg-gradient-to-tr from-navy-900 to-navy-950 text-white rounded-3xl p-6 shadow-md border border-navy-800 flex items-start gap-3">
              <HelpCircle className="w-6 h-6 text-primary-400 shrink-0 mt-0.5" />
              <div className="text-left">
                <h4 className="font-bold text-sm mb-1">General FAQ</h4>
                <p className="text-xs text-navy-300 leading-relaxed">
                  Have questions about refund guidelines or custom itineraries? Head over to our about details to learn more.
                </p>
              </div>
            </div>

          </div>

          {/* Form Block */}
          <div className="lg:col-span-8 bg-white border border-navy-100 p-6 sm:p-8 rounded-3xl shadow-sm text-left">
            <h3 className="font-bold text-lg text-navy-900 mb-6">Send Us a Message</h3>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full bg-navy-50/50 border border-navy-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-500 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-navy-50/50 border border-navy-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-500 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="What is your request about?"
                  className="w-full bg-navy-50/50 border border-navy-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-500 font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-navy-400 uppercase tracking-wider mb-2">Message Content</label>
                <textarea
                  rows="5"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Enter message details here..."
                  className="w-full bg-navy-50/50 border border-navy-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary-500 font-medium"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-primary-600 hover:bg-primary-500 text-white font-bold text-sm px-6 py-3 rounded-2xl transition-all shadow-md shadow-primary-500/10 flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;
