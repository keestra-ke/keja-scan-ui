import React from 'react';
import { Listing } from '@/context/AppContext';

interface ListingCardProps {
  item: Listing;
  onClick: () => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ item, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white/5 border border-white/5 backdrop-blur-md p-4 rounded-2xl transition-all duration-200 cursor-pointer hover:border-[#22c55e] hover:-translate-y-0.5"
    >
      <strong className="block text-white mb-1">{item.title}</strong>
      <span className="text-[#22c55e] font-semibold text-sm">Ksh {item.rent.toLocaleString()}</span>
    </div>
  );
};

export default ListingCard;