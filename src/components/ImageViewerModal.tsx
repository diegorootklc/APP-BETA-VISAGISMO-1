import React from 'react';
import { ChevronRight, CheckCircle2, Sparkles, LucideIcon } from 'lucide-react';
import { GLASS_CARD } from '../constants';
import { StyleOption } from '../types';

interface PremiumButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  className?: string;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({ children, onClick, active, disabled, className = "" }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`
      relative overflow-hidden px-6 py-4 rounded-xl font-medium tracking-wider uppercase text-xs sm:text-sm
      flex items-center justify-center gap-3 backdrop-blur-md transition-all duration-300
      touch-manipulation select-none active:scale-95
      ${active 
        ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.3)]' 
        : 'bg-white/5 text-neutral-300 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/30'}
      disabled:opacity-50 disabled:cursor-not-allowed ${className}
    `}
  >
    {children}
  </button>
);

interface PremiumHomeCardProps {
  Icon: LucideIcon;
  title: string;
  subtitle: string;
  onClick: () => void;
  delay?: number;
}

export const PremiumHomeCard: React.FC<PremiumHomeCardProps> = ({ Icon, title, subtitle, onClick, delay = 0 }) => (
  <div 
    onClick={onClick}
    className="group relative w-full h-[140px] md:h-[160px] cursor-pointer touch-manipulation animate-enter transition-transform duration-500 hover:scale-[1.02] active:scale-[0.98]"
    style={{ animationDelay: `${delay}ms`, zIndex: 1 }}
  >
    <div className="absolute inset-0 rounded-[24px] overflow-hidden bg-neutral-900/80 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-black/50 transition-all duration-500 group-hover:bg-neutral-800/90 group-hover:border-yellow-500/40 group-hover:shadow-[0_0_30px_rgba(234,179,8,0.15)]">
        
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-yellow-500/10 rounded-full blur-[50px] group-hover:bg-yellow-500/20 transition-all duration-700 pointer-events-none"></div>

        <div className="relative z-10 flex items-center h-full px-6 md:px-8 gap-5 md:gap-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-neutral-300 group-hover:text-yellow-400 group-hover:scale-110 group-hover:border-yellow-500/40 transition-all duration-500 shadow-xl group-hover:shadow-yellow-500/10">
                <Icon size={32} strokeWidth={1.5} />
            </div>
            
            <div className="flex flex-col flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-light text-white tracking-wide group-hover:text-yellow-100 transition-colors truncate drop-shadow-md">{title}</h3>
                <p className="text-[10px] md:text-xs text-neutral-400 uppercase tracking-widest mt-1 group-hover:text-neutral-300 transition-colors truncate">{subtitle}</p>
            </div>

            <div className="flex-shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-neutral-500 group-hover:text-yellow-500 group-hover:border-yellow-500/50 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 opacity-70 group-hover:opacity-100">
                <ChevronRight size={20} />
            </div>
        </div>
        
        <div className="absolute inset-0 w-full h-full pointer-events-none">
            <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-25deg] group-hover:animate-[shine-pass_1.5s_ease-in-out]"></div>
        </div>
    </div>
  </div>
);

interface StyleCardProps {
  style: StyleOption;
  isSelected: boolean;
  onClick: () => void;
}

export const StyleCard: React.FC<StyleCardProps> = ({ style, isSelected, onClick }) => (
  <div 
    onClick={onClick}
    className={`
      relative overflow-hidden rounded-xl cursor-pointer transition-all duration-200
      group border flex flex-col p-4 select-none touch-manipulation active:scale-[0.98]
      ${isSelected 
        ? 'border-yellow-500 bg-yellow-500/10 shadow-[0_0_15px_rgba(234,179,8,0.2)]' 
        : 'border-white/10 hover:border-white/30 hover:shadow-lg bg-neutral-900/40'}
    `}
  >
    <div className="flex justify-between items-start mb-2">
      <h4 className={`text-xs font-bold uppercase tracking-wider ${isSelected ? 'text-yellow-400' : 'text-white'}`}>
        {style.name}
      </h4>
      {isSelected ? (
        <CheckCircle2 size={16} className="text-yellow-500 fill-yellow-500/20" />
      ) : (
        <div className="w-4 h-4 rounded-full border border-white/20 group-hover:border-white/50" />
      )}
    </div>
    <p className="text-[10px] text-neutral-400 leading-relaxed">{style.desc}</p>
  </div>
);

interface CategoryCardProps {
  Icon?: LucideIcon;
  title: string;
  subtitle: string;
  onClick: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ Icon, title, subtitle, onClick }) => {
  const IconComponent = Icon || Sparkles;
  return (
    <div onClick={onClick} className={`group cursor-pointer rounded-2xl p-6 ${GLASS_CARD} flex flex-col items-center justify-center text-center gap-4 min-h-[160px] active:scale-95 transition-transform touch-manipulation`}>
      <div className="text-yellow-600/70 group-hover:text-yellow-400 transition-colors duration-500 transform group-hover:scale-110 group-hover:rotate-3 flex-shrink-0">
        <IconComponent size={48} />
      </div>
      <div className="w-full px-2 flex flex-col items-center">
        <h3 className="text-white text-lg font-medium tracking-widest uppercase mb-1 break-words w-full leading-tight">{title}</h3>
        <p className="text-neutral-500 text-xs break-words w-full">{subtitle}</p>
      </div>
    </div>
  );
};