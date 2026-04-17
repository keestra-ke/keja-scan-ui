import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const tabs = [
    { name: 'Home', path: '/' },
    { name: 'Map', path: '/map' },
    { name: 'Services', path: '/services' },
    { name: 'Alerts', path: '/alerts' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around p-3 bg-[#020617]/80 backdrop-blur-xl z-[1000] border-t border-white/5">
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          className={({ isActive }) =>
            `bg-none border-none text-sm font-medium transition-colors ${
              isActive ? 'text-[#22c55e]' : 'text-[#9ca3af]'
            }`
          }
        >
          {tab.name}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;