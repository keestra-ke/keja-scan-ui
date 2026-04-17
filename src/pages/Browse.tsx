import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useAppContext, Listing } from '@/context/AppContext';
import BottomSheet from '@/components/listing/BottomSheet';

const Browse: React.FC = () => {
  const { listings } = useAppContext();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current, {
        zoomControl: false
      }).setView([-1.286389, 36.817223], 13);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a>'
      }).addTo(mapInstance.current);

      listings.forEach((item) => {
        const icon = L.divIcon({
          className: 'custom-div-icon',
          html: `<div class="bg-[#22c55e] px-2.5 py-1 rounded-full text-xs font-semibold text-white whitespace-nowrap shadow-lg border border-white/10">Ksh ${item.rent.toLocaleString()}</div>`,
          iconSize: [80, 24],
          iconAnchor: [40, 12]
        });

        const marker = L.marker([item.lat, item.lng], { icon }).addTo(mapInstance.current!);
        marker.on('click', () => setSelectedListing(item));
      });
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [listings]);

  return (
    <div className="h-full">
      <div 
        ref={mapRef} 
        className="h-[75vh] w-full rounded-2xl overflow-hidden border border-white/5"
        style={{ zIndex: 0 }}
      />
      <BottomSheet 
        item={selectedListing} 
        onClose={() => setSelectedListing(null)} 
      />
    </div>
  );
};

export default Browse;