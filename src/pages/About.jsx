import React from 'react';
import { Compass, ShieldCheck, Heart, Users, Map, Award, Users2 } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-navy-50">
      
      {/* 1. Hero */}
      <section className="relative h-[40vh] flex items-center justify-center bg-navy-950 px-6 text-white text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
            alt="About Us Banner"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/20" />
        </div>

        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">Our Story</h1>
          <p className="text-navy-200/90 text-sm sm:text-base font-light max-w-xl mx-auto">
            We believe that travel is not just about visiting places, but about feeling more and expanding our horizons.
          </p>
        </div>
      </section>

      {/* 2. Brand Narrative */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-3">Our Core Philosophy</p>
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight mb-8">Go farther. Feel more.</h2>
          <p className="text-navy-600 text-sm sm:text-base leading-relaxed mb-6">
            Roamly was founded in 2021 by a team of passionate backpackers, luxury specialists, and tech engineers who realized that travelers were tired of rigid tour packages. We wanted to build a medium that combines local, off-the-beaten-path authenticity with 5-star transaction security and ease.
          </p>
          <p className="text-navy-600 text-sm sm:text-base leading-relaxed">
            Today, Roamly hosts thousands of hand-vetted departures across 40+ countries. Every partner operator undergoes safety reviews, and every stay is visited by our quality assurance leads.
          </p>
        </div>
      </section>

      {/* 3. Numbers / Stats */}
      <section className="py-16 px-6 bg-navy-50">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "45K+", label: "Happy Travelers" },
            { value: "80+", label: "Destinations" },
            { value: "140+", label: "Local Tour Partners" },
            { value: "4.9/5", label: "Average Review" }
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-navy-100 p-6 rounded-3xl shadow-sm">
              <span className="block text-3xl font-extrabold text-primary-600 mb-1">{stat.value}</span>
              <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Values */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">Our Foundation</p>
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight mb-16">Roamly Brand Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { title: "Local Authenticity", desc: "We prioritize local employment, eco-friendly homestays, and genuine traditional experiences over tourist traps.", icon: <Map className="w-5 h-5 text-primary-600" /> },
              { title: "Uncompromising Safety", desc: "All local dispatchers are connected 24/7. We guarantee prompt support, medical logistics, and secure transport.", icon: <ShieldCheck className="w-5 h-5 text-primary-600" /> },
              { title: "Community Enrichment", desc: "10% of all booking revenues are donated directly back to local conservation and village schools in Bali, Nepal, and Peru.", icon: <Heart className="w-5 h-5 text-primary-600" /> }
            ].map((val, i) => (
              <div key={i} className="bg-navy-50/50 border border-navy-100 p-8 rounded-3xl shadow-sm flex flex-col gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                  {val.icon}
                </div>
                <h3 className="font-bold text-lg text-navy-900">{val.title}</h3>
                <p className="text-sm text-navy-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Team Grid */}
      <section className="py-20 px-6 bg-navy-50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">The Founders</p>
          <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight mb-16">Meet the Team</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Julian Martinez", role: "CEO & Co-Founder", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" },
              { name: "Sophia Reynolds", role: "Head of Destinational Vetting", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
              { name: "Marcus Chen", role: "Lead Systems Engineer", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" },
              { name: "Elena Petrova", role: "Editor of Travel Stories", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80" }
            ].map((member, i) => (
              <div key={i} className="bg-white border border-navy-100 rounded-3xl overflow-hidden shadow-sm p-6 text-center">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border border-navy-100 shadow-sm"
                />
                <h4 className="font-bold text-base text-navy-800">{member.name}</h4>
                <span className="text-xs text-navy-455 font-medium">{member.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
