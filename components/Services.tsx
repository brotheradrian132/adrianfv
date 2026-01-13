
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-background-light" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-heading-light mb-6">Comprehensive Construction Services</h3>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg leading-relaxed">
            We bring decades of experience to every project, ensuring structural integrity and premium finishes from the ground up.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="bg-white p-8 lg:p-10 rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 group flex flex-col h-full"
            >
              <div className={`w-16 h-16 ${service.bgClass} rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-300 ${service.colorClass}`}>
                <span className="material-icons text-4xl">{service.icon}</span>
              </div>
              <h4 className="text-2xl font-display font-bold text-heading-light mb-4 group-hover:text-primary transition-colors">{service.title}</h4>
              <p className="text-gray-600 mb-8 leading-relaxed flex-grow">{service.description}</p>
              <a 
                href="#" 
                className="inline-flex items-center text-primary font-bold uppercase text-xs tracking-widest hover:translate-x-1 transition-transform"
              >
                Learn more 
                <span className="material-icons text-sm ml-2">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
