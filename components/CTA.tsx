
import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden group">
      {/* Abstract Design Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] transition-transform duration-1000 group-hover:scale-110"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-black/10 rounded-full blur-[100px] transition-transform duration-1000 group-hover:-scale-110"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">Ready to Start Your Project?</h2>
        <p className="text-orange-100 text-lg md:text-2xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Whether it's a new build, excavation, or renovation, get in touch with Bayswater North's trusted experts for a free consultation and quote.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <button className="bg-white text-primary hover:bg-orange-50 px-10 py-5 rounded-md font-black text-lg shadow-2xl shadow-black/20 transition-all transform hover:-translate-y-1 active:scale-95 uppercase tracking-widest">
            Get a Free Quote
          </button>
          <button className="bg-transparent border-2 border-white/40 text-white hover:bg-white/10 hover:border-white px-10 py-5 rounded-md font-black text-lg transition-all flex items-center justify-center gap-3 active:scale-95 uppercase tracking-widest">
            <span className="material-icons">phone</span> 
            0400 123 456
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
