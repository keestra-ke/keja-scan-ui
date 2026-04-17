import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext, Listing } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, Share2, Heart, CheckCircle2, Shield, 
  MapPin, Ruler, LayoutGrid, Phone, 
  CreditCard, Play, Star, AlertTriangle, Home, 
  ShieldCheck, ArrowRight, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const ListingDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { listings, user, expressInterest } = useAppContext();
  const listing = listings.find(l => l.id === id);
  
  const [activePhoto, setActivePhoto] = useState(0);
  const [isInterested, setIsInterested] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!listing) return (
    <div className="py-20 text-center space-y-4">
      <h2 className="text-2xl font-black text-slate-900">House not found</h2>
      <Button variant="outline" className="rounded-xl px-8" onClick={() => navigate('/browse')}>Go back to browse</Button>
    </div>
  );

  const handleInterest = () => {
    if (!user) {
      toast.error('Tafadhali login kwanza!', {
        description: 'You need to be logged in to express interest.',
      });
      navigate('/login');
      return;
    }
    expressInterest(listing.id);
    toast.success('Interest Expressed!', {
      description: 'The caretaker has been notified. You can now view their contact.',
    });
    setIsInterested(true);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 animate-in fade-in duration-700 pb-32">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="icon" className="rounded-2xl bg-white shadow-sm border border-slate-100 h-12 w-12 hover:bg-slate-50" onClick={() => navigate(-1)}>
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <div className="flex gap-3">
          <Button variant="ghost" size="icon" className="rounded-2xl bg-white shadow-sm border border-slate-100 h-12 w-12 hover:bg-slate-50">
            <Share2 className="w-5 h-5 text-slate-600" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-2xl bg-white shadow-sm border border-slate-100 h-12 w-12 hover:bg-slate-50 group">
            <Heart className="w-5 h-5 text-slate-600 group-hover:fill-red-500 group-hover:text-red-500 transition-colors" />
          </Button>
        </div>
      </div>

      {/* Hero Section: Photo Gallery */}
      <section className="relative rounded-[2.5rem] overflow-hidden aspect-[16/10] bg-slate-100 shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.img 
            key={activePhoto}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            src={listing.photos[activePhoto]} 
            alt={listing.title} 
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

        {/* Indicators */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3">
          {listing.photos.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setActivePhoto(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${activePhoto === idx ? 'w-10 bg-emerald-500' : 'w-2 bg-white/40 hover:bg-white/60'}`}
            />
          ))}
        </div>

        {/* Floating Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-3">
          {listing.verified_on_site && (
            <Badge className="bg-emerald-600 hover:bg-emerald-600 text-white border-none py-2 px-4 rounded-2xl flex items-center gap-2 shadow-2xl backdrop-blur-md">
              <CheckCircle2 className="w-4 h-4" />
              <span className="font-black uppercase tracking-wider text-xs">GPS Verified</span>
            </Badge>
          )}
          <Badge variant="secondary" className="bg-black/40 text-white backdrop-blur-md border-white/10 py-2 px-4 rounded-2xl flex items-center gap-2">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="font-black text-xs">4.2 Rating</span>
          </Badge>
        </div>

        <button className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-xl text-white px-5 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 border border-white/20 hover:bg-white/20 transition-all">
          <Play className="w-4 h-4 fill-current" />
          WATCH TOUR
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Info */}
        <div className="lg:col-span-2 space-y-10">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-4xl font-black text-slate-900">KSh {listing.rent.toLocaleString()}</span>
                <span className="text-slate-400 text-lg font-bold">/ month</span>
              </div>
              <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-xl font-black uppercase text-[10px] tracking-widest">
                Vacant Now
              </Badge>
            </div>
            <h1 className="text-3xl font-black text-slate-900 leading-tight">{listing.title}</h1>
            <div className="flex items-center gap-2 text-slate-500 font-bold">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-4 h-4 text-emerald-600" />
              </div>
              <span>{listing.location_name}, Nairobi</span>
            </div>
          </div>

          {/* Core Specs Grid */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Room Size', value: `${listing.length_meters}m × ${listing.width_meters}m`, icon: Ruler },
              { label: 'Shape', value: listing.shape, icon: LayoutGrid },
              { label: 'House Type', value: listing.num_rooms > 1 ? `${listing.num_rooms} Rooms` : 'Bedsitter', icon: Home },
              { label: 'Floor Type', value: listing.floor_type, icon: Shield },
              { label: 'Water', value: 'Steady/Borehole', icon: Star },
              { label: 'Electricity', value: 'Prepaid', icon: ShieldCheck },
            ].map((spec, i) => (
              <div key={i} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                  <spec.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{spec.label}</p>
                  <p className="text-sm font-black text-slate-800">{spec.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
              <div className="w-2 h-8 bg-emerald-600 rounded-full"></div>
              Keja Details
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              {listing.description}
            </p>
            <div className="pt-4 flex flex-wrap gap-2">
              {['Tiled', 'Kitchenette', 'Gated', 'Safe Area', 'Fresh Water', 'Spacious'].map(tag => (
                <Badge key={tag} className="bg-slate-100 text-slate-600 hover:bg-slate-200 border-none px-4 py-1.5 rounded-full font-bold">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Safety Section (Critical Feature) */}
          <div className="bg-emerald-950 rounded-[2.5rem] p-10 text-white space-y-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl"></div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-2xl font-black flex items-center gap-3">
                  <ShieldCheck className="w-8 h-8 text-emerald-400" />
                  Neighborhood Safety
                </h3>
                <p className="text-emerald-100/60 font-medium text-sm">Real-time data for {listing.location_name}</p>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-3xl min-w-[100px]">
                <div className="text-4xl font-black text-emerald-400">{listing.safety_rating}</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-white/50">Score / 10</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-sm font-bold text-white/70">Crime Trend</span>
                  <Badge className={`${listing.crime_trend === 'Improving' ? 'bg-emerald-500' : listing.crime_trend === 'Stable' ? 'bg-amber-500' : 'bg-red-500'} font-black px-3`}>
                    {listing.crime_trend}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-black uppercase text-white/50">Common Issues Reported</span>
                  <p className="text-sm font-medium leading-relaxed">{listing.common_crimes}</p>
                </div>
              </div>

              <div className="bg-white/5 rounded-3xl p-6 border border-white/10 space-y-4">
                <h4 className="text-xs font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                  <Star className="w-4 h-4 fill-emerald-400" /> Tenant Advice
                </h4>
                <ul className="space-y-3 text-sm font-medium">
                  <li className="flex gap-3">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5"></div>
                    <span>Visit during day and night for noise check.</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5"></div>
                    <span>Change the main door padlock on Day 1.</span>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5"></div>
                    <span>Talk to shopkeepers about security.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Insurance Banner */}
            <div className="bg-emerald-400 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6 text-emerald-950">
              <div className="w-14 h-14 bg-emerald-950 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="text-center md:text-left space-y-1 flex-1">
                <h4 className="font-black text-lg">Kaa Salama na Insurance</h4>
                <p className="text-xs font-bold opacity-80">Protect your things from theft and fire. Get Domestic Package from CIC/APA starting at KSh 500/mo.</p>
              </div>
              <Button size="sm" className="bg-emerald-950 text-emerald-400 hover:bg-emerald-900 font-black px-6 rounded-xl">
                Protect Me
              </Button>
            </div>
          </div>

          {/* Map Preview */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-slate-900">Exact Location</h3>
            <div className="h-72 bg-slate-100 rounded-[2rem] overflow-hidden relative border-4 border-white shadow-xl">
              <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6717144e-6c36-42e0-b821-51447179ccee/nairobi-map-ui-5e8f0722-1776422394689.webp" className="w-full h-full object-cover grayscale-[0.2]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute -inset-8 bg-emerald-500/20 rounded-full animate-pulse"></div>
                  <div className="w-12 h-12 bg-emerald-600 rounded-full border-4 border-white shadow-2xl flex items-center justify-center text-white">
                    <MapPin className="w-6 h-6" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <Button className="w-full h-14 bg-white/95 backdrop-blur-md text-emerald-950 font-black rounded-2xl shadow-xl flex gap-3 hover:bg-white">
                  <ExternalLink className="w-5 h-5" />
                  Open in Google Maps
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Floating Interest Card (Desktop) / Booking Form */}
        <div className="space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-2xl sticky top-28 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 font-black uppercase tracking-widest text-[10px]">
                <CheckCircle2 className="w-3 h-3" /> Listing is Available
              </div>
              <div className="flex justify-between items-baseline">
                <h4 className="text-3xl font-black text-slate-900">KSh {listing.rent.toLocaleString()}</h4>
                <span className="text-slate-400 font-bold">Total Deposit: {listing.rent.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              {!isInterested ? (
                <Button 
                  onClick={handleInterest}
                  className="w-full h-16 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xl rounded-2xl shadow-xl shadow-emerald-900/20 flex gap-3"
                >
                  Express Interest
                  <ArrowRight className="w-6 h-6" />
                </Button>
              ) : (
                <div className="space-y-4">
                  <div className="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-500/30 text-center space-y-3">
                    <p className="text-xs font-black uppercase text-emerald-600 tracking-wider">Interest Confirmed!</p>
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-xs font-bold text-slate-500">Call Caretaker</span>
                      <a href="tel:0700000000" className="text-2xl font-black text-emerald-700">07xx xxx xxx</a>
                    </div>
                    <Button size="sm" className="bg-emerald-600 w-full rounded-xl font-black mt-2">
                      <Phone className="w-4 h-4 mr-2" /> Call Now
                    </Button>
                  </div>
                  <Button className="w-full h-16 bg-slate-900 hover:bg-slate-800 text-white font-black text-lg rounded-2xl shadow-xl flex gap-3">
                    <CreditCard className="w-6 h-6" />
                    Pay Deposit via M-Pesa
                  </Button>
                  <p className="text-[10px] text-center text-slate-400 font-bold px-4">
                    Deposits are held by Keja Scan and only released after you confirm move-in. No scams.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full overflow-hidden border-2 border-emerald-100">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" />
                </div>
                <div>
                  <h5 className="font-black text-slate-900">Caretaker John</h5>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verified on-site</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase">Rating</p>
                  <p className="text-sm font-black text-emerald-600">4.9 / 5</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase">Response</p>
                  <p className="text-sm font-black text-emerald-600">~5 mins</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="space-y-8 pt-10">
        <div className="flex items-center justify-between">
          <h3 className="text-3xl font-black text-slate-900">Resident Reviews</h3>
          <Button variant="outline" className="rounded-2xl font-black border-slate-200">Write a Review</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map(i => (
            <div key={i} className="p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-black text-xs">
                    {i === 1 ? 'PK' : 'MJ'}
                  </div>
                  <div>
                    <h5 className="font-black text-slate-900">Tenant {i === 1 ? 'Peter' : 'Mary'}</h5>
                    <p className="text-[10px] font-bold text-slate-400">Stayed 8 months</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className={`w-3 h-3 ${s <= 4 ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />)}
                </div>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed italic">
                "{i === 1 ? 'Great house, caretaker is very responsive. The water is consistent but the neighbors are a bit noisy on weekends.' : 'I love the security here. Tiled floors make cleaning easy. Map was very accurate!'}"
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ListingDetail;