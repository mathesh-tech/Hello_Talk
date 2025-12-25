
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SocialButton from './SocialButton';
import OTPForm from './OTPForm';
import GlowContainer from './GlowContainer';
import { Facebook, Chrome, Smartphone, ArrowRight, ShieldCheck } from 'lucide-react';

interface LoginCardProps {
  onLoginSuccess: () => void;
}

const LoginCard: React.FC<LoginCardProps> = ({ onLoginSuccess }) => {
  const [authMethod, setAuthMethod] = useState<'social' | 'otp'>('social');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleLogin = (platform: string) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onLoginSuccess();
    }, 1500);
  };

  return (
    <GlowContainer>
      <AnimatePresence>
        {isProcessing && (
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-0 left-0 right-0 h-1 bg-cyan-400 origin-left z-20 shadow-[0_0_10px_#22d3ee]"
          />
        )}
      </AnimatePresence>

      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 mb-4 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
          <ShieldCheck className="w-8 h-8 text-cyan-400" />
        </div>
        <h1 className="text-3xl font-futuristic font-black tracking-tighter text-white uppercase italic">
          HELLO<span className="text-cyan-400 not-italic">-</span>TALK
        </h1>
        <p className="text-slate-400 text-sm mt-2 font-medium tracking-wide">LEARN ENGLISH WITH ME</p>
      </div>

      <AnimatePresence mode="wait">
        {authMethod === 'social' ? (
          <motion.div
            key="social-auth"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            <SocialButton 
              icon={<Chrome className="w-5 h-5" />} 
              label="Continue with Google" 
              onClick={() => handleLogin('Google')}
              variant="google"
              disabled={isProcessing}
            />
            <SocialButton 
              icon={<Facebook className="w-5 h-5" />} 
              label="Continue with Facebook" 
              onClick={() => handleLogin('Facebook')}
              variant="facebook"
              disabled={isProcessing}
            />
            
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-transparent px-2 text-slate-500 tracking-[0.3em]">Secure Option</span>
              </div>
            </div>

            <button
              onClick={() => setAuthMethod('otp')}
              disabled={isProcessing}
              className="group relative w-full flex items-center justify-between bg-white/5 hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/30 p-4 rounded-xl text-white transition-all duration-300 disabled:opacity-50"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg mr-4 group-hover:text-cyan-400 transition-colors">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold tracking-wide">Mobile OTP</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Instant Verification</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="otp-auth"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <OTPForm 
              onBack={() => setAuthMethod('social')} 
              onSuccess={() => handleLogin('OTP')}
              isLoading={isProcessing}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </GlowContainer>
  );
};

export default LoginCard;
