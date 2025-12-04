import React, { useState, useMemo } from 'react';
import { ChevronLeft, Filter, User, Trash2, Layers, Play, AlertTriangle } from 'lucide-react';
import { PremiumButton } from '../components/UIComponents';
import { GeneratedImage, BaseGroup, ClientGroup } from '../types';

interface GalleryScreenProps {
  gallery: GeneratedImage[];
  setScreen: (screen: string) => void;
  onViewImage: (img: GeneratedImage) => void;
  onContinueSession: (base: BaseGroup) => void;
  onDeleteClient: (items: GeneratedImage[]) => void;
  onDeleteBase: (items: GeneratedImage[]) => void;
  onDeleteImage: (items: GeneratedImage[]) => void;
}

export const GalleryScreen: React.FC<GalleryScreenProps> = ({ gallery, setScreen, onViewImage, onContinueSession, onDeleteClient, onDeleteBase, onDeleteImage }) => {
  const [viewState, setViewState] = useState<'CLIENTS' | 'BASES' | 'IMAGES'>('CLIENTS'); 
  const [selectedClient, setSelectedClient] = useState<ClientGroup | null>(null);
  const [selectedBase, setSelectedBase] = useState<BaseGroup | null>(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState<{ type: 'client'|'base', item: ClientGroup | BaseGroup } | null>(null); 

  // Agrupamento Inteligente
  const organizedData = useMemo(() => {
    const clients: Record<string, ClientGroup> = {};
    gallery.forEach(item => {
        const cName = item.clientName || "Clientes Diversos";
        if (!clients[cName]) clients[cName] = { name: cName, basesArray: [], cover: item.src, lastDate: item.createdAt || 0 } as any; // Temporary 'any' to build structure, corrected below
        
        // Internal tracking structure not fully typed in ClientGroup, fixing logic:
        // We need a temporary structure to hold the map before converting to array
        const client = clients[cName] as any;
        if (!client.bases) client.bases = {};

        if ((item.createdAt || 0) > client.lastDate) {
            client.cover = item.src;
            client.lastDate = item.createdAt;
        }
        const bId = item.sessionId || `legacy-${new Date(item.date).toDateString()}`;
        if (!client.bases[bId]) {
            client.bases[bId] = { 
                id: bId, items: [], cover: item.src, date: item.createdAt,
                baseImage: item.baseImage || null, categoryLabel: item.category, clientName: cName
            };
        }
        if (item.baseImage) client.bases[bId].baseImage = item.baseImage;
        client.bases[bId].items.push(item);
    });
    
    return Object.values(clients).map(client => {
        const c = client as any;
        const basesArray = Object.values(c.bases).sort((a: any, b: any) => b.date - a.date) as BaseGroup[];
        basesArray.forEach((base, idx) => {
             base.displayName = `Base ${basesArray.length - idx}`; 
             base.displaySubtitle = new Date(base.date || Date.now()).toLocaleDateString();
        });
        return { 
          name: c.name, 
          cover: c.cover, 
          lastDate: c.lastDate, 
          basesArray 
        } as ClientGroup;
    }).sort((a, b) => b.lastDate - a.lastDate);
  }, [gallery]);

  const handleBack = () => {
      if (viewState === 'IMAGES') setViewState('BASES');
      else if (viewState === 'BASES') { setSelectedClient(null); setViewState('CLIENTS'); }
      else setScreen('home');
  };

  // Funções de Exclusão com Confirmação
  const executeDelete = async () => {
      if (!deleteConfirmation) return;
      
      const { type, item } = deleteConfirmation;
      
      if (type === 'client') {
          // Deleta todas as imagens de todas as bases do cliente
          const clientItem = item as ClientGroup;
          const allImages = clientItem.basesArray.flatMap(b => b.items);
          await onDeleteClient(allImages);
          setSelectedClient(null);
      } else if (type === 'base') {
          // Deleta todas as imagens desta base
          const baseItem = item as BaseGroup;
          await onDeleteBase(baseItem.items);
      }
      
      setDeleteConfirmation(null);
  };

  return (
    <div className="p-4 md:p-12 min-h-[100dvh] max-w-7xl mx-auto flex flex-col relative">
        {/* Header Galeria */}
        <div className="flex items-center mb-8 mt-4 md:mt-0 animate-enter justify-between">
            <div className="flex items-center">
                <button onClick={handleBack} className="text-white hover:text-yellow-500 transition-colors mr-6 p-2 rounded-full hover:bg-white/5 active:scale-90 border border-white/5">
                    <ChevronLeft size={32} />
                </button>
                <div className="overflow-hidden">
                    <h2 className="text-xl md:text-3xl text-white font-light uppercase tracking-widest truncate">
                        {viewState === 'CLIENTS' && 'Meus Clientes'}
                        {viewState === 'BASES' && selectedClient?.name}
                        {viewState === 'IMAGES' && `${selectedClient?.name} / ${selectedBase?.displayName}`}
                    </h2>
                    <p className="text-neutral-500 text-[10px] md:text-xs tracking-widest uppercase mt-1 truncate">
                        {viewState === 'CLIENTS' && 'Selecione uma pasta'}
                        {viewState === 'BASES' && `${selectedClient?.basesArray.length} Bases fotográficas`}
                        {viewState === 'IMAGES' && `${selectedBase?.items.length} Variações geradas`}
                    </p>
                </div>
            </div>
        </div>

        {/* Modal de Confirmação de Exclusão de PASTA */}
        {deleteConfirmation && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-modal-in" onClick={() => setDeleteConfirmation(null)}>
                <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center gap-3 text-red-500 mb-4">
                        <AlertTriangle size={24} />
                        <h3 className="text-lg font-bold uppercase">Excluir Pasta?</h3>
                    </div>
                    <p className="text-neutral-400 text-sm mb-6">
                        Você tem certeza que deseja excluir <strong>{ 'name' in deleteConfirmation.item ? deleteConfirmation.item.name : deleteConfirmation.item.displayName}</strong>? 
                        Isso apagará {deleteConfirmation.type === 'client' ? 'todas as bases e imagens' : 'todas as imagens'} desta pasta permanentemente.
                    </p>
                    <div className="flex justify-end gap-3">
                        <button onClick={() => setDeleteConfirmation(null)} className="px-4 py-2 rounded-lg text-white text-sm hover:bg-white/5">Cancelar</button>
                        <button onClick={executeDelete} className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-bold hover:bg-red-500">Confirmar Exclusão</button>
                    </div>
                </div>
            </div>
        )}

        {/* NÍVEL 1: CLIENTES */}
        {viewState === 'CLIENTS' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                {organizedData.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 border border-dashed border-white/10 rounded-2xl bg-white/5"><Filter size={32} className="text-white/10 mb-4"/><p className="text-neutral-500 tracking-widest uppercase text-xs">Histórico Vazio</p></div>
                ) : (
                    organizedData.map((client) => (
                        <div key={client.name} className="relative group">
                            <div 
                                onClick={() => { setSelectedClient(client); setViewState('BASES'); }}
                                className="group relative aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden glass-card-premium cursor-pointer p-5 flex flex-col justify-end border border-white/5 hover:border-yellow-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/10"
                            >
                                <div className="absolute inset-0 z-0 bg-neutral-900">
                                    <img src={client.cover} className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700 grayscale-[0.3] group-hover:grayscale-0" loading="lazy"/>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                                </div>
                                <div className="relative z-10 animate-enter">
                                    <div className="flex justify-between items-end mb-2">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg backdrop-blur-md border border-white/10 bg-yellow-500 text-black`}>
                                            <User size={20} />
                                        </div>
                                        <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] text-white uppercase tracking-wider font-bold">
                                            {client.basesArray.length} Projetos
                                        </div>
                                    </div>
                                    <h3 className="text-white text-lg font-medium leading-tight truncate">{client.name}</h3>
                                    <p className="text-neutral-400 text-[10px] uppercase tracking-widest mt-1">Última: {new Date(client.lastDate).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <button 
                                onClick={(e) => { e.stopPropagation(); setDeleteConfirmation({ type: 'client', item: client }); }}
                                className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all z-20 backdrop-blur-md"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        )}

        {/* NÍVEL 2: BASES DO CLIENTE */}
        {viewState === 'BASES' && selectedClient && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20 animate-enter">
                {selectedClient.basesArray.map((base) => (
                    <div key={base.id} className="relative group">
                        <div 
                            onClick={() => { setSelectedBase(base); setViewState('IMAGES'); }}
                            className="group relative aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden glass-card-premium cursor-pointer p-5 flex flex-col justify-end border border-white/5 hover:border-yellow-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/10"
                        >
                            <div className="absolute inset-0 z-0 bg-neutral-900">
                                <img src={base.cover} className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700 grayscale-[0.3] group-hover:grayscale-0" loading="lazy"/>
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                            </div>
                            <div className="relative z-10 animate-enter">
                                <div className="flex justify-between items-end mb-2">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg backdrop-blur-md border border-white/10 bg-white/10`}>
                                        <Layers size={20} />
                                    </div>
                                    <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] text-white uppercase tracking-wider font-bold">
                                        {base.items.length} Versões
                                    </div>
                                </div>
                                <h3 className="text-white text-lg font-medium leading-tight truncate">{base.displayName}</h3>
                                <p className="text-neutral-400 text-[10px] uppercase tracking-widest mt-1">{base.displaySubtitle}</p>
                            </div>
                        </div>
                        <button 
                            onClick={(e) => { e.stopPropagation(); setDeleteConfirmation({ type: 'base', item: base }); }}
                            className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all z-20 backdrop-blur-md"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
            </div>
        )}

        {/* NÍVEL 3: IMAGENS + CONTINUAR */}
        {viewState === 'IMAGES' && selectedBase && (
            <div className="flex flex-col h-full animate-enter">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-24">
                    {selectedBase.items.map((item, idx) => (
                        <div key={item.id} onClick={() => onViewImage(item)} className="group rounded-xl overflow-hidden border border-white/10 bg-neutral-900 shadow-xl active:scale-[0.98] transition-all cursor-pointer relative aspect-[3/4]">
                            <img src={item.src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                <p className="text-[10px] text-yellow-400 font-bold uppercase mb-1">{item.category}</p>
                                <p className="text-[9px] text-white/70">{new Date(item.createdAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {selectedBase.baseImage && (
                    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 w-full max-w-sm px-4">
                        <PremiumButton 
                            onClick={() => onContinueSession(selectedBase)} 
                            className="shadow-2xl !bg-neutral-900/90 border-yellow-500/50 !py-4 w-full flex items-center justify-center gap-3 backdrop-blur-xl animate-enter hover:scale-105 transition-transform"
                            active={true}
                        >
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            CONTINUAR CRIAÇÃO COM ESTA BASE
                            <Play size={14} fill="currentColor" />
                        </PremiumButton>
                    </div>
                )}
            </div>
        )}
    </div>
  );
};