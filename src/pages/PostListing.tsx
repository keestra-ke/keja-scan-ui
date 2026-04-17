import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext, Listing, Shape, FloorType } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Camera, MapPin, CheckCircle2, Navigation, 
  Ruler, LayoutGrid, Info, ChevronRight, ChevronLeft,
  ShieldCheck, Loader2, Image as ImageIcon, Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const PostListing: React.FC = () => {
  const navigate = useNavigate();
  const { addListing, user } = useAppContext();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Partial<Listing>>({
    title: '',
    description: '',
    location_name: '',
    rent: 0,
    length_meters: 0,
    width_meters: 0,
    shape: 'Rectangle',
    num_rooms: 1,
    floor_type: 'Tiles',
    materials: 'Stone/Concrete',
    photos: [],
    verified_on_site: false,
    safety_rating: 7,
    crime_trend: 'Stable',
    common_crimes: 'Street snatching reported occasionally at night.'
  });

  const [locationVerified, setLocationVerified] = useState(false);
  const [tempPhotos, setTempPhotos] = useState<string[]>([]);

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const simulateLocationCheck = () => {
    setLoading(true);
    // Use actual Geolocation API
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setTimeout(() => {
            setLocationVerified(true);
            setLoading(false);
            setFormData(prev => ({ 
              ...prev, 
              verified_on_site: true,
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              location_name: 'Kawangware' // Mock detection
            }));
            toast.success('Location Verified!', {
              description: 'You are physically at the property. High trust score earned!',
            });
          }, 1500);
        },
        (error) => {
          setLoading(false);
          toast.error('Location Error', {
            description: 'Tafadhali allow GPS access to verify you are on-site.',
          });
        }
      );
    } else {
      setLoading(false);
      toast.error('GPS Not Supported');
    }
  };

  const handlePhotoUpload = () => {
    if (tempPhotos.length >= 5) return;
    const mockPhoto = tempPhotos.length === 0 
      ? 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6717144e-6c36-42e0-b821-51447179ccee/bedsitter-interior-1-e860d245-1776422393607.webp'
      : 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6717144e-6c36-42e0-b821-51447179ccee/apartment-exterior-1-2d30e6bf-1776422394039.webp';
    setTempPhotos([...tempPhotos, mockPhoto]);
    toast.success('Photo added');
  };

  const handleSubmit = () => {
    if (tempPhotos.length < 3) {
      toast.error('Picha Chache!', { description: 'Please upload at least 3 photos taken on-site.' });
      return;
    }

    const newListing: Listing = {
      id: `l${Date.now()}`,
      title: formData.title || 'Untitled House',
      description: formData.description || '',
      location_name: formData.location_name || 'Nairobi',
      lat: formData.lat || 0,
      lng: formData.lng || 0,
      photos: tempPhotos,
      rent: formData.rent || 0,
      length_meters: formData.length_meters || 0,
      width_meters: formData.width_meters || 0,
      shape: formData.shape as Shape,
      num_rooms: formData.num_rooms || 1,
      floor_type: formData.floor_type as FloorType,
      materials: formData.materials || '',
      status: 'Verified',
      caretaker_id: user?.id || 'c1',
      safety_rating: formData.safety_rating || 7,
      crime_trend: 'Stable',
      common_crimes: formData.common_crimes || '',
      verified_on_site: true,
      created_date: new Date().toISOString()
    };

    addListing(newListing);
    toast.success('Listing Live!', { description: 'Your house is now visible to thousands of tenants.' });
    navigate('/browse');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-10 pb-20">
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-black text-slate-900">Post Vacant Keja</h2>
        <p className="text-slate-500 font-medium">Help tenants find verified houses by following our strict on-site process.</p>
      </div>

      {/* Modern Stepper */}
      <div className="flex items-center justify-center gap-4">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className="flex items-center">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg transition-all ${step === s ? 'bg-emerald-600 text-white shadow-xl scale-110' : step > s ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
              {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
            </div>
            {s < 4 && <div className={`w-8 md:w-16 h-1.5 rounded-full mx-2 ${step > s ? 'bg-emerald-500' : 'bg-slate-100'}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Verification (On-Site Only) */}
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className={`p-12 rounded-[2.5rem] border-4 border-dashed transition-all flex flex-col items-center text-center gap-8 ${locationVerified ? 'bg-emerald-50 border-emerald-500 shadow-inner' : 'bg-white border-slate-100'}`}>
              <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center shadow-2xl transition-all ${locationVerified ? 'bg-emerald-600 text-white scale-110 rotate-12' : 'bg-slate-50 text-slate-300'}`}>
                {locationVerified ? <CheckCircle2 className="w-12 h-12" /> : <MapPin className="w-12 h-12" />}
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-black">Are you at the house?</h3>
                <p className="text-slate-500 font-medium max-w-[300px] mx-auto leading-relaxed">
                  We use GPS to verify you are physically at the property. No remote postings allowed!
                </p>
              </div>
              
              {!locationVerified ? (
                <Button 
                  disabled={loading} 
                  onClick={simulateLocationCheck}
                  className="bg-emerald-600 hover:bg-emerald-700 h-16 px-12 rounded-[1.5rem] font-black text-lg flex gap-3 shadow-xl shadow-emerald-900/20"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Navigation className="w-6 h-6" />}
                  Verify My GPS Location
                </Button>
              ) : (
                <div className="space-y-6 w-full max-w-sm">
                  <div className="bg-emerald-600 text-white py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-black shadow-lg">
                    <CheckCircle2 className="w-6 h-6" />
                    On-Site in {formData.location_name}
                  </div>
                  <Button onClick={handleNext} className="w-full bg-slate-900 hover:bg-slate-800 h-16 rounded-2xl font-black text-lg">
                    Enter House Details
                  </Button>
                </div>
              )}
            </div>
            
            <div className="p-6 bg-amber-50 rounded-3xl flex gap-4 border border-amber-100 shadow-sm">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Info className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-sm text-amber-800 font-medium leading-relaxed">
                <strong>Trust is Key:</strong> Listings with GPS verification are shown to 5x more tenants. This process takes only 30 seconds.
              </p>
            </div>
          </motion.div>
        )}

        {/* Step 2: Site Photos */}
        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">Take House Photos</h3>
              <p className="text-slate-500 font-medium">Upload at least 3 photos taken now at the property.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {tempPhotos.map((photo, i) => (
                <div key={i} className="relative aspect-square rounded-3xl overflow-hidden group border-4 border-white shadow-lg">
                  <img src={photo} className="w-full h-full object-cover" />
                  <button 
                    onClick={() => setTempPhotos(prev => prev.filter((_, idx) => idx !== i))}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              {tempPhotos.length < 5 && (
                <button 
                  onClick={handlePhotoUpload}
                  className="aspect-square bg-slate-50 border-4 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center gap-3 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-600 transition-all group"
                >
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Camera className="w-6 h-6 text-slate-400 group-hover:text-emerald-600" />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-emerald-600">Add Photo</span>
                </button>
              )}
            </div>

            <div className="flex gap-4 pt-6">
              <Button variant="outline" onClick={handleBack} className="flex-1 h-16 rounded-2xl font-black border-slate-200">Back</Button>
              <Button 
                onClick={handleNext} 
                disabled={tempPhotos.length < 3}
                className="flex-1 h-16 bg-emerald-600 hover:bg-emerald-700 rounded-2xl font-black text-white shadow-lg shadow-emerald-900/10"
              >
                Next Step
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Detailed Form */}
        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">Keja Specifications</h3>
              <p className="text-slate-500 font-medium">Be as accurate as possible to avoid wasting tenants' time.</p>
            </div>

            <div className="space-y-6 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Listing Title</label>
                <Input 
                  placeholder="e.g. Spacious Bedsitter with Balcony" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="h-14 rounded-2xl bg-slate-50 border-none text-lg font-bold px-6 shadow-inner"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Rent (KSh / Month)</label>
                  <Input 
                    type="number"
                    placeholder="12000" 
                    value={formData.rent}
                    onChange={(e) => setFormData({...formData, rent: +e.target.value})}
                    className="h-14 rounded-2xl bg-slate-50 border-none text-xl font-black px-6 shadow-inner text-emerald-600"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">House Type</label>
                  <select 
                    className="w-full h-14 rounded-2xl border-none bg-slate-50 px-6 text-sm font-black focus:ring-2 focus:ring-emerald-500"
                    onChange={(e) => setFormData({...formData, num_rooms: +e.target.value})}
                    value={formData.num_rooms}
                  >
                    <option value="1">Single Room</option>
                    <option value="1">Bedsitter</option>
                    <option value="2">1 Bedroom</option>
                    <option value="3">2 Bedroom</option>
                    <option value="4">3+ Bedroom</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Length (m)</label>
                  <Input 
                    type="number"
                    placeholder="4.5" 
                    value={formData.length_meters}
                    onChange={(e) => setFormData({...formData, length_meters: +e.target.value})}
                    className="h-14 rounded-2xl bg-slate-50 border-none text-lg font-bold px-6 shadow-inner"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Width (m)</label>
                  <Input 
                    type="number"
                    placeholder="3.8" 
                    value={formData.width_meters}
                    onChange={(e) => setFormData({...formData, width_meters: +e.target.value})}
                    className="h-14 rounded-2xl bg-slate-50 border-none text-lg font-bold px-6 shadow-inner"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Description</label>
                <Textarea 
                  placeholder="Describe water availability, security, distance from the road, etc." 
                  className="min-h-[120px] rounded-2xl bg-slate-50 border-none px-6 py-4 text-sm font-medium shadow-inner"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={handleBack} className="flex-1 h-16 rounded-2xl font-black border-slate-200">Back</Button>
              <Button onClick={handleNext} className="flex-1 h-16 bg-emerald-600 hover:bg-emerald-700 rounded-2xl font-black text-white">Review Listing</Button>
            </div>
          </motion.div>
        )}

        {/* Step 4: Final Review & Post */}
        {step === 4 && (
          <motion.div 
            key="step4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-2xl">
              <div className="aspect-[16/9] relative">
                <img 
                  src={tempPhotos[0]} 
                  alt="Preview" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 right-6">
                  <Badge className="bg-emerald-600 text-white border-none py-2 px-4 rounded-xl shadow-lg font-black">GPS VERIFIED</Badge>
                </div>
              </div>
              <div className="p-10 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-3xl font-black text-slate-900">{formData.title}</h4>
                    <p className="text-slate-500 font-bold">{formData.location_name}, Nairobi</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-emerald-600">KSh {formData.rent?.toLocaleString()}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase">Per Month</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                  <div className="text-center space-y-1">
                    <Ruler className="w-5 h-5 mx-auto text-slate-400" />
                    <p className="text-[10px] font-black uppercase text-slate-400">Size</p>
                    <p className="text-sm font-black">{formData.length_meters}x{formData.width_meters}m</p>
                  </div>
                  <div className="text-center space-y-1">
                    <ImageIcon className="w-5 h-5 mx-auto text-slate-400" />
                    <p className="text-[10px] font-black uppercase text-slate-400">Photos</p>
                    <p className="text-sm font-black">{tempPhotos.length} Shots</p>
                  </div>
                  <div className="text-center space-y-1">
                    <LayoutGrid className="w-5 h-5 mx-auto text-slate-400" />
                    <p className="text-[10px] font-black uppercase text-slate-400">Type</p>
                    <p className="text-sm font-black">Bedsitter</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-emerald-950 rounded-[2rem] flex items-center gap-6 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl"></div>
              <ShieldCheck className="w-12 h-12 text-emerald-400 flex-shrink-0" />
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Keja Scan Promise</p>
                <p className="text-sm font-medium leading-relaxed">By posting on-site, your listing will be highlighted with a "Verified" badge to thousands of tenants.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={handleBack} className="flex-1 h-16 rounded-2xl font-black border-slate-200">Back</Button>
              <Button onClick={handleSubmit} className="flex-1 h-16 bg-emerald-600 hover:bg-emerald-700 rounded-2xl font-black text-white text-xl shadow-xl shadow-emerald-900/20">Confirm & Go Live</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PostListing;