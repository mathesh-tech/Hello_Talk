
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Edit2, Shield, Camera, Save } from 'lucide-react';
import GlowContainer from './GlowContainer';
import { UserProfile } from '../App';

interface ProfilePageProps {
  user: UserProfile;
  onBack: () => void;
  onUpdate: (user: UserProfile) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onBack, onUpdate }) => {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>(user);

  const handleSave = () => {
    onUpdate(formData);
    setEditing(false);
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <GlowContainer maxWidth="max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <button onClick={onBack} className="flex items-center text-slate-500 hover:text-white transition-colors group">
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-futuristic uppercase tracking-[0.2em] ml-2 font-bold">Back to Chamber</span>
          </button>
          {!editing ? (
            <button onClick={() => setEditing(true)} className="flex items-center text-cyan-400 text-[10px] font-futuristic uppercase tracking-[0.2em] hover:text-cyan-300 font-bold">
              <Edit2 size={14} className="mr-2" /> Edit Profile
            </button>
          ) : (
            <button onClick={handleSave} className="flex items-center text-green-400 text-[10px] font-futuristic uppercase tracking-[0.2em] hover:text-green-300 font-bold">
              <Save size={14} className="mr-2" /> Save Profile
            </button>
          )}
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
          {/* Avatar Area */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative group">
              <div className="w-44 h-44 rounded-full border-4 border-cyan-500/20 p-2 shadow-[0_0_30px_rgba(34,211,238,0.15)] relative overflow-hidden">
                <img src={formData.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover bg-slate-800" />
                {editing && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="text-white w-8 h-8" />
                  </div>
                )}
              </div>
              <div className="absolute top-2 right-2 bg-slate-900 border border-white/10 p-2 rounded-full text-cyan-400 shadow-lg">
                <Shield size={16} />
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-futuristic font-black tracking-tighter text-white uppercase italic">{formData.name}</h2>
              <p className="text-[10px] text-slate-500 tracking-[0.3em] font-bold">STUDENT MEMBER</p>
            </div>
          </div>

          {/* Details Area */}
          <div className="flex-1 w-full space-y-6">
            <ProfileField label="Full Name" value={formData.name} editing={editing} onChange={(v) => setFormData({...formData, name: v})} />
            <div className="grid grid-cols-2 gap-4">
              <ProfileField label="Age" value={formData.age} editing={editing} type="number" onChange={(v) => setFormData({...formData, age: v})} />
              <ProfileField label="Nickname" value={formData.nickname || 'None'} editing={editing} onChange={(v) => setFormData({...formData, nickname: v})} />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-futuristic text-slate-500 tracking-[0.2em] uppercase ml-1">Gender</label>
              <div className="p-3.5 bg-slate-950/50 border border-white/10 rounded-xl text-sm text-cyan-400 font-bold uppercase tracking-widest">
                {formData.gender}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 text-center">
          <p className="text-[10px] text-slate-600 uppercase tracking-widest leading-relaxed font-medium">
            Profile data is securely stored in your local session.
          </p>
        </div>
      </GlowContainer>
    </div>
  );
};

const ProfileField = ({ label, value, editing, onChange, type = "text" }: any) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-futuristic text-slate-500 tracking-[0.2em] uppercase ml-1 font-bold">{label}</label>
    {editing ? (
      <input 
        type={type}
        value={value === 'None' ? '' : value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-slate-950/50 border border-cyan-500/30 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/20"
      />
    ) : (
      <div className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3.5 text-sm text-slate-200">
        {value}
      </div>
    )}
  </div>
);

export default ProfilePage;
