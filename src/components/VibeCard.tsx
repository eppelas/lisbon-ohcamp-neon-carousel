import { motion } from 'motion/react';
import { ParticleSystem } from './ParticleSystem';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import type { CarouselTheme } from '../themes';

export type VibeSlideType = {
  id: number;
  tag: string;
  titleMain: string;
  titleGradient: string;
  subtitle: string;
  particles: 'rain-red' | 'rain-grey' | 'embers' | 'ethereal' | 'glitch';
  totalSlides: number;
};

interface VibeCardProps {
  slide: VibeSlideType;
  theme: CarouselTheme;
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function VibeCard({ slide, theme, onNext, onPrev, isFirst, isLast }: VibeCardProps) {
  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-6 sm:p-16 overflow-hidden border-2 rounded-3xl mx-auto touch-pan-y group"
      style={{
        background: theme.card,
        borderColor: theme.primary,
        boxShadow: theme.borderGlow,
        color: theme.ink
      }}
    >
      
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0" style={{ background: theme.cardGradient }} />
      <ParticleSystem type={slide.particles} palette={theme.particlePalette} />
      
      {/* Background Decor from Design */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full border opacity-50" style={{ borderColor: theme.primary }}></div>
        <div className="absolute top-10 right-10 w-24 h-24 rounded-full shadow-[0_0_30px_rgba(251,146,60,0.4)]" style={{ background: `radial-gradient(circle, ${theme.tertiary} 0%, ${theme.haloC} 58%, transparent 100%)` }}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full top-1/4 left-10 shadow-[0_0_8px_#fff]"></div>
        <div className="absolute w-1.5 h-1.5 rounded-full top-1/2 right-12" style={{ backgroundColor: theme.primary, boxShadow: `0 0 8px ${theme.primary}` }}></div>
        <div className="absolute w-1 h-1 rounded-full bottom-1/4 left-16" style={{ backgroundColor: theme.secondary, boxShadow: `0 0 8px ${theme.secondary}` }}></div>
        <div className="absolute w-2 h-2 bg-white rounded-full top-1/3 right-1/4 blur-[1px]"></div>
      </div>
      
      {/* The Moon & Airship visuals from the original purely CSS elements, adding framer-motion float */}
      {slide.id === 1 && (
          <div className="absolute inset-0 pointer-events-none z-0">
             <motion.div 
               animate={{ y: [0, -10, 0], scale: [1, 1.02, 1] }} 
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute left-[70%] top-[15%] w-32 h-32 rounded-full"
               style={{
                background: `radial-gradient(circle, ${theme.ink} 0%, ${theme.tertiary} 58%, transparent 100%)`,
                boxShadow: `0 0 80px ${theme.haloC}`
               }}
             />
             <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute left-[68%] top-[13.5%] w-40 h-40 rounded-full border border-dashed opacity-50"
                style={{ borderColor: theme.primary, boxShadow: `0 0 20px ${theme.haloA}` }}
             />
          </div>
      )}

      {/* Top Row */}
      <div className="relative z-10 flex justify-between items-center w-full">
        <div className="flex items-center gap-2 px-4 py-1.5 border rounded-full backdrop-blur-sm" style={{ backgroundColor: 'rgba(0, 0, 0, 0.34)', borderColor: theme.primary }}>
          <motion.span 
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: theme.primary, boxShadow: `0 0 10px ${theme.primary}` }}
          />
          <span className="text-white text-xs font-bold tracking-tighter uppercase">Lisbon·Ohcamp</span>
        </div>

        <div className="px-4 py-1.5 border rounded-full font-black text-xs tracking-widest backdrop-blur-sm" style={{ backgroundColor: theme.haloB, borderColor: theme.secondary, color: theme.secondary }}>
          {slide.id.toString().padStart(2, '0')} / {slide.totalSlides}
        </div>
      </div>

      {/* Center Block */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 w-full text-center mt-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="px-6 py-2 border rounded-full text-[10px] font-bold tracking-[0.4em] uppercase overflow-hidden relative"
          style={{ backgroundColor: theme.haloB, borderColor: theme.secondary, color: theme.secondary }}
        >
          <div className="relative z-10">{slide.tag}</div>
          <motion.div 
            className="absolute inset-0 bg-white/20"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
          />
        </motion.div>

        <div className="flex flex-col items-center w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="text-[44px] sm:text-[90px] leading-[0.85] font-black text-white italic tracking-tighter uppercase break-words hyphens-auto w-full"
          >
            {slide.titleMain}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.1 }}
            className="text-[34px] sm:text-[70px] leading-[1] font-black italic tracking-tighter bg-clip-text text-transparent uppercase pb-2 break-words hyphens-auto w-full"
            style={{ backgroundImage: theme.titleGradient }}
          >
            {slide.titleGradient}
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full text-lg sm:text-xl font-light tracking-widest opacity-85 italic max-w-[84%] mx-auto"
          style={{ color: theme.ink }}
        >
          {slide.subtitle}
        </motion.div>
      </div>

      {/* Bottom Block */}
      <div className="relative z-10 flex flex-col items-center gap-4 w-full mb-4">
        {!isLast ? (
            <motion.button 
              onClick={onNext}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-8 py-3 rounded-full border cursor-pointer backdrop-blur-md"
              style={{ backgroundColor: 'rgba(0, 0, 0, 0.42)', borderColor: theme.tertiary, boxShadow: theme.buttonGlow }}
            >
              <span className="text-white text-sm font-bold tracking-[0.2em] uppercase">свайпай</span>
              <motion.span 
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-lg"
                style={{ color: theme.tertiary }}
              >
                →
              </motion.span>
            </motion.button>
        ) : (
             <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-8 py-3 rounded-full border text-sm font-bold tracking-[0.2em] uppercase text-center"
              style={{ backgroundColor: theme.haloA, borderColor: theme.primary, color: theme.primary }}
             >
               ТВОЯ ОЧЕРЕДЬ
             </motion.div>
        )}

        <div className="text-xs font-medium tracking-widest uppercase" style={{ color: theme.secondary }}>
          #LISBONOHCAMP
        </div>
      </div>

      {/* Invisible Navigation Zones for Desktop/Click ease */}
      {!isFirst && (
        <div className="absolute left-0 top-1/4 bottom-1/4 w-12 cursor-pointer z-50 flex items-center justify-start opacity-0 group-hover:opacity-100 transition-opacity" onClick={onPrev}>
            <div className="bg-black/50 p-2 rounded-r-xl border-y border-r border-white/20">
                <ChevronLeft className="text-white/80" />
            </div>
        </div>
      )}
      {!isLast && (
        <div className="absolute right-0 top-1/4 bottom-1/4 w-12 cursor-pointer z-50 flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity" onClick={onNext}>
             <div className="bg-black/50 p-2 rounded-l-xl border-y border-l border-white/20">
                <ChevronRight className="text-white/80" />
            </div>
        </div>
      )}
    </div>
  );
}
