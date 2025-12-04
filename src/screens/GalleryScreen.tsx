import React from 'react';
import { Sparkles, Grid, Zap } from 'lucide-react';
import { PremiumHomeCard } from '../components/UIComponents';
import { GOLD_GRADIENT_TEXT } from '../constants';

interface HomeScreenProps {
  setScreen: (screen: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ setScreen }) => (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] p-4 relative z-10 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-600/10 rounded-full blur-[120px] bg-glow-animate"></div>
      </div>
      
      <div className="text-center mb-16 animate-enter relative z-10">
        <h2 className="text-yellow-600/80 tracking-[0.6em] text-[9px] uppercase mb-4 font-bold">BEM-VINDO AO</h2>
        <h1 className="text-5xl md:text-7xl font-thin mb-3 text-white tracking-tighter drop-shadow-2xl">CLARA <span className="text-shine-animate relative inline-block">CARVALHO</span></h1>
        <p className={`text-lg md:text-2xl font-light italic ${GOLD_GRADIENT_TEXT} tracking-wide`}>Studio IA</p>
      </div>
      
      <div className="grid grid-cols-1 gap-6 w-full max-w-lg px-2 relative z-10">
        <PremiumHomeCard Icon={Sparkles} title="INICIAR APLICAÇÃO" subtitle="Nova transformação IA" onClick={() => setScreen('categories')} delay={100} />
        <PremiumHomeCard Icon={Grid} title="GALERIA DE HISTÓRICO" subtitle="Acervo organizado por clientes" onClick={() => setScreen('gallery')} delay={200} />
      </div>
      
      <div className="absolute bottom-6 text-neutral-600 text-[9px] tracking-[0.3em] uppercase flex items-center gap-2 opacity-50"><Zap size={10} className="text-yellow-500" /> Powered by IA Studio</div>
    </div>
);