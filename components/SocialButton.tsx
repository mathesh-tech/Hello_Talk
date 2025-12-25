
import React from 'react';

interface SocialButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  variant: 'google' | 'facebook';
  disabled?: boolean;
}

const SocialButton: React.FC<SocialButtonProps> = ({ icon, label, onClick, variant, disabled }) => {
  const baseStyles = "relative w-full flex items-center justify-center px-6 py-4 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 overflow-hidden group";
  
  const variantStyles = variant === 'google' 
    ? "bg-white text-slate-900 hover:bg-slate-50 shadow-[0_4px_15px_rgba(255,255,255,0.1)]"
    : "bg-[#1877F2] text-white hover:bg-[#166fe5] shadow-[0_4px_15px_rgba(24,119,242,0.2)]";

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyles} ${variantStyles} ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-[0.98]'}`}
    >
      {/* Ripple Effect Background */}
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
      
      <span className="mr-3">{icon}</span>
      <span>{label}</span>

      {/* Glossy Overlay */}
      <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-25deg] group-hover:left-full transition-all duration-700 pointer-events-none"></div>
    </button>
  );
};

export default SocialButton;
