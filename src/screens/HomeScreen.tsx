import React, { useRef, useEffect } from 'react';
import { ArrowLeft, Download, Plus } from 'lucide-react';
import { PremiumButton } from '../components/UIComponents';
import { downloadImage } from '../utils';
import { GeneratedImage, ProgressState, Category } from '../types';

interface ResultsScreenProps {
  isGenerating: boolean;
  progressState: ProgressState;
  generatedImages: GeneratedImage[];
  onBack: () => void;
  onViewImage: (img: GeneratedImage) => void;
  selectedCategory: Category | null;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ isGenerating, progressState, generatedImages, onBack, onViewImage }) => {
  const resultsEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!isGenerating && generatedImages.length > 0) resultsEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [isGenerating, generatedImages.length]);

  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden bg-black/20 backdrop-blur-sm">
      <header className="h-16 md:h-20 border-b border-white/5 flex items-center justify-between px-4 md:px-6 bg-neutral-900/40 backdrop-blur-xl z-20 shrink-0">
        <div className="flex items-center gap-3 md:gap-4">
          <button onClick={onBack} disabled={isGenerating} className={`text-neutral-400 hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors active:scale-90 ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}><ArrowLeft /></button>
          <span className="text-white uppercase tracking-widest font-bold text-xs md:text-base">Resultados IA</span>
        </div>
      </header>

      <div className="flex-1 overflow-hidden relative flex flex-col">
        {isGenerating ? (
            <div className="flex flex-col items-center justify-center w-full h-full p-8 text-center bg-black/40">
                <div className="w-full max-w-sm relative flex flex-col items-center animate-pulse">
                    <div className="relative w-32 h-32 mb-8"><div className="absolute inset-0 border-4 border-white/10 rounded-full"></div><div className="absolute inset-0 border-t-4 border-yellow-500 rounded-full animate-spin"></div><div className="absolute inset-0 flex items-center justify-center flex-col"><span className="text-3xl font-bold text-white tracking-tighter">{Math.min(100, Math.round(progressState.percentage))}%</span></div></div>
                    <h3 className="text-yellow-500 text-base font-light tracking-[0.2em] mb-4 uppercase">IA Studio Processando</h3>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-6"><div className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full transition-all duration-300 ease-out shadow-[0_0_15px_rgba(234,179,8,0.6)]" style={{ width: `${Math.min(100, progressState.percentage)}%` }}></div></div>
                    <p className="text-white/80 text-xs tracking-wider h-10 leading-relaxed px-4">{progressState.text}</p>
                </div>
            </div>
        ) : (
            <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-12 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-8 w-full max-w-6xl mx-auto pb-24">
                    {generatedImages.map((img) => (
                        <div key={img.id} onClick={() => onViewImage(img)} className="relative group rounded-xl overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl active:scale-[0.98] transition-all cursor-pointer w-full animate-fade-in-up">
                            <div className="aspect-[4/5] overflow-hidden bg-black relative">
                              <img src={img.src} alt="Result" className="w-full h-full object-cover" loading="lazy" />
                              <div className="absolute top-2 right-2 flex gap-2"><button onClick={(e) => downloadImage(e, img.src, img.id)} className="p-2 bg-black/50 border border-white/20 rounded-full text-white hover:bg-yellow-500 hover:text-black transition-all"><Download size={16} /></button></div>
                            </div>
                            <div className="p-4 bg-white/5 backdrop-blur-md border-t border-white/5">
                                <span className="text-[10px] text-yellow-500 uppercase font-bold tracking-wider">{img.category}</span>
                            </div>
                        </div>
                    ))}
                    <div ref={resultsEndRef} />
                </div>
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30"><PremiumButton onClick={onBack} className="shadow-2xl !bg-black/80 border-yellow-500/50"><Plus size={16} /> Nova Variação</PremiumButton></div>
            </div>
        )}
      </div>
    </div>
  );
};