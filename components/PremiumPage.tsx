
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Check, Sparkles, Gem, Zap, Clock } from 'lucide-react';

interface PremiumPageProps {
  onBack: () => void;
}

const PremiumPage: React.FC<PremiumPageProps> = ({ onBack }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-start p-6 lg:p-12 pt-20 lg:pt-24 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl flex flex-col items-center"
      >
        <button 
          onClick={onBack} 
          className="self-start flex items-center text-slate-500 hover:text-white transition-colors group mb-10 md:mb-16"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-futuristic uppercase tracking-[0.2em] ml-2 font-bold">Back to Chat</span>
        </button>

        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-4 shadow-[0_0_10px_rgba(34,211,238,0.1)]">
            Choose Your Plan
          </div>
          <h1 className="text-5xl md:text-6xl font-futuristic font-black tracking-tighter text-white uppercase italic">
            UPGRADE <span className="text-cyan-400 not-italic">PLAN</span>
          </h1>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
            Take your English to the next level with dedicated voice coaching and personalized feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full pb-12">
          {/* Gold Plan */}
          <PremiumCard 
            title="Gold Plan"
            price="₹199"
            color="amber"
            icon={<Zap className="text-amber-400" size={32} />}
            features={[
              "Unlimited text-based chats",
              "15 Daily Voice Sessions",
              "2 Minutes per session",
              "Standard grammar corrections",
              "Basic learning dashboard"
            ]}
          />

          {/* Platinum Plan */}
          <PremiumCard 
            title="Platinum Plan"
            price="₹499"
            color="cyan"
            icon={<Gem className="text-cyan-400" size={32} />}
            featured
            features={[
              "Unlimited text & voice access",
              "Unlimited session duration",
              "Advanced pronunciation feedback",
              "Human-like conversation modes",
              "Full learning analytics",
              "Dedicated AI Mentor"
            ]}
          />
        </div>
      </motion.div>
    </div>
  );
};

const PremiumCard = ({ title, price, color, icon, features, featured = false }: any) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`relative p-8 rounded-[2.5rem] border ${featured ? 'border-cyan-500/50 bg-cyan-950/20 shadow-[0_0_30px_rgba(34,211,238,0.1)]' : 'border-white/10 bg-slate-900/60'} backdrop-blur-3xl overflow-hidden group`}
    >
      {featured && (
        <div className="absolute top-0 right-0 px-6 py-2 bg-cyan-500 text-slate-950 text-[10px] font-black uppercase tracking-widest rounded-bl-2xl">
          Best Value
        </div>
      )}
      
      <div className="mb-8 flex items-center justify-between">
        <div className={`p-4 bg-${color === 'amber' ? 'amber' : 'cyan'}-500/10 rounded-2xl border border-${color === 'amber' ? 'amber' : 'cyan'}-500/20`}>
          {icon}
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mb-1">Lifetime Access</p>
          <p className="text-3xl font-futuristic font-black text-white">{price}</p>
        </div>
      </div>

      <h3 className="text-2xl font-futuristic font-black text-white uppercase italic mb-6 tracking-tighter">{title}</h3>

      <ul className="space-y-4 mb-10">
        {features.map((f: string, i: number) => (
          <li key={i} className="flex items-start text-sm text-slate-400">
            <Check className={`mr-3 w-5 h-5 ${color === 'amber' ? 'text-amber-400' : 'text-cyan-400'} shrink-0`} />
            <span className="leading-tight">{f}</span>
          </li>
        ))}
      </ul>

      <button className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all flex items-center justify-center group/btn relative overflow-hidden ${
        featured 
          ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.4)]' 
          : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
      }`}>
        <span className="relative z-10 flex items-center">
          Upgrade Now
          <Sparkles className="ml-2 w-4 h-4 animate-pulse" />
        </span>
        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 pointer-events-none skew-x-[-20deg]"></div>
      </button>

      {/* Decorative BG element */}
      <div className={`absolute -bottom-24 -right-24 w-64 h-64 ${color === 'amber' ? 'bg-amber-500/5' : 'bg-cyan-500/5'} blur-[100px] rounded-full group-hover:opacity-100 transition-opacity`}></div>
    </motion.div>
  );
};

export default PremiumPage;
