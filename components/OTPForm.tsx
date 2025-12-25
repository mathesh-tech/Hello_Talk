
import React, { useState } from 'react';
import { ChevronLeft, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface OTPFormProps {
  onBack: () => void;
  onSuccess: () => void;
  isLoading: boolean;
}

const OTPForm: React.FC<OTPFormProps> = ({ onBack, onSuccess, isLoading }) => {
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      setStep('code');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.every(digit => digit !== '')) {
      onSuccess();
    }
  };

  return (
    <div className="w-full">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-cyan-400 transition-colors mb-6 group text-xs font-bold tracking-widest uppercase"
      >
        <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
        Return to login
      </button>

      {step === 'phone' ? (
        <form onSubmit={handleSendOTP} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] text-cyan-400 font-futuristic tracking-[0.2em] uppercase">Mobile Number</label>
            <div className="relative">
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+91 00000 00000"
                className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all placeholder:text-slate-700"
                required
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <div className={`w-2 h-2 rounded-full ${phoneNumber.length >= 10 ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]' : 'bg-slate-800'}`}></div>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 tracking-tight">SECURE CONNECTION ESTABLISHED</p>
          </div>

          <button
            type="submit"
            disabled={phoneNumber.length < 10 || isLoading}
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-cyan-900/20 disabled:opacity-30 disabled:grayscale"
          >
            <span>Request OTP Code</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerify} className="space-y-8">
          <div className="space-y-4 text-center">
            <label className="text-[10px] text-cyan-400 font-futuristic tracking-[0.2em] uppercase">OTP Received</label>
            <p className="text-xs text-slate-400">Verifying code sent to: <span className="text-white font-bold">{phoneNumber}</span></p>
            
            <div className="flex justify-between gap-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-12 h-14 bg-slate-950/50 border border-white/10 rounded-lg text-center text-xl font-bold text-cyan-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <button
              type="submit"
              disabled={otp.some(d => d === '') || isLoading}
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-cyan-900/20 disabled:opacity-30"
            >
              <span>Verify Identity</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
            
            <button 
              type="button"
              className="w-full text-[10px] text-slate-500 hover:text-white uppercase tracking-widest transition-colors font-medium"
              onClick={() => {
                setOtp(['', '', '', '', '', '']);
                setStep('phone');
              }}
            >
              Resend code
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default OTPForm;
