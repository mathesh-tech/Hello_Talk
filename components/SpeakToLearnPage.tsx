
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, Menu, X, Sparkles, Gem, ArrowRight, ShieldAlert,
  ChevronRight, RefreshCw, Volume2, Clock
} from 'lucide-react';
import { AppState, UserProfile } from '../App';
import Sidebar from './Sidebar';

interface SpeakToLearnPageProps {
  user: UserProfile;
  onNavigate: (page: AppState) => void;
  usageCount: number;
  isPremium: boolean;
  onSessionStart: () => void;
}

const SpeakToLearnPage: React.FC<SpeakToLearnPageProps> = ({ 
  user, onNavigate, usageCount, isPremium, onSessionStart 
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes = 120 seconds
  const [sessionActive, setSessionActive] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  
  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");

  const timerRef = useRef<number | null>(null);

  const startSession = () => {
    // Limits: Free gets 3, Gold (simulated premium) gets 15.
    // For this prototype, we'll check against 15 if "isPremium" is true or if it's the Gold tier.
    if (!isPremium && usageCount >= 3) {
      setShowLimitModal(true);
      return;
    }
    onSessionStart();
    setSessionActive(true);
    setTimeLeft(120);
    setAiText("Preparing conversation...");
    setIsAiSpeaking(true);
    
    setTimeout(() => {
      setIsAiSpeaking(false);
      setAiText("Hello! I'm your English speaking coach. What would you like to talk about today?");
    }, 2000);
  };

  useEffect(() => {
    if (sessionActive && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setSessionActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [sessionActive, timeLeft]);

  const toggleMic = () => {
    if (!sessionActive) return;
    const nextState = !isSpeaking;
    setIsSpeaking(nextState);
    if (nextState) {
      setUserText("Listening...");
      setTimeout(() => {
        setUserText("I want to talk about common job interview questions.");
        setIsSpeaking(false);
        setIsAiSpeaking(true);
        setAiText("Thinking...");
        setTimeout(() => {
          setIsAiSpeaking(false);
          setAiText("Excellent! Let's practice. 'Can you describe a time you overcame a difficult challenge at work?' Try to answer that.");
        }, 1500);
      }, 3000);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex w-full h-full relative">
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden absolute top-6 left-6 z-50 p-2 bg-slate-900/80 border border-white/10 rounded-lg"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <AnimatePresence>
        {sidebarOpen && (
          <Sidebar 
            user={user} 
            activePage="speak-to-learn" 
            onNavigate={onNavigate} 
            showSettings={showSettings}
            setShowSettings={setShowSettings}
          />
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col h-full bg-transparent relative overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-white/10 flex items-center px-12 justify-between bg-slate-950/20 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <Mic className="text-cyan-400 w-5 h-5" />
            <h2 className="font-futuristic text-xs tracking-[0.3em] text-white uppercase font-bold">Voice Practice Hub</h2>
          </div>
          <div className="flex items-center space-x-6">
            {!isPremium && (
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Today's Sessions</span>
                <span className="text-cyan-400 font-futuristic text-xs">{usageCount < 15 ? 15 - usageCount : 0} Remaining</span>
              </div>
            )}
            {sessionActive && (
              <div className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400 text-xs font-bold flex items-center space-x-2">
                <Clock size={14} className="animate-pulse" />
                <span>Timer: {formatTime(timeLeft)}</span>
              </div>
            )}
          </div>
        </header>

        {/* Voice Interaction Area */}
        <div className="flex-1 flex items-center justify-center p-8">
          {!sessionActive && timeLeft < 120 && timeLeft > 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <h3 className="text-2xl font-futuristic text-white mb-6 italic uppercase tracking-widest">Session Finished</h3>
              <button 
                onClick={startSession}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-cyan-900/30 flex items-center space-x-3"
              >
                <RefreshCw size={20} />
                <span>Start New Session</span>
              </button>
            </motion.div>
          ) : !sessionActive ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-8 max-w-md">
              <div className="w-24 h-24 bg-cyan-500/10 rounded-full border border-cyan-500/20 flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(34,211,238,0.15)]">
                <Mic size={40} className="text-cyan-400" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-futuristic text-white italic uppercase tracking-widest font-black">Voice Conversation</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Practice English by talking with our AI coach in a real conversation. Each session lasts 2 minutes.</p>
              </div>
              <button 
                onClick={startSession}
                className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-5 rounded-2xl font-bold transition-all shadow-2xl shadow-cyan-900/40 flex items-center justify-center space-x-3 group"
              >
                <span>Start Conversation</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-5xl">
              {/* AI BOX */}
              <div className="flex flex-col items-center">
                <VoiceAvatar 
                  name="AI Coach" 
                  role="Assistant" 
                  avatar="https://api.dicebear.com/7.x/bottts/svg?seed=Coach&backgroundColor=b6e3f4" 
                  isSpeaking={isAiSpeaking}
                  color="cyan"
                />
                <div className="mt-8 w-full min-h-[120px] p-6 bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-3xl relative overflow-hidden group shadow-2xl">
                  <div className="flex items-center space-x-2 mb-3">
                    <Volume2 size={14} className="text-cyan-400" />
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">AI Spoken Text</span>
                  </div>
                  <p className="text-slate-200 text-sm italic font-medium leading-relaxed">
                    {aiText}
                    {isAiSpeaking && <span className="inline-block w-1.5 h-4 bg-cyan-400 ml-1 animate-pulse"></span>}
                  </p>
                </div>
              </div>

              {/* YOU BOX */}
              <div className="flex flex-col items-center">
                <VoiceAvatar 
                  name={user.name} 
                  role="You" 
                  avatar={user.avatar} 
                  isSpeaking={isSpeaking}
                  color="blue"
                  pulse={isSpeaking}
                />
                <div className="mt-8 w-full min-h-[120px] p-6 bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-3xl relative shadow-2xl">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></div>
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Your Voice Input</span>
                  </div>
                  <p className="text-slate-300 text-sm font-medium leading-relaxed">
                    {userText || "Speak after tapping the microphone."}
                    {isSpeaking && <span className="inline-block w-1.5 h-4 bg-blue-400 ml-1 animate-pulse"></span>}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Control */}
        {sessionActive && (
          <div className="p-8 pb-12 flex justify-center">
            <button 
              onClick={toggleMic}
              className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 ${
                isSpeaking 
                  ? 'bg-red-500 shadow-[0_0_40px_rgba(239,68,68,0.5)] scale-110' 
                  : 'bg-cyan-600 hover:bg-cyan-500 shadow-[0_0_30px_rgba(8,145,178,0.3)]'
              }`}
            >
              <Mic size={36} className="text-white" />
              {isSpeaking && (
                <motion.div 
                  initial={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute inset-0 rounded-full border-4 border-red-500"
                />
              )}
            </button>
          </div>
        )}
      </main>

      {/* Limit Modal */}
      <AnimatePresence>
        {showLimitModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/95 backdrop-blur-lg">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-slate-900 border border-white/10 p-10 rounded-[3rem] max-w-md w-full text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-transparent"></div>
              <div className="w-16 h-16 bg-red-500/10 rounded-full border border-red-500/20 flex items-center justify-center mx-auto mb-8">
                <ShieldAlert size={32} className="text-red-400" />
              </div>
              <h3 className="text-2xl font-futuristic text-white mb-4 italic uppercase tracking-widest font-black">Limit Reached</h3>
              <p className="text-slate-400 text-sm mb-10 leading-relaxed font-medium">
                Daily sessions limit reached. Upgrade to Gold or Platinum for more voice access.
              </p>
              <div className="space-y-4">
                <button 
                  onClick={() => onNavigate('premium')}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-5 rounded-2xl font-bold transition-all shadow-2xl shadow-cyan-900/40 flex items-center justify-center space-x-3 group"
                >
                  <Gem size={18} />
                  <span>Upgrade Plan</span>
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => setShowLimitModal(false)}
                  className="w-full py-4 text-slate-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest"
                >
                  Return to Dashboard
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const VoiceAvatar = ({ name, role, avatar, isSpeaking, color, pulse }: any) => (
  <div className="flex flex-col items-center">
    <div className="relative">
      <motion.div 
        animate={isSpeaking ? { scale: [1, 1.05, 1] } : {}}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className={`w-36 h-36 rounded-full border-4 ${color === 'cyan' ? 'border-cyan-500/30 shadow-[0_0_30px_rgba(34,211,238,0.1)]' : 'border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.1)]'} p-2 bg-slate-800 relative z-10`}
      >
        <img src={avatar} alt={name} className="w-full h-full rounded-full object-cover" />
      </motion.div>
      
      {/* Speaking rings */}
      <AnimatePresence>
        {isSpeaking && (
          <>
            <motion.div 
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2 }}
              className={`absolute inset-0 rounded-full border-2 ${color === 'cyan' ? 'border-cyan-400' : 'border-blue-400'}`}
            />
            <motion.div 
              initial={{ scale: 1, opacity: 0.3 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className={`absolute inset-0 rounded-full border ${color === 'cyan' ? 'border-cyan-400' : 'border-blue-400'}`}
            />
          </>
        )}
      </AnimatePresence>
    </div>
    
    <div className="mt-6 text-center">
      <h4 className="font-futuristic text-sm font-bold text-white tracking-widest uppercase italic font-black">{name}</h4>
      <p className={`text-[10px] font-bold tracking-[0.3em] uppercase ${color === 'cyan' ? 'text-cyan-500' : 'text-blue-500'}`}>
        {role}
      </p>
    </div>
  </div>
);

export default SpeakToLearnPage;
