import React, { useState } from 'react';
import ListingCard from '@/components/listing/ListingCard';
import BottomSheet from '@/components/listing/BottomSheet';
import { useAppContext, Listing } from '@/context/AppContext';

const Home: React.FC = () => {
  const { listings } = useAppContext();
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  return (
    <div className="space-y-4">
      <div className="mb-4">
        <input
          placeholder="Search Baba Dogo, Githurai..."
          className="w-full p-3 px-4 rounded-xl border-none bg-[#0f172a] text-white focus:ring-1 focus:ring-[#22c55e] outline-none placeholder:text-[#9ca3af]"
        />
      </div>

      <div className="space-y-3">
        {listings.map((item) => (
          <ListingCard 
            key={item.id} 
            item={item} 
            onClick={() => setSelectedListing(item)} 
          />
        ))}
      </div>

      <BottomSheet 
        item={selectedListing} 
        onClose={() => setSelectedListing(null)} 
      />
    </div>
  );
};

export default Home;