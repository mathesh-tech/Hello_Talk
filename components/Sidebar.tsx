
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, MessageSquare, Settings, Mic, User, LogOut, Gem, Sparkles 
} from 'lucide-react';
import { AppState, UserProfile } from '../App';

interface SidebarProps {
  user: UserProfile;
  activePage: AppState;
  onNavigate: (page: AppState) => void;
  showSettings: boolean;
  setShowSettings: (val: boolean) => void;
  onToggleHistory?: (val: boolean) => void;
  isHistoryOpen?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  user, activePage, onNavigate, showSettings, setShowSettings, onToggleHistory, isHistoryOpen 
}) => {
  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      className="z-40 w-72 h-full bg-slate-950/80 backdrop-blur-2xl border-r border-white/10 flex flex-col p-6 overflow-hidden"
    >
      {/* User Info Card */}
      <div className="flex flex-col items-center mb-8 pt-4">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="w-20 h-20 rounded-full border-2 border-cyan-500/30 p-1 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
        >
          <img src={user.avatar} alt="User Avatar" className="w-full h-full rounded-full object-cover bg-slate-800" />
        </motion.div>
        <h3 className="mt-4 font-futuristic text-sm font-bold tracking-widest text-white uppercase">{user.name}</h3>
        <div className="mt-1 px-3 py-0.5 bg-cyan-500/10 rounded-full border border-cyan-500/20 text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Student Tier</div>
      </div>

      {/* Nav Buttons */}
      <nav className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
        <SidebarButton 
          icon={<Plus size={18} />} 
          label="New Chat" 
          active={activePage === 'chat' && !isHistoryOpen} 
          onClick={() => {
            onNavigate('chat');
            onToggleHistory?.(false);
          }} 
        />
        <SidebarButton 
          icon={<MessageSquare size={18} />} 
          label="Previous Chats" 
          active={isHistoryOpen}
          onClick={() => onToggleHistory?.(true)} 
        />
        <SidebarButton 
          icon={<Mic size={18} />} 
          label="Speak to Learn" 
          active={activePage === 'speak-to-learn'} 
          onClick={() => {
            onNavigate('speak-to-learn');
            onToggleHistory?.(false);
          }} 
          glow
        />
      </nav>

      {/* Settings section fixed at bottom */}
      <div className="mt-auto pt-4 border-t border-white/5 relative">
        <SidebarButton 
          icon={<Settings size={18} />} 
          label="Settings" 
          onClick={() => setShowSettings(!showSettings)} 
          active={showSettings}
        />
        
        {/* Settings Overlay Panel */}
        <motion.div 
          initial={false}
          animate={{ height: showSettings ? 'auto' : 0, opacity: showSettings ? 1 : 0 }}
          className="overflow-hidden bg-slate-900/90 border border-white/10 rounded-2xl mt-2 shadow-2xl"
        >
          <div className="p-2 space-y-1">
            <SettingsOption icon={<User size={16} />} label="Profile" onClick={() => onNavigate('profile')} />
            <SettingsOption icon={<Gem size={16} />} label="Try Premium" onClick={() => onNavigate('premium')} highlight />
            <SettingsOption icon={<LogOut size={16} />} label="Logout" onClick={() => onNavigate('login')} />
          </div>
        </motion.div>
      </div>
    </motion.aside>
  );
};

const SidebarButton = ({ icon, label, active = false, onClick, glow = false }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 group ${
      active 
        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]' 
        : 'text-slate-400 hover:text-white hover:bg-white/5'
    } ${glow ? 'relative overflow-hidden' : ''}`}
  >
    {glow && (
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
    )}
    <span className={`mr-3 opacity-70 group-hover:opacity-100 transition-opacity ${active ? 'opacity-100 text-cyan-400' : ''}`}>
      {icon}
    </span>
    <span className="text-sm font-bold tracking-wide">{label}</span>
    {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></div>}
  </button>
);

const SettingsOption = ({ icon, label, onClick, highlight = false }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center px-3 py-2.5 rounded-lg text-xs font-bold tracking-wider transition-all ${
      highlight ? 'text-cyan-400 hover:bg-cyan-500/10' : 'text-slate-400 hover:text-white hover:bg-white/5'
    }`}
  >
    <span className="mr-3">{icon}</span>
    <span>{label}</span>
  </button>
);

export default Sidebar;
