import React from 'react';
import { useAppContext } from '@/context/AppContext';

const ListingSheet: React.FC = () => {
  const { selectedListing, setSelectedListing } = useAppContext();

  return (
    <div 
      className={`sheet-static ${selectedListing ? 'active' : ''}`}
      onClick={(e) => {
        if (e.currentTarget === e.target) setSelectedListing(null);
      }}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="m-0 text-xl font-bold">{selectedListing?.title}</h3>
        <button 
          onClick={() => setSelectedListing(null)}
          className="text-muted hover:text-white"
        >
          Close
        </button>
      </div>
      <div className="text-primary font-semibold text-lg mb-2">Ksh {selectedListing?.rent.toLocaleString()}</div>
      <p className="text-muted m-0">{selectedListing?.description}</p>
    </div>
  );
};

export default ListingSheet;