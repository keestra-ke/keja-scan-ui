import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext, UserRole } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Phone, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAppContext();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [role, setRole] = useState<UserRole>('Tenant');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = () => {
    if (phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
      toast.success('OTP sent to ' + phone);
    }, 1500);
  };

  const handleVerifyOtp = () => {
    if (otp.length < 4) {
      toast.error('Please enter a valid OTP');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login(phone, role);
      toast.success('Login successful!');
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl p-8 shadow-xl border border-slate-100"
      >
        <div className="flex flex-col items-center text-center gap-4 mb-8">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl">
            KS
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900">Welcome to Keja Scan</h1>
            <p className="text-slate-500 text-sm">The verified rental marketplace for Kenya</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">I am looking to...</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setRole('Tenant')}
                      className={`h-12 rounded-xl text-sm font-bold border-2 transition-all ${role === 'Tenant' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-slate-100 text-slate-500'}`}
                    >
                      Find a House
                    </button>
                    <button 
                      onClick={() => setRole('Caretaker')}
                      className={`h-12 rounded-xl text-sm font-bold border-2 transition-all ${role === 'Caretaker' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-slate-100 text-slate-500'}`}
                    >
                      Post a House
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <Input 
                      placeholder="07xx xxx xxx" 
                      className="h-12 pl-10 rounded-xl bg-slate-50 border-none text-lg font-bold"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <Button 
                onClick={handleSendOtp}
                disabled={loading}
                className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl flex gap-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    Send SMS Code
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>
            </motion.div>
          ) : (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-4 text-center">
                <div className="flex justify-center">
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">OTP sent to {phone}</Badge>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Enter 4-Digit Code</label>
                  <Input 
                    placeholder="xxxx" 
                    className="h-14 text-center text-2xl font-black tracking-widest rounded-xl bg-slate-50 border-none"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={4}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  onClick={handleVerifyOtp}
                  disabled={loading}
                  className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Login'}
                </Button>
                <Button variant="ghost" className="w-full text-slate-500" onClick={() => setStep(1)}>
                  Change Phone Number
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
          <ShieldCheck className="w-8 h-8 text-emerald-600 flex-shrink-0" />
          <p className="text-[10px] text-emerald-800 font-medium leading-relaxed">
            We protect your data. Your phone number is only used for verification and secure communication between tenants and caretakers.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;