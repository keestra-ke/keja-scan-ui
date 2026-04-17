import React from 'react';

const Navbar: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full p-4 backdrop-blur-xl bg-[#020617]/60 z-[1000] border-b border-white/5">
      <h2 className="text-[#22c55e] font-semibold text-xl m-0">Vacant Kenya</h2>
    </header>
  );
};

export default Navbar;