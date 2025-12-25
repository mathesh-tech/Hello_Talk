
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Camera, UserCircle, ChevronRight, Upload, ChevronLeft } from 'lucide-react';
import AvatarModal from './AvatarModal';
import GlowContainer from './GlowContainer';
import { UserProfile } from '../App';

interface OnboardingPageProps {
  onComplete: (profile: UserProfile) => void;
  onBack: () => void;
}

const OnboardingPage: React.FC<OnboardingPageProps> = ({ onComplete, onBack }) => {
  const [formData, setFormData] = useState<UserProfile>({
    name: '',
    age: '',
    nickname: '',
    gender: 'Male',
    avatar: ''
  });
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onComplete({
        ...formData,
        avatar: formData.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${formData.name || 'Default'}&backgroundColor=b6e3f4`
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <GlowContainer maxWidth="max-w-2xl">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500/50 to-blue-500/50 shadow-[0_0_10px_#22d3ee]"></div>
      
      <button 
        onClick={onBack} 
        className="absolute top-6 left-8 flex items-center text-slate-500 hover:text-white transition-colors group"
      >
        <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-[10px] font-futuristic uppercase tracking-[0.2em] ml-2">Back</span>
      </button>

      <div className="mb-10 text-center mt-6">
        <h2 className="text-3xl font-futuristic font-black text-white tracking-tighter uppercase mb-2">Create Your Profile</h2>
        <p className="text-slate-400 text-sm">ESTABLISH YOUR DIGITAL IDENTITY FOR ENGLISH MASTERY</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Avatar Section */}
        <div className="flex flex-col items-center justify-start space-y-6">
          <div className="relative">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="w-40 h-40 rounded-full border-4 border-cyan-500/20 bg-slate-800 flex items-center justify-center overflow-hidden shadow-[0_0_25px_rgba(34,211,238,0.15)] relative cursor-pointer group"
              onClick={() => setShowAvatarModal(true)}
            >
              {formData.avatar ? (
                <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <User className="w-16 h-16 text-slate-600 group-hover:text-cyan-400 transition-colors" />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <div className="absolute -bottom-2 -right-2 flex space-x-2">
              <button 
                type="button"
                onClick={() => setShowAvatarModal(true)}
                className="bg-cyan-500 text-white p-2.5 rounded-full shadow-lg hover:bg-cyan-400 transition-colors"
              >
                <UserCircle className="w-5 h-5" />
              </button>
              <label className="bg-slate-700 text-white p-2.5 rounded-full shadow-lg hover:bg-slate-600 transition-colors cursor-pointer">
                <Upload className="w-5 h-5" />
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            </div>
          </div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Visual Representation</p>
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-futuristic text-slate-500 tracking-[0.2em] uppercase ml-1">Name</label>
            <input 
              type="text" required placeholder="Display Name"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-futuristic text-slate-500 tracking-[0.2em] uppercase ml-1">Age</label>
              <input 
                type="number" required placeholder="Years"
                value={formData.age}
                onChange={e => setFormData({...formData, age: e.target.value})}
                className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-futuristic text-slate-500 tracking-[0.2em] uppercase ml-1">Nickname (Optional)</label>
              <input 
                type="text" placeholder="Callsign"
                value={formData.nickname}
                onChange={e => setFormData({...formData, nickname: e.target.value})}
                className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="text-[10px] font-futuristic text-slate-500 tracking-[0.2em] uppercase ml-1">Gender</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Male', 'Female', 'Other'] as const).map(g => (
                <button
                  key={g} type="button"
                  onClick={() => setFormData({...formData, gender: g})}
                  className={`py-2.5 rounded-lg text-xs font-bold border transition-all ${
                    formData.gender === g 
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]' 
                      : 'bg-white/5 border-white/5 text-slate-500 hover:border-white/10'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit" disabled={isSubmitting}
            className="w-full mt-6 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-xl shadow-cyan-950/40 group overflow-hidden relative"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <span className="relative z-10">Create Profile</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </>
            )}
          </button>
        </div>
      </form>

      <AnimatePresence>
        {showAvatarModal && (
          <AvatarModal 
            gender={formData.gender}
            onClose={() => setShowAvatarModal(false)}
            onSelect={(url) => {
              setFormData({ ...formData, avatar: url });
              setShowAvatarModal(false);
            }}
          />
        )}
      </AnimatePresence>
    </GlowContainer>
  );
};

export default OnboardingPage;
