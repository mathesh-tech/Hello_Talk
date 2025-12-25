
import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface AvatarModalProps {
  gender: 'Male' | 'Female' | 'Other';
  onClose: () => void;
  onSelect: (url: string) => void;
}

const AvatarModal: React.FC<AvatarModalProps> = ({ gender, onClose, onSelect }) => {
  // Use DiceBear API for modern, illustrated avatars
  // 'adventurer' style fits the Snapchat-esque requirement well
  const getAvatarSet = () => {
    const seedMap = {
      'Male': ['Jack', 'Liam', 'Oliver', 'Noah', 'Leo'],
      'Female': ['Zoe', 'Lily', 'Chloe', 'Mia', 'Ava'],
      'Other': ['Cali', 'Sasha', 'Alex', 'Taylor', 'Jordan']
    };
    const seeds = seedMap[gender];
    const style = gender === 'Other' ? 'notionists' : 'adventurer';
    
    return seeds.map(s => `https://api.dicebear.com/7.x/${style}/svg?seed=${s}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`);
  };

  const avatars = getAvatarSet();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="w-full max-w-xl bg-slate-900 border border-white/10 rounded-[2rem] p-8 shadow-2xl relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-500 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-8">
          <h3 className="text-2xl font-futuristic font-black tracking-tight text-white mb-2">SELECT PERSONA</h3>
          <p className="text-slate-400 text-sm tracking-wide">CHOOSE AN AVATAR FOR YOUR {gender.toUpperCase()} PROFILE</p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
          {avatars.map((url, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(url)}
              className="aspect-square bg-slate-800 border-2 border-white/5 rounded-2xl overflow-hidden hover:border-cyan-500 transition-all p-1"
            >
              <img src={url} alt={`Avatar ${i}`} className="w-full h-full object-contain" />
            </motion.button>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] mb-4">Or choose from local storage</p>
          <label className="w-full max-w-xs text-center border-2 border-dashed border-white/10 rounded-xl py-3 text-xs text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all cursor-pointer">
            Select file from system
            <input type="file" className="hidden" />
          </label>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AvatarModal;
