
import React from 'react';
import { motion } from 'framer-motion';

interface GlowContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: string;
}

const GlowContainer: React.FC<GlowContainerProps> = ({ children, className = "", maxWidth = "max-w-md" }) => {
  return (
    <div className={`relative group ${maxWidth} w-full ${className}`}>
      {/* --- OUTSIDE ANIMATIONS --- */}
      <div className="absolute -inset-24 pointer-events-none overflow-visible">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full blur-[1px] shadow-[0_0_12px_#22d3ee]"
            animate={{
              x: [Math.cos(i * 60) * 220, Math.cos((i * 60) + 360) * 220],
              y: [Math.sin(i * 60) * 140, Math.sin((i * 60) + 360) * 140],
              scale: [0.6, 1.2, 0.6],
              opacity: [0.1, 0.5, 0.1]
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
        {/* Energy lines around the box */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] border border-cyan-500/10 rounded-[3rem] pointer-events-none"
          animate={{ rotate: 360, scale: [1, 1.03, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Pulse Glow Background */}
      <motion.div 
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute -inset-1 bg-gradient-to-br from-cyan-600/20 via-blue-600/10 to-transparent rounded-3xl blur-2xl opacity-75"
      ></motion.div>
      
      <div className="relative bg-slate-900/80 backdrop-blur-3xl border border-white/10 p-8 rounded-[2.5rem] shadow-2xl overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default GlowContainer;
