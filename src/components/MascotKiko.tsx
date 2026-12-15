import { motion, AnimatePresence } from 'motion/react';

export type MascotMood = 'idle' | 'thinking' | 'happy' | 'oops' | 'victory';

interface MascotKikoProps {
  mood: MascotMood;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function MascotKiko({ mood, message, size = 'md' }: MascotKikoProps) {
  const dimensions =
    size === 'sm' ? 'w-20 h-20' : size === 'lg' ? 'w-32 h-32' : 'w-24 h-24';

  const bodyAnimation =
    mood === 'happy' || mood === 'victory'
      ? {
          y: [0, -14, 0, -8, 0],
          rotate: [0, -4, 4, -2, 0],
          scale: [1, 1.06, 0.96, 1.04, 1],
        }
      : mood === 'oops'
      ? {
          x: [0, -6, 6, -4, 4, 0],
          rotate: [0, -6, 6, -3, 0],
        }
      : mood === 'thinking'
      ? {
          rotate: [0, -4, -4, 0],
          y: [0, -2, 0],
        }
      : {
          y: [0, -4, 0],
        };

  const transition =
    mood === 'idle'
      ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const }
      : { duration: 0.65, ease: 'easeOut' as const };

  return (
    <div className="flex flex-col items-center select-none">
      <div className="relative flex items-center justify-center">
        {/* Decorative sparkles on happy / victory */}
        {(mood === 'happy' || mood === 'victory') && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 1, 0], scale: [0.6, 1.15, 1.3] }}
            transition={{ duration: 0.9, repeat: mood === 'victory' ? Infinity : 0 }}
            className="pointer-events-none absolute -inset-3"
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 120" className="w-full h-full">
              <path
                d="M18 28 L21 20 L24 28 L32 31 L24 34 L21 42 L18 34 L10 31 Z"
                fill="#F59E0B"
              />
              <path
                d="M98 22 L100 16 L102 22 L108 24 L102 26 L100 32 L98 26 L92 24 Z"
                fill="#10B981"
              />
              <circle cx="104" cy="76" r="4" fill="#F59E0B" />
              <circle cx="16" cy="82" r="3.5" fill="#0D9488" />
            </svg>
          </motion.div>
        )}

        <motion.svg
          viewBox="0 0 140 140"
          className={dimensions}
          animate={bodyAnimation}
          transition={transition}
          aria-label="Maskot Kiko si Burung Hantu"
          role="img"
        >
          {/* Soft ground shadow */}
          <ellipse cx="70" cy="128" rx="34" ry="7" fill="#E5D5B8" opacity="0.65" />

          {/* Left & Right Wings */}
          <motion.path
            d="M31 75 C16 74 14 96 28 104 C33 107 38 100 38 92 Z"
            fill="#0F766E"
            stroke="#134E4A"
            strokeWidth="2.5"
            animate={
              mood === 'happy' || mood === 'victory'
                ? { rotate: [0, -24, 6, -20, 0] }
                : { rotate: [0, -3, 0] }
            }
            style={{ originX: '36px', originY: '80px' }}
            transition={{
              duration: mood === 'happy' || mood === 'victory' ? 0.55 : 2.8,
              repeat: mood === 'victory' || mood === 'idle' ? Infinity : 1,
            }}
          />
          <motion.path
            d="M109 75 C124 74 126 96 112 104 C107 107 102 100 102 92 Z"
            fill="#0F766E"
            stroke="#134E4A"
            strokeWidth="2.5"
            animate={
              mood === 'happy' || mood === 'victory'
                ? { rotate: [0, 24, -6, 20, 0] }
                : { rotate: [0, 3, 0] }
            }
            style={{ originX: '104px', originY: '80px' }}
            transition={{
              duration: mood === 'happy' || mood === 'victory' ? 0.55 : 2.8,
              repeat: mood === 'victory' || mood === 'idle' ? Infinity : 1,
            }}
          />

          {/* Feet */}
          <path
            d="M52 117 L48 125 M55 117 L55 126 M58 117 L62 125"
            stroke="#D97706"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M82 117 L78 125 M85 117 L85 126 M88 117 L92 125"
            stroke="#D97706"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Owl Body */}
          <rect
            x="33"
            y="36"
            width="74"
            height="84"
            rx="37"
            fill="#14B8A6"
            stroke="#134E4A"
            strokeWidth="3"
          />

          {/* Ear Tufts */}
          <path
            d="M38 45 L30 28 L50 38 Z"
            fill="#0D9488"
            stroke="#134E4A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M102 45 L110 28 L90 38 Z"
            fill="#0D9488"
            stroke="#134E4A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Cream Belly */}
          <ellipse cx="70" cy="95" rx="24" ry="21" fill="#FEF3C7" />
          {/* Belly feather arches */}
          <path
            d="M58 90 Q62 94 66 90 M74 90 Q78 94 82 90 M64 99 Q70 103 76 99"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Cute Scholarly Tarbush / Peci Cap */}
          <path
            d="M53 36 L57 18 Q70 14 83 18 L87 36 Z"
            fill="#E11D48"
            stroke="#881337"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="52" y="32" width="36" height="6" rx="3" fill="#F59E0B" stroke="#881337" strokeWidth="1.5" />
          <path d="M83 20 Q92 24 91 34" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />

          {/* Big Owl Eye Circles */}
          <circle cx="54" cy="60" r="15" fill="#FFFFFF" stroke="#134E4A" strokeWidth="2.5" />
          <circle cx="86" cy="60" r="15" fill="#FFFFFF" stroke="#134E4A" strokeWidth="2.5" />

          {/* Expressions for Eyes */}
          {mood === 'happy' || mood === 'victory' ? (
            <>
              <path
                d="M46 61 Q54 52 62 61"
                fill="none"
                stroke="#134E4A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M78 61 Q86 52 94 61"
                fill="none"
                stroke="#134E4A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </>
          ) : mood === 'oops' ? (
            <>
              <path d="M48 55 L59 64 M59 55 L48 64" stroke="#134E4A" strokeWidth="3" strokeLinecap="round" />
              <path d="M81 55 L92 64 M92 55 L81 64" stroke="#134E4A" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <motion.circle
                cx={mood === 'thinking' ? 57 : 55}
                cy={mood === 'thinking' ? 58 : 60}
                r="7.5"
                fill="#1E293B"
                animate={{ scaleY: [1, 1, 0.12, 1] }}
                transition={{ duration: 4, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
              />
              <motion.circle
                cx={mood === 'thinking' ? 89 : 85}
                cy={mood === 'thinking' ? 58 : 60}
                r="7.5"
                fill="#1E293B"
                animate={{ scaleY: [1, 1, 0.12, 1] }}
                transition={{ duration: 4, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
              />
              {/* Eye catchlights */}
              <circle cx={mood === 'thinking' ? 59 : 57} cy="57" r="2.6" fill="#FFFFFF" />
              <circle cx={mood === 'thinking' ? 91 : 87} cy="57" r="2.6" fill="#FFFFFF" />
            </>
          )}

          {/* Rosy Cheeks */}
          <ellipse cx="41" cy="70" rx="5.5" ry="3.2" fill="#FB7185" opacity="0.65" />
          <ellipse cx="99" cy="70" rx="5.5" ry="3.2" fill="#FB7185" opacity="0.65" />

          {/* Beak */}
          <path
            d="M64 65 L76 65 L70 76 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Little smile under beak on happy/victory */}
          {(mood === 'happy' || mood === 'victory') && (
            <path
              d="M62 77 Q70 84 78 77"
              fill="none"
              stroke="#134E4A"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          )}
        </motion.svg>
      </div>

      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mt-2 max-w-[240px] rounded-2xl border border-[#E5D5B8] bg-white px-3.5 py-2 text-center text-sm font-medium text-stone-700 shadow-sm"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
