
import React from 'react';
import { IMAGES } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Construction site background" 
          className="w-full h-full object-cover scale-105 animate-subtle-zoom" 
          src={IMAGES.heroBg}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/70 to-gray-900/30"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Serving Bayswater North, VIC
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-[1.1]">
            Building Strong <span className="text-primary">Foundations</span> for Your Future
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-10 font-light leading-relaxed max-w-xl">
            Trusted construction and excavation specialists delivering quality craftsmanship, on time and within budget. From custom homes to complex excavations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <button className="group flex items-center justify-center gap-3 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-md font-bold text-lg transition-all shadow-xl shadow-orange-900/40 active:scale-95">
              <span className="material-icons text-xl group-hover:rotate-12 transition-transform">call</span>
              Call Now
            </button>
            <button className="group flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur text-white border border-white/30 px-8 py-4 rounded-md font-bold text-lg transition-all active:scale-95">
              Get a Free Quote
              <span className="material-icons text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes subtle-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-subtle-zoom {
          animation: subtle-zoom 20s ease-in-out infinite alternate;
        }
      `}} />
    </section>
  );
};

export default Hero;
