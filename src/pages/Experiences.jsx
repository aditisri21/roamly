import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { experiences } from '../data/mockData';
import { Compass, Star, MapPin, Tag } from 'lucide-react';

const Experiences = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("adventure");

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  const currentExp = experiences.find(e => e.id === activeCategory) || experiences[0];

  return (
    <div className="min-h-screen bg-navy-50 py-12 px-6 text-left">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 text-left">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mb-2">Signature Experiences</h1>
          <p className="text-sm text-navy-500">Curated, themed excursions that dive deep into specific categories of travel.</p>
        </div>

        {/* Tab selection */}
        <div className="flex border-b border-navy-200 overflow-x-auto gap-4 mb-10 pb-1 shrink-0">
          {experiences.map((exp) => (
            <button
              key={exp.id}
              onClick={() => setActiveCategory(exp.id)}
              className={`pb-4 px-2 text-sm font-bold transition-all border-b-2 whitespace-nowrap capitalize ${
                activeCategory === exp.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-navy-400 hover:text-navy-600'
              }`}
            >
              {exp.title}
            </button>
          ))}
        </div>

        {/* Experience Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Theme Banner Description */}
          <div className="lg:col-span-4 bg-white border border-navy-100 p-8 rounded-3xl shadow-sm flex flex-col gap-6">
            <img src={currentExp.image} alt={currentExp.title} className="h-56 rounded-2xl object-cover shadow" />
            
            <div>
              <span className="text-[10px] font-bold text-primary-600 uppercase tracking-widest block mb-1">Featured Theme</span>
              <h2 className="text-2xl font-extrabold text-navy-950 capitalize">{currentExp.title} Travel</h2>
              <p className="text-sm text-navy-500 leading-relaxed mt-3">
                {currentExp.description}
              </p>
            </div>

            <button
              onClick={() => navigate('/explore', { state: { destination: "", guests: "1 Guest" } })}
              className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs py-3 rounded-xl transition-all text-center"
            >
              Find packages in this theme
            </button>
          </div>

          {/* Sub Items grid */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <h3 className="font-bold text-lg text-navy-800">Popular Guided Excursions</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {currentExp.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-navy-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
                      <Compass className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-extrabold text-navy-400 bg-navy-50 px-2.5 py-0.5 rounded border border-navy-100 uppercase">
                      Featured
                    </span>
                  </div>

                  <h4 className="font-bold text-sm sm:text-base text-navy-850 mb-1 leading-snug">{item.name}</h4>
                  <span className="text-xs text-navy-405 flex items-center gap-1 mb-4">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {item.location}
                  </span>

                  <div className="border-t border-navy-50 pt-3 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[9px] text-navy-400 block uppercase font-medium">Avg Cost</span>
                      <span className="font-extrabold text-navy-800">${item.price}</span>
                    </div>
                    <button
                      onClick={() => navigate('/explore', { state: { destination: item.location } })}
                      className="text-xs font-bold text-primary-600 hover:text-primary-850 flex items-center gap-0.5"
                    >
                      <span>Explore Tours</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Experiences;
