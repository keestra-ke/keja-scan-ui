import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'Tenant' | 'Caretaker';
export type ListingStatus = 'Pending' | 'Verified' | 'Booked' | 'Occupied';
export type Shape = 'Square' | 'Rectangle';
export type FloorType = 'Concrete' | 'Wood' | 'Tiles' | 'Other';
export type CrimeTrend = 'Improving' | 'Stable' | 'Worsening';
export type ServiceType = 'Mover' | 'Water Vendor' | 'Locksmith' | 'Fundi' | 'Other';
export type AlertType = 'Security' | 'Water' | 'Power' | 'Other';

export interface User {
  id: string;
  phone: string;
  fullName: string;
  role: UserRole;
  profilePhoto: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  location_name: string;
  lat: number;
  lng: number;
  photos: string[];
  rent: number;
  length_meters: number;
  width_meters: number;
  shape: Shape;
  num_rooms: number;
  floor_type: FloorType;
  materials: string;
  status: ListingStatus;
  caretaker_id: string;
  safety_rating: number;
  crime_trend: CrimeTrend;
  common_crimes: string;
  verified_on_site: boolean;
  created_date: string;
}

export interface CommunityAlert {
  id: string;
  estate: string;
  title: string;
  description: string;
  type: AlertType;
  postedBy: string;
  date: string;
}

export interface BookingInterest {
  id: string;
  tenant_id: string;
  listing_id: string;
  status: string;
  date: string;
}

interface AppContextType {
  user: User | null;
  listings: Listing[];
  selectedListing: Listing | null;
  setUser: (user: User | null) => void;
  setSelectedListing: (listing: Listing | null) => void;
  login: (phone: string, role: UserRole) => void;
  logout: () => void;
  addListing: (listing: Listing) => void;
  expressInterest: (listingId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  const login = (phone: string, role: UserRole) => {};
  const logout = () => setUser(null);
  const addListing = (listing: Listing) => setListings(prev => [listing, ...prev]);
  const expressInterest = (listingId: string) => {};

  return (
    <AppContext.Provider 
      value={{ 
        user, 
        listings, 
        selectedListing,
        setUser, 
        setSelectedListing,
        login, 
        logout, 
        addListing, 
        expressInterest 
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};

const initialListings: Listing[] = [
  {
    id: 'l1',
    title: 'Bedsitter Baba Dogo',
    description: 'WiFi, water, secure',
    location_name: 'Baba Dogo',
    lat: -1.26,
    lng: 36.86,
    photos: [],
    rent: 5500,
    length_meters: 0,
    width_meters: 0,
    shape: 'Rectangle',
    num_rooms: 1,
    floor_type: 'Tiles',
    materials: '',
    status: 'Verified',
    caretaker_id: 'c1',
    safety_rating: 8,
    crime_trend: 'Improving',
    common_crimes: '',
    verified_on_site: true,
    created_date: ''
  },
  {
    id: 'l2',
    title: 'Single Githurai',
    description: 'Shared bathroom',
    location_name: 'Githurai',
    lat: -1.25,
    lng: 36.90,
    photos: [],
    rent: 4000,
    length_meters: 0,
    width_meters: 0,
    shape: 'Rectangle',
    num_rooms: 1,
    floor_type: 'Concrete',
    materials: '',
    status: 'Verified',
    caretaker_id: 'c1',
    safety_rating: 6,
    crime_trend: 'Stable',
    common_crimes: '',
    verified_on_site: true,
    created_date: ''
  },
  {
    id: 'l3',
    title: '1BR Kasarani',
    description: 'Spacious',
    location_name: 'Kasarani',
    lat: -1.23,
    lng: 36.89,
    photos: [],
    rent: 9000,
    length_meters: 0,
    width_meters: 0,
    shape: 'Rectangle',
    num_rooms: 2,
    floor_type: 'Tiles',
    materials: '',
    status: 'Verified',
    caretaker_id: 'c1',
    safety_rating: 7,
    crime_trend: 'Improving',
    common_crimes: '',
    verified_on_site: true,
    created_date: ''
  }
];