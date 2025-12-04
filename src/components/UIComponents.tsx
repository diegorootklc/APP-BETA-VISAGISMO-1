import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { CategoryCard } from '../components/UIComponents';
import { CATEGORIES } from '../constants';
import { Category } from '../types';

interface CategoriesScreenProps {
  setScreen: (screen: string) => void;
  setSelectedCategory: (category: Category) => void;
}

export const CategoriesScreen: React.FC<CategoriesScreenProps> = ({ setScreen, setSelectedCategory }) => (
    <div className="p-4 md:p-12 max-w-7xl mx-auto min-h-[100dvh] flex flex-col justify-center">
      <div className="flex items-center mb-10 mt-4 md:mt-0">
        <button onClick={() => setScreen('home')} className="text-white hover:text-yellow-500 transition-colors mr-6 p-2 active:scale-90"><ChevronLeft size={32} /></button>
        <div><h2 className="text-3xl text-white font-light uppercase tracking-[0.2em]">Profissão</h2><p className="text-neutral-400 text-xs tracking-wide font-light">Selecione o módulo</p></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => (<CategoryCard key={cat.id} Icon={cat.Icon} title={cat.label} subtitle={cat.desc} onClick={() => { setSelectedCategory(cat); setScreen('workstation'); }} />))}
      </div>
    </div>
);