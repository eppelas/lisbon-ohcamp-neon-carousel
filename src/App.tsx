import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { VibeCard, type VibeSlideType } from './components/VibeCard';
import { Palette } from 'lucide-react';
import { THEMES } from './themes';

const SLIDES: Omit<VibeSlideType, 'id' | 'totalSlides'>[] = [
  {
    tag: "LISBON OHCAMP",
    titleMain: "КОД У",
    titleGradient: "ОКЕАНА",
    subtitle: "лагерь, где идеи собираются быстрее, чем остывает bica",
    particles: "rain-red"
  },
  {
    tag: "MORNING FLOW",
    titleMain: "УТРО",
    titleGradient: "ДЛЯ ПРОМПТОВ",
    subtitle: "чистый свет, короткий бриф и первый рабочий прототип",
    particles: "glitch"
  },
  {
    tag: "CANVAS MODE",
    titleMain: "ИДЕЯ",
    titleGradient: "НА ЭКРАНЕ",
    subtitle: "визуальный каркас появляется сразу в формате карусели",
    particles: "ethereal"
  },
  {
    tag: "PAIR BUILDING",
    titleMain: "ВМЕСТЕ",
    titleGradient: "СОБИРАЕМ",
    subtitle: "один держит смысл, второй ускоряет интерфейс",
    particles: "embers"
  },
  {
    tag: "LISBON LIGHT",
    titleMain: "ЦВЕТ",
    titleGradient: "МЕНЯЕТ СЦЕНУ",
    subtitle: "один клик справа — и другая атмосфера для всего слайда",
    particles: "rain-grey"
  },
  {
    tag: "FOCUS SPRINT",
    titleMain: "МЕНЬШЕ",
    titleGradient: "ШУМА",
    subtitle: "оставляем только задачу, решение и выразительную картинку",
    particles: "glitch"
  },
  {
    tag: "DEMO HOUR",
    titleMain: "ПОКАЗ",
    titleGradient: "В КОНЦЕ ДНЯ",
    subtitle: "каждая команда уносит не заметки, а живой результат",
    particles: "ethereal"
  },
  {
    tag: "CITY ENERGY",
    titleMain: "ЛИССАБОН",
    titleGradient: "В КАДРЕ",
    subtitle: "мосты, плитка, ветер и интерфейсы, которые хочется листать",
    particles: "rain-red"
  },
  {
    tag: "CREATOR STACK",
    titleMain: "AI",
    titleGradient: "КАК КОМАНДА",
    subtitle: "дизайн, текст, код и монтаж работают в одном темпе",
    particles: "embers"
  },
  {
    tag: "JOIN THE CAMP",
    titleMain: "ПРИЕЗЖАЙ",
    titleGradient: "СОБИРАТЬ",
    subtitle: "Lisbon Ohcamp: место, где вайб становится продуктом",
    particles: "ethereal"
  }
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [themeIndex, setThemeIndex] = useState(0);
  const activeTheme = THEMES[themeIndex];

  const nextSlide = () => {
    if (currentIndex < SLIDES.length - 1) {
      setDirection(1);
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(prev => prev - 1);
    }
  };

  const slideData: VibeSlideType = {
    ...SLIDES[currentIndex],
    id: currentIndex + 1,
    totalSlides: SLIDES.length
  };

  // Variants for Framer Motion animation
  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0,
        scale: 0.9,
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction > 0 ? -1000 : 1000,
        opacity: 0,
        scale: 0.9,
      };
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden flex flex-row font-sans text-white" style={{ background: activeTheme.shell }}>
      {/* Left Sidebar */}
      <div className="w-20 border-r flex-col items-center py-8 hidden md:flex z-20 shadow-[4px_0_24px_rgba(0,0,0,0.5)]" style={{ backgroundColor: activeTheme.panel, borderColor: activeTheme.haloA }}>
        <div className="mb-12 flex flex-col items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: activeTheme.primary, boxShadow: `0 0 10px ${activeTheme.primary}` }}></div>
          <div className="[writing-mode:vertical-rl] font-bold tracking-widest text-xs uppercase rotate-180" style={{ color: activeTheme.primary }}>Ohcamp·04</div>
        </div>
        <div className="flex flex-col gap-6">
          {SLIDES.map((_, i) => {
            if (i === currentIndex) {
              return <div key={i} className="w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-bold" style={{ borderColor: activeTheme.secondary, color: activeTheme.secondary, boxShadow: `0 0 8px ${activeTheme.secondary}` }}>{String(i + 1).padStart(2, '0')}</div>;
            } else if (i === 0 || i === currentIndex - 1 || i === currentIndex + 1 || i === SLIDES.length - 1) {
              return <div key={i} className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-[10px] text-gray-500 font-bold">{String(i + 1).padStart(2, '0')}</div>;
            } else if (i === currentIndex + 2 && i < SLIDES.length - 1) {
              return <div key={`divider-${i}`} className="w-4 h-[1px] bg-gray-800 my-2 self-center"></div>;
            }
            return null;
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative flex items-center justify-center p-4 sm:p-12 overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-16 right-6 sm:right-36 w-56 h-56 rounded-full blur-[86px]" style={{ backgroundColor: activeTheme.haloC }}></div>
          <div className="absolute bottom-16 left-8 sm:left-36 w-72 h-72 rounded-full blur-[110px]" style={{ backgroundColor: activeTheme.haloA }}></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]" style={{ backgroundColor: activeTheme.haloB }}></div>
        </div>

        <div
          className="relative aspect-[4/5] perspective-1000 z-10 mx-auto flex items-center justify-center"
          style={{ width: 'min(100%, 42rem, calc((100vh - 8rem) * 0.8))' }}
        >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={`${currentIndex}-${activeTheme.id}`}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
              scale: { duration: 0.2 }
            }}
            style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
            // Simple swipe handling for touch devices
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, { offset, velocity }) => {
              const swipe = Math.abs(offset.x) * velocity.x;
              if (swipe < -100) {
                nextSlide();
              } else if (swipe > 100) {
                prevSlide();
              }
            }}
          >
            <VibeCard 
              slide={slideData} 
              theme={activeTheme}
              onNext={nextSlide} 
              onPrev={prevSlide}
              isFirst={currentIndex === 0}
              isLast={currentIndex === SLIDES.length - 1}
            />
          </motion.div>
        </AnimatePresence>

        {/* Desktop instructions */}
        <div className="absolute -bottom-12 sm:-bottom-16 left-0 right-0 text-center text-white/30 text-sm hidden sm:block">
          Листайте карточку, а справа меняйте световую сцену карусели
        </div>
        </div>

        <div className="fixed right-3 top-1/2 -translate-y-1/2 flex lg:hidden flex-col gap-3 z-30">
          {THEMES.map((theme, index) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => setThemeIndex(index)}
              aria-label={`Включить стиль ${theme.shortName}`}
              className="w-11 h-11 rounded-full border backdrop-blur-md transition-transform active:scale-95"
              style={{
                background: theme.titleGradient,
                borderColor: index === themeIndex ? theme.ink : 'rgba(255,255,255,0.22)',
                boxShadow: index === themeIndex ? theme.borderGlow : '0 10px 24px rgba(0,0,0,0.28)'
              }}
            />
          ))}
        </div>
      </main>

      {/* Right Sidebar */}
      <div className="w-72 border-l p-8 flex-col gap-6 hidden lg:flex z-20 shadow-[-4px_0_24px_rgba(0,0,0,0.5)]" style={{ backgroundColor: activeTheme.panel, borderColor: activeTheme.haloA }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full border flex items-center justify-center" style={{ borderColor: activeTheme.primary, backgroundColor: activeTheme.haloA }}>
            <Palette size={18} color={activeTheme.primary} />
          </div>
          <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: activeTheme.primary }}>Color Atmosphere</h3>
        </div>

        <div className="space-y-5">
          {THEMES.map((theme, index) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => setThemeIndex(index)}
              className="w-full grid grid-cols-[40px_1fr] gap-4 items-center text-left rounded-lg border p-3 transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white/40"
              style={{
                backgroundColor: index === themeIndex ? theme.haloA : 'rgba(255,255,255,0.035)',
                borderColor: index === themeIndex ? theme.primary : 'rgba(255,255,255,0.12)',
                boxShadow: index === themeIndex ? theme.buttonGlow : 'none'
              }}
            >
              <span className="w-10 h-10 rounded-full border border-white/30" style={{ background: theme.titleGradient }} />
              <span className="min-w-0">
                <span className="block text-sm font-bold text-white">{theme.shortName}</span>
                <span className="block text-[10px] leading-4 text-white/50 uppercase tracking-wider">{theme.name}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="space-y-6 pt-2">
          <div className="space-y-1">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Current Mood</p>
            <p className="text-white text-sm font-medium">{activeTheme.concept}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Canvas Engine</p>
            <p className="text-sm font-mono" style={{ color: activeTheme.tertiary }}>Instagram 4:5 Active</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Visual Palette</p>
            <div className="flex gap-2 mt-2">
              <div className="w-6 h-6 rounded-sm" style={{ backgroundColor: activeTheme.primary }}></div>
              <div className="w-6 h-6 rounded-sm" style={{ backgroundColor: activeTheme.secondary }}></div>
              <div className="w-6 h-6 rounded-sm" style={{ backgroundColor: activeTheme.tertiary }}></div>
              <div className="w-6 h-6 rounded-sm border border-gray-600" style={{ backgroundColor: activeTheme.shell }}></div>
            </div>
          </div>
        </div>
        <div className="mt-auto">
          <div className="p-4 rounded-lg border" style={{ borderColor: activeTheme.haloA, backgroundColor: activeTheme.haloB }}>
            <p className="text-[9px] leading-relaxed" style={{ color: activeTheme.ink }}>Четыре цвета справа меняют весь визуальный сценарий: фон, контровой свет, заголовки и canvas-частицы.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
