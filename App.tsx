
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedBackground from './components/AnimatedBackground';
import LoginCard from './components/LoginCard';
import OnboardingPage from './components/OnboardingPage';
import ChatPage from './components/ChatPage';
import ProfilePage from './components/ProfilePage';
import PremiumPage from './components/PremiumPage';
import SpeakToLearnPage from './components/SpeakToLearnPage';

export type AppState = 'login' | 'onboarding' | 'chat' | 'profile' | 'premium' | 'speak-to-learn';

export interface UserProfile {
  name: string;
  age: string;
  nickname: string;
  gender: 'Male' | 'Female' | 'Other';
  avatar: string;
}

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<AppState>('login');
  const [usageCount, setUsageCount] = useState(0); // Tracks daily Speak sessions
  const [isPremium, setIsPremium] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Neural Traveler',
    age: '24',
    nickname: 'NT-01',
    gender: 'Other',
    avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Alex&backgroundColor=b6e3f4'
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleLoginSuccess = () => setCurrentPage('onboarding');
  
  const handleProfileCreated = (profile: UserProfile) => {
    setUserProfile(profile);
    setCurrentPage('chat');
  };

  const navigateTo = (page: AppState) => setCurrentPage(page);

  const incrementUsage = () => {
    if (!isPremium) {
      setUsageCount(prev => prev + 1);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-slate-950 text-white selection:bg-cyan-500/30 font-sans">
      <AnimatedBackground />

      {/* Overlay noise texture for cyber aesthetic */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="z-50 flex flex-col items-center justify-center"
          >
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full"></div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-t-cyan-400 rounded-full"
              ></motion.div>
            </div>
            <p className="mt-4 font-futuristic text-cyan-400 tracking-[0.2em] text-sm animate-pulse">
              INITIALIZING SYSTEMS...
            </p>
          </motion.div>
        ) : (
          <motion.main
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className={`z-10 w-full h-full ${currentPage === 'login' || currentPage === 'onboarding' ? 'flex items-center justify-center' : ''}`}
          >
            {currentPage === 'login' && (
              <div className="flex flex-col items-center max-w-4xl px-6">
                <LoginCard onLoginSuccess={handleLoginSuccess} />
                <footer className="mt-8 text-center">
                  <p className="text-slate-500 text-xs tracking-wider uppercase">
                    &copy; 2024 HELLO-TALK CYBERCORE
                  </p>
                </footer>
              </div>
            )}

            {currentPage === 'onboarding' && (
              <div className="flex flex-col items-center max-w-4xl px-6">
                <OnboardingPage 
                  onComplete={handleProfileCreated} 
                  onBack={() => navigateTo('login')}
                />
              </div>
            )}

            {currentPage === 'chat' && (
              <ChatPage user={userProfile} onNavigate={navigateTo} />
            )}

            {currentPage === 'profile' && (
              <ProfilePage user={userProfile} onBack={() => navigateTo('chat')} onUpdate={setUserProfile} />
            )}

            {currentPage === 'premium' && (
              <PremiumPage onBack={() => navigateTo('chat')} />
            )}

            {currentPage === 'speak-to-learn' && (
              <SpeakToLearnPage 
                user={userProfile} 
                onNavigate={navigateTo} 
                usageCount={usageCount}
                isPremium={isPremium}
                onSessionStart={incrementUsage}
              />
            )}
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
