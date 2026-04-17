import React from 'react';
import { Listing } from '@/context/AppContext';
import { AnimatePresence, motion } from 'framer-motion';

interface BottomSheetProps {
  item: Listing | null;
  onClose: () => void;
}

const BottomSheet: React.FC<BottomSheetProps> = ({ item, onClose }) => {
  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[1500]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-[70px] left-0 w-full bg-[#020617] p-6 rounded-t-[20px] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-[2000]"
          >
            <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-4" />
            <h3 className="text-white text-xl font-semibold mb-1">{item.title}</h3>
            <div className="text-[#22c55e] font-semibold mb-2 text-lg">Ksh {item.rent.toLocaleString()}</div>
            <p className="text-[#9ca3af] text-sm leading-relaxed">{item.description}</p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BottomSheet;