import React from 'react';

const Services: React.FC = () => {
  const services = [
    { title: '🚛 Movers' },
    { title: '🔧 Fundis' },
    { title: '📱 Phone Repair' },
    { title: '📡 WiFi Providers' }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold mb-4">Services</h3>
      {services.map((s, idx) => (
        <div 
          key={idx} 
          className="bg-white/5 border border-white/5 backdrop-blur-md p-4 rounded-2xl hover:border-[#22c55e] transition-all cursor-pointer"
        >
          {s.title}
        </div>
      ))}
    </div>
  );
};

export default Services;