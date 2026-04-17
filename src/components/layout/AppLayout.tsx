import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import BottomNav from './BottomNav';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col font-['Inter']">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        
        body {
          margin: 0;
          background: #020617;
          color: white;
          font-family: 'Inter', sans-serif;
        }

        .leaflet-container {
          background: #020617 !important;
          border-radius: 16px;
        }

        .custom-div-icon {
          background: transparent !important;
          border: none !important;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <Navbar />
      <main className="flex-1 pt-20 pb-24 px-4 overflow-y-auto">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

export default AppLayout;