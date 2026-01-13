
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Portfolio />
        <section className="py-24 bg-gray-50" id="about">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
                <img 
                  src="https://picsum.photos/seed/build1/800/1000" 
                  alt="Construction work" 
                  className="rounded-2xl shadow-2xl relative z-10 w-full object-cover aspect-[4/5]"
                />
                <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-xl z-20 hidden lg:block">
                  <div className="flex items-center gap-4">
                    <span className="text-5xl font-display font-bold text-primary">20+</span>
                    <div className="text-xs font-bold text-gray-700 uppercase tracking-widest leading-tight">
                      Years of<br/>Experience
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">About Lifebuild</h2>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-heading-light mb-8">Building Legacies Since 2003</h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  At Lifebuild, we don't just build structures; we build relationships. Our commitment to excellence has made us the go-to partner for residential and commercial construction in Bayswater and beyond.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  From the initial site clearing and excavation to the final custom finish, our team of experts ensures every detail is handled with precision. We pride ourselves on transparency, safety, and delivering results that exceed expectations.
                </p>
                <ul className="space-y-4 mb-10">
                  {['Dedicated Project Management', 'In-house Specialized Excavation Team', 'Premium Material Sourcing', 'Transparent Fixed-Price Quotes'].map((point) => (
                    <li key={point} className="flex items-center gap-3 text-gray-700 font-medium">
                      <span className="material-icons text-primary">check_circle</span>
                      {point}
                    </li>
                  ))}
                </ul>
                <button className="bg-gray-900 text-white px-8 py-4 rounded-md font-bold uppercase text-xs tracking-widest hover:bg-primary transition-colors shadow-lg shadow-black/10">
                  Learn More About Us
                </button>
              </div>
            </div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
