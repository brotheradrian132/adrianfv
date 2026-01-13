
import React from 'react';

const TrustBar: React.FC = () => {
  const credentials = [
    { icon: 'verified_user', label: 'Licensed & Insured' },
    { icon: 'engineering', label: 'Master Builders' },
    { icon: 'handshake', label: 'Local Experts' },
    { icon: 'stars', label: '5-Star Rated' },
  ];

  return (
    <div className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {credentials.map((item) => (
            <div key={item.label} className="flex flex-col md:flex-row items-center justify-center gap-3 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default">
              <span className="material-icons text-4xl text-gray-500">{item.icon}</span>
              <span className="font-display font-bold text-lg text-gray-700 text-center md:text-left">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
