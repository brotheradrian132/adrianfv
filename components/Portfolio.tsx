
import React from 'react';
import { PROJECTS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Our Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-heading-light">Recent Projects in Bayswater</h3>
          </div>
          <a 
            href="#" 
            className="group inline-flex items-center px-8 py-4 border border-gray-300 rounded-md text-heading-light font-bold hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all active:scale-95"
          >
            View All Projects
            <span className="material-icons ml-2 group-hover:translate-x-1 transition-transform">chevron_right</span>
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 h-auto lg:h-[700px]">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className={`${project.span || 'lg:col-span-4'} relative group overflow-hidden rounded-2xl cursor-pointer shadow-lg`}
            >
              <img 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-1000" 
                src={project.imageUrl}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className={`inline-block px-3 py-1 ${project.category === 'Outdoor Living' ? 'bg-primary' : 'bg-white/20 backdrop-blur'} text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-sm mb-4`}>
                  {project.category}
                </span>
                <h4 className="text-2xl md:text-3xl font-display font-bold text-white mb-3 leading-tight">{project.title}</h4>
                {project.description && (
                  <p className="text-gray-300 text-sm max-w-md hidden md:block opacity-0 group-hover:opacity-100 transition-opacity delay-100 line-clamp-2">
                    {project.description}
                  </p>
                )}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                   <span className="text-white text-xs font-bold border-b border-primary pb-1">VIEW CASE STUDY</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
