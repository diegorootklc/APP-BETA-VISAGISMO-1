import { Scissors, User, Palette, PenTool, Eye } from 'lucide-react';
import { Category, StyleOption } from './types';

export const GOLD_GRADIENT_TEXT = "bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600";
export const GLASS_PANEL = "backdrop-blur-xl bg-neutral-900/60 border border-white/10 shadow-2xl";
export const GLASS_CARD = "backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 shadow-lg";

export const CATEGORIES: Category[] = [
  { id: 'barber', label: 'Barbeiro', Icon: Scissors, desc: 'Cortes masculinos e design de barba' },
  { id: 'hair', label: 'Cabeleireira', Icon: User, desc: 'Coloração, cortes e penteados femininos' },
  { id: 'nails', label: 'Manicure', Icon: Palette, desc: 'Nail art e design de unhas' },
  { id: 'brows', label: 'Sobrancelhas', Icon: PenTool, desc: 'Micropigmentação e design' },
  { id: 'lashes', label: 'Cílios', Icon: Eye, desc: 'Extensão e volume russo' },
];

export const CATEGORY_STYLES: Record<string, StyleOption[]> = {
  barber: [
    { id: 'b1', name: 'Fade Moderno', desc: 'Degradê lateral limpo', technicalPrompt: "High skin fade haircut, precise gradient, textured top, sharp hairline, masculine look" },
    { id: 'b2', name: 'Barba Lenhador', desc: 'Volume e forma', technicalPrompt: "Full lumberjack beard with razor-defined chin line, perfectly shaped jawline edge, ultra-clean neckline, dense texture, barbershop-grade finish. Zero patches, perfectly symmetrical, masculine definition, straight razor contours." },
    { id: 'b3', name: 'Social Clássico', desc: 'Tesoura e pente', technicalPrompt: "Classic gentlemen's business haircut, scissor cut, immaculate side part, clean ears, professional finish, matte pomade texture, timeless elegance." },
    { id: 'b4', name: 'Buzz Cut', desc: 'Militar curto', technicalPrompt: "Buzz cut, very short uniform length, seamless gradient fade, razor sharp geometric hairline (pezinho), minimalist and clean." },
    { id: 'b5', name: 'Mullet Moderno', desc: 'Retro atualizado', technicalPrompt: "Modern mullet haircut, burst fade sides, longer textured back, edgy style, defined layers, clean neck taper." },
    { id: 'b6', name: 'Pompadour', desc: 'Topete alto', technicalPrompt: "Classic Pompadour hairstyle, high volume top, perfectly slicked back sides, rockabilly aesthetics, high shine finish." },
    { id: 'b7', name: 'Crop Top', desc: 'Franja texturizada', technicalPrompt: "Textured Crop top haircut, short blunt fringe, skin fade sides, french crop style, heavy texture powder finish." },
    { id: 'b8', name: 'Undercut', desc: 'Lateral raspada', technicalPrompt: "Disconnected undercut hairstyle, shaved sides, long sweeping top, high contrast, clean division line." },
    { id: 'b9', name: 'Barba Desenhada', desc: 'Linhas definidas', technicalPrompt: "Stubble beard with laser-defined cheek lines and neck line, groomed look, gradient beard fade, sharp angles." },
    { id: 'b10', name: 'Moicano Fade', desc: 'Mohawk degradê', technicalPrompt: "Faux hawk with burst fade, textured crest, skin fade sides, sharp neckline, modern punk aesthetic." }
  ],
  hair: [
    { id: 'h1', name: 'Loiro Platinado', desc: 'Tom frio gelo', technicalPrompt: "Icy platinum blonde hair color, cool tone, no yellow brassiness, healthy shine, salon finish, root smudge, professional bleaching." },
    { id: 'h2', name: 'Morena Iluminada', desc: 'Mechas suaves', technicalPrompt: "Brunette hair with caramel balayage highlights, hair professionally toned, high-end salon finish, zero brassy tones, seamless blend." },
    { id: 'h3', name: 'Long Bob', desc: 'Corte médio', technicalPrompt: "Long bob haircut (lob), sharp blunt cut ends, shoulder length, sleek straight styling, glass hair finish, precision cut." },
    { id: 'h4', name: 'Ondas Naturais', desc: 'Volume leve', technicalPrompt: "Voluminous hair with loose beach waves, texturized layers, movement, salon blow-out, soft curls, healthy ends." },
    { id: 'h5', name: 'Pixie Cut', desc: 'Curto moderno', technicalPrompt: "Pixie haircut, very short, feminine, texturized layers, chic modern style, neck taper, wispy bangs." },
    { id: 'h6', name: 'Ruivo Acobreado', desc: 'Tom vivo', technicalPrompt: "Copper red hair color, vibrant ginger tone, shiny and healthy texture, rich pigmentation, intense saturation, glossy." },
    { id: 'h7', name: 'Franja Curtain', desc: 'Brigitte Bardot', technicalPrompt: "Long hair with curtain bangs, face framing layers, soft flowy style, 70s inspiration, blowout volume." },
    { id: 'h8', name: 'Chanel Clássico', desc: 'No queixo', technicalPrompt: "Classic French Bob (Chanel), chin length, perfectly straight, sharp line, glass hair, no flyaways, absolute precision." },
    { id: 'h9', name: 'Cachos Definidos', desc: 'Volume natural', technicalPrompt: "Defined curly hair, 3B/3C curl pattern, hydrated, bouncy ringlets, no frizz, shape definition, curl cream finish." },
    { id: 'h10', name: 'Tranças Box', desc: 'Box braids', technicalPrompt: "Box braids hairstyle, long length, neat parting, protective style, uniform thickness, clean baby hairs." },
    // --- VISTA DE COSTAS ---
    { id: 'h_back_1', name: 'Butterfly Cut (costas)', desc: 'Camadas esvoaçantes', technicalPrompt: "Butterfly haircut, back view, heavy layers, voluminous, movement, long length" },
    { id: 'h_back_2', name: 'Curve Cut (costas)', desc: 'Corte em U ou V', technicalPrompt: "Curve cut hair, back view, U-shape or V-shape at the back, soft layers, smooth finish" },
    { id: 'h_back_3', name: 'Soft Bob Texturizado (costas)', desc: 'Bob leve e moderno', technicalPrompt: "Soft textured bob, back view, neck length, tousled texture, modern finish" },
    { id: 'h_back_4', name: 'Blunt Bob (costas)', desc: 'Base reta impecável', technicalPrompt: "Blunt bob haircut, back view, razor sharp straight line at the neck, one length, precision cut" },
    { id: 'h_back_5', name: 'Long Layers (costas)', desc: 'Camadas longas', technicalPrompt: "Long layered haircut, back view, cascading layers, healthy ends, rich volume" },
    { id: 'h_back_6', name: 'Wispy Fringe Layers (costas)', desc: 'Leveza e movimento', technicalPrompt: "Layered hair with wispy texture, back view, soft ends, airy movement, medium-long length" },
    { id: 'h_back_7', name: 'Mixie Feminino (costas)', desc: 'Curto com nuca alongada', technicalPrompt: "Mixie haircut (mullet + pixie), back view, longer texture at the nape, short layers at crown, edgy style" },
    { id: 'h_back_8', name: 'Shag Moderno (costas)', desc: 'Desconectado e rock', technicalPrompt: "Modern shag haircut, back view, choppy layers, texture, rock chic vibe, mid-length" },
    { id: 'h_back_9', name: 'Midi Layers (costas)', desc: 'Médio em camadas', technicalPrompt: "Midi length haircut with layers, back view, shoulder blade length, structured movement" },
    { id: 'h_back_10', name: 'Italian Bob 2025 (costas)', desc: 'Volume e glamour', technicalPrompt: "Italian Bob 2025 style, back view, chunky ends, chin/neck grazing, glamorous volume, luxurious finish" }
  ],
  nails: [
    { id: 'n1', name: 'Almond Nude', desc: 'Amendoada nude', technicalPrompt: "Nude almond shaped nails, ultra-clean cuticles, elegant manicure, high gloss top coat, hand model perfection." },
    { id: 'n2', name: 'Francesinha', desc: 'Clássica', technicalPrompt: "Classic French manicure, crisp white tips, sheer pink base, perfect smile line, flawless application." },
    { id: 'n3', name: 'Stiletto Red', desc: 'Vermelho forte', technicalPrompt: "Long stiletto nails, deep red glossy polish, dramatic sharp shape, vampire chic, flawless surface." },
    { id: 'n4', name: 'Geométrico', desc: 'Arte geométrica', technicalPrompt: "Geometric minimalist nail art, black lines on nude base, precision detail, fine line work." },
    { id: 'n5', name: 'Glitter Ombré', desc: 'Degradê brilho', technicalPrompt: "Ombre glitter nails, fading from base to tip, sparkly, festive look, smooth transition." },
    { id: 'n6', name: 'Preto Fosco', desc: 'Matte black', technicalPrompt: "Matte black nails, velvet finish, coffin shape, gothic chic, smooth texture." },
    { id: 'n7', name: 'Baby Boomer', desc: 'Branco ao rosa', technicalPrompt: "Baby boomer nails, soft white to pink gradient, acrylics, smooth transition, airbrush effect." },
    { id: 'n8', name: 'Chrome Gold', desc: 'Ouro espelhado', technicalPrompt: "Gold chrome nails, metallic mirror finish, high shine, futuristic luxury, reflection." }
  ],
  brows: [
    { id: 'br1', name: 'Fio a Fio', desc: 'Microblading', technicalPrompt: "Microblading eyebrows, hyper-realistic individual hair strokes, perfect arch, natural density, crisp definition." },
    { id: 'br2', name: 'Shadow Line', desc: 'Sombra suave', technicalPrompt: "Ombre powder brows, soft shading gradient, makeup look, defined bottom line, misty top." },
    { id: 'br3', name: 'Brow Lamination', desc: 'Levantado', technicalPrompt: "Brow lamination, brushed up eyebrow hairs, glossy wet look, fluffy texture, sleek direction, editorial look." },
    { id: 'br4', name: 'Design Natural', desc: 'Natural e limpo', technicalPrompt: "Clean eyebrow shaping, hair removal, balanced symmetry, soft natural definition, groomed." }
  ],
  lashes: [
    { id: 'l1', name: 'Volume Russo', desc: 'Dramático', technicalPrompt: "Russian Volume eyelashes, thick density, dramatic fan effect, deep black color, perfect isolation." },
    { id: 'l2', name: 'Clássico', desc: '1 por 1', technicalPrompt: "Classic eyelash extension, 1:1 application, mascara effect, separated lashes, length and curl, no clumping." },
    { id: 'l3', name: 'Foxy Eyes', desc: 'Alongado', technicalPrompt: "Fox eye lash mapping, longer lashes at the outer corners, lifting effect, cat eye, sharp eyeliner effect." },
    { id: 'l4', name: 'Híbrido', desc: 'Mix de fibras', technicalPrompt: "Hybrid lash extensions, mix of classic and volume fans, textured wispy look, kim k style." }
  ]
};

export const LOADING_MESSAGES: Record<string, string[]> = {
  barber: [
    "Analisando geometria facial...", "Definindo altura do fade...", "Aplicando navalha nos contornos...",
    "Texturizando o topo do cabelo...", "Alinhando simetria da barba...", "Polindo degradê (zero marcas)...",
    "Finalizando com iluminação de estúdio..."
  ],
  hair: [
    "Avaliando estrutura dos fios...", "Aplicando coloração global...", "Selando cutículas para brilho...",
    "Texturizando mechas e camadas...", "Eliminando frizz...", "Ajustando caimento e volume...", "Finalizando penteado..."
  ],
  nails: [
    "Preparando cutículas...", "Lixando formato simétrico...", "Aplicando base niveladora...",
    "Esmaltação de alta cobertura...", "Aplicando arte detalhada...", "Finalizando com Top Coat Ultra Brilho..."
  ],
  brows: [
    "Mapeando pontos faciais...", "Desenhando fios realistas...", "Aplicando pigmento shadow...",
    "Alinhando arco e cauda...", "Limpando excessos...", "Definindo simetria final..."
  ],
  lashes: [
    "Isolando fios naturais...", "Aplicando mapping...", "Colando fans de volume...",
    "Verificando alinhamento...", "Secando adesivo...", "Finalizando olhar marcante..."
  ]
};

export const QUALITY_PROMPTS: Record<string, string> = {
  barber: "Extremely sharp haircut lines, perfect fade gradient, realistic hair texture, clean neck lines, masculine facial features preserved, no blur, high contrast studio lighting, 8k resolution, barber portfolio style, zero imperfections, razor sharp edges.",
  hair: "Professional salon finish, zero frizz, natural healthy shine, perfectly structured strands, clean hair coloring, voluminous, soft lighting, preserving facial identity, no distortion, fashion photography style, silk texture.",
  nails: "Macro photography of hands, clean cuticles, perfect nail polish application, no smudges, smooth skin texture, high fashion hand model, sharp focus on nails, jewelry detail, elegant lighting.",
  brows: "Hyper-realistic eyebrow hairs, perfect symmetry, sharp definition, no makeup smudges, professional microblading look, 8k texture, macro shot of eyes, natural skin texture preserved.",
  lashes: "Perfectly separated lashes, no clumping, natural iris texture, clean eye makeup, professional lash extension application, sharp focus on eyes, macro beauty shot, studio lighting."
};