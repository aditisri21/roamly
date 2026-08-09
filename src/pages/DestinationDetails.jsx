import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { destinations, trips } from '../data/mockData';
import { useWishlist } from '../context/WishlistContext';
import { Star, MapPin, Calendar, Compass, Info, HelpCircle, Heart, ChevronDown, ChevronUp, ArrowRight, Bed, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DestinationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Find destination matching URL parameter
  const destination = destinations.find(d => d.id === id);

  if (!destination) {
    // Redirect to 404 or show not found
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 bg-navy-50">
        <h2 className="text-2xl font-bold text-navy-800 mb-2">Destination Not Found</h2>
        <p className="text-sm text-navy-500 mb-6">Sorry, we couldn't find the destination you are looking for.</p>
        <button onClick={() => navigate('/')} className="bg-primary-600 hover:bg-primary-500 text-white font-bold px-6 py-2.5 rounded-xl">
          Back to Home
        </button>
      </div>
    );
  }

  // Find related tours
  const relatedTrips = trips.filter(t => t.destinationId === destination.id);

  // FAQ collapse state
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-navy-50 pb-20">
      
      {/* 1. Header Banner */}
      <section className="relative h-[55vh] flex items-end justify-start bg-navy-950 px-6 pb-12">
        <div className="absolute inset-0 z-0">
          <img
            src={destination.image}
            alt={destination.title}
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-start text-white">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-xl text-xs font-semibold hover:bg-white/20 transition-all border border-white/10 mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Back</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-bold text-accent-300 uppercase tracking-widest mb-2.5">
            <MapPin className="w-4 h-4" />
            <span>{destination.country}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
            {destination.title}
          </h1>

          <div className="flex items-center gap-6 text-sm font-semibold">
            <span className="flex items-center gap-1 bg-white/15 px-3 py-1 rounded-full backdrop-blur-md border border-white/5">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{destination.rating} ({destination.reviewCount} reviews)</span>
            </span>
            <span>&bull;</span>
            <span>{destination.packageCount} Curated Tours</span>
          </div>
        </div>
      </section>

      {/* 2. Content Grid */}
      <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Details, Stays, Attractions, FAQs */}
        <div className="lg:col-span-8 flex flex-col gap-12">
          
          {/* Overview */}
          <section className="bg-white border border-navy-100 rounded-3xl p-8 shadow-sm text-left">
            <h2 className="text-2xl font-bold text-navy-800 mb-4 tracking-tight">Overview</h2>
            <p className="text-navy-600 text-sm leading-relaxed mb-6">
              {destination.description}
            </p>
            <div className="inline-flex items-start gap-3 bg-primary-50/50 border border-primary-100 rounded-2xl p-4 text-sm text-primary-800">
              <Calendar className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-bold text-navy-800 mb-0.5">Best Time to Visit</strong>
                <span className="text-navy-600">{destination.bestTime}</span>
              </div>
            </div>
          </section>

          {/* Attractions & Activities Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Attractions */}
            <div className="bg-white border border-navy-100 rounded-3xl p-8 shadow-sm text-left">
              <div className="flex items-center gap-2.5 mb-5">
                <Compass className="w-5 h-5 text-primary-600" />
                <h3 className="text-lg font-bold text-navy-800">Key Attractions</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {destination.attractions.map((att, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-navy-600 font-medium">
                    <span className="w-2 h-2 rounded-full bg-accent-500 shrink-0" />
                    <span>{att}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Things to Do */}
            <div className="bg-white border border-navy-100 rounded-3xl p-8 shadow-sm text-left">
              <div className="flex items-center gap-2.5 mb-5">
                <Compass className="w-5 h-5 text-primary-600" />
                <h3 className="text-lg font-bold text-navy-800">Popular Activities</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {destination.activities.map((act, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-navy-600 font-medium">
                    <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Stays & Accommodations */}
          <section className="text-left">
            <h2 className="text-2xl font-bold text-navy-800 mb-6 tracking-tight flex items-center gap-2">
              <Bed className="w-6 h-6 text-primary-600" />
              <span>Recommended Stays</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {destination.stays.map((stay, index) => (
                <div key={index} className="bg-white border border-navy-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                  <div className="h-44 overflow-hidden relative">
                    <img src={stay.image} alt={stay.name} className="w-full h-full object-cover" />
                    <span className="absolute bottom-3 left-3 bg-navy-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded border border-white/10">
                      ${stay.price} / Night
                    </span>
                  </div>
                  <div className="p-4 flex-grow flex flex-col justify-between">
                    <h4 className="font-bold text-sm text-navy-800 mb-2.5 line-clamp-1">{stay.name}</h4>
                    <div className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{stay.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Signature Local Experiences */}
          <section className="text-left">
            <h2 className="text-2xl font-bold text-navy-800 mb-6 tracking-tight">Local Experiences</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {destination.experiences.map((exp, index) => (
                <div key={index} className="bg-white border border-navy-100 rounded-2xl overflow-hidden shadow-sm flex items-center p-4 gap-4">
                  <img src={exp.image} alt={exp.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                  <div className="text-left flex-grow">
                    <h4 className="font-bold text-sm text-navy-800 mb-1">{exp.name}</h4>
                    <span className="block text-xs text-navy-400 mb-1.5">Guided Experience</span>
                    <span className="text-sm font-extrabold text-primary-600">${exp.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Travel Tips */}
          <section className="bg-white border border-navy-100 rounded-3xl p-8 shadow-sm text-left">
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-primary-600" />
              <h2 className="text-xl font-bold text-navy-800 tracking-tight">Expert Travel Tips</h2>
            </div>
            <ul className="flex flex-col gap-3">
              {destination.tips.map((tip, index) => (
                <li key={index} className="text-sm text-navy-600 leading-relaxed border-l-2 border-primary-500 pl-4 py-0.5">
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          {/* Map Location Mockup */}
          <section className="text-left">
            <h2 className="text-2xl font-bold text-navy-800 mb-4 tracking-tight">Location Map</h2>
            <div className="h-72 rounded-3xl overflow-hidden border border-navy-100 relative bg-sky-50 shadow-sm flex items-center justify-center">
              
              {/* Fake Interactive Map graphics */}
              <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#0ea5e9_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />
              <svg className="w-full h-full max-h-72 opacity-10" viewBox="0 0 800 300">
                <path d="M 10 80 Q 200 120 400 80 T 780 180" fill="none" stroke="#000" strokeWidth="3" />
                <path d="M 50 200 Q 300 240 500 200 T 750 10" fill="none" stroke="#000" strokeWidth="2" />
              </svg>

              {/* Centered Pointer Pin */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-lg border-2 border-white animate-bounce">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="bg-white border border-navy-100 rounded-xl py-1.5 px-3 shadow-md text-xs font-bold text-navy-800">
                  {destination.title} Center
                </div>
              </div>
            </div>
          </section>

          {/* FAQs Accordion */}
          <section className="bg-white border border-navy-100 rounded-3xl p-8 shadow-sm text-left">
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="w-5 h-5 text-primary-600" />
              <h2 className="text-xl font-bold text-navy-800 tracking-tight">Frequently Asked Questions</h2>
            </div>
            
            <div className="flex flex-col gap-4">
              {destination.faqs.map((faq, index) => (
                <div key={index} className="border-b border-navy-50 pb-4 last:border-b-0">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between font-bold text-sm sm:text-base text-navy-800 text-left hover:text-primary-600 transition-colors py-2"
                  >
                    <span>{faq.q}</span>
                    {openFaqIndex === index ? <ChevronUp className="w-4 h-4 text-navy-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-navy-400 shrink-0" />}
                  </button>
                  <AnimatePresence>
                    {openFaqIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs sm:text-sm text-navy-500 leading-relaxed pt-2.5">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Right Column: Sticky Tours Booking List */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 flex flex-col gap-6 text-left">
            
            <div className="bg-gradient-to-tr from-navy-900 to-navy-950 text-white rounded-3xl p-6 shadow-md border border-navy-800 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#ffffff0c,transparent)] pointer-events-none" />
              <h3 className="font-bold text-lg mb-2">Available Tours</h3>
              <p className="text-xs text-navy-300 mb-4 leading-relaxed">
                Explore these local curated tour packages in {destination.title} starting from budget to luxury formats.
              </p>
              <div className="font-bold text-sm bg-white/10 px-3 py-2 rounded-xl text-primary-300 inline-block border border-white/10">
                {relatedTrips.length} Tours Found
              </div>
            </div>

            {/* Tours list */}
            {relatedTrips.length === 0 ? (
              <div className="bg-white border border-navy-100 rounded-3xl p-8 text-center shadow-sm">
                <span className="text-sm text-navy-400 font-semibold block mb-2">No direct tours listed.</span>
                <Link to="/explore" className="text-xs font-bold text-primary-600 hover:text-primary-700 flex items-center justify-center gap-1">
                  <span>Explore nearby tours</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {relatedTrips.map((trip) => (
                  <div
                    key={trip.id}
                    className="bg-white border border-navy-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                  >
                    <img src={trip.image} alt={trip.title} className="h-36 object-cover" />
                    <div className="p-4 flex flex-col justify-between">
                      <div className="mb-3">
                        <span className="text-[10px] font-bold text-primary-600 uppercase block mb-1">{trip.duration}</span>
                        <h4 className="font-bold text-sm text-navy-800 line-clamp-2 leading-snug">{trip.title}</h4>
                      </div>
                      
                      <div className="flex items-center justify-between pt-3 border-t border-navy-50">
                        <div>
                          <span className="text-[9px] text-navy-400 block uppercase font-medium">Starting</span>
                          <span className="text-sm font-extrabold text-navy-900">${trip.price}</span>
                        </div>
                        <button
                          onClick={() => navigate(`/trips/${trip.id}`)}
                          className="bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-md shadow-primary-500/10"
                        >
                          View Tour
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};

export default DestinationDetails;
