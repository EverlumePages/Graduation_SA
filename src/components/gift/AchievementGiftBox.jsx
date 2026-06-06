import { motion, AnimatePresence } from 'framer-motion';
import GradCap from '../icons/GradCap.jsx';

// The centerpiece gift. Renders 4 states via `phase`:
//   'closed'   — interactive idle pulse
//   'charging' — bouncier pulse showing progress
//   'opening'  — ribbons fly off, lid lifts (intermediate ~1.4s)
//   'open'     — emptied box (trophy + content rendered by parent on top)
export default function AchievementGiftBox({ phase = 'closed', onClick }) {
  const isOpening = phase === 'opening' || phase === 'open';
  const isOpen = phase === 'open';

  return (
    <motion.button
      onClick={onClick}
      aria-label="Open the achievement gift"
      className="relative block cursor-pointer outline-none"
      whileHover={!isOpening ? { scale: 1.04 } : undefined}
      whileTap={!isOpening ? { scale: 0.96 } : undefined}
      animate={
        phase === 'closed'
          ? { y: [0, -10, 0] }
          : phase === 'charging'
          ? { y: [0, -16, 0], rotate: [-2, 2, -2] }
          : { y: 0 }
      }
      transition={{
        duration: phase === 'charging' ? 0.6 : 3,
        ease: 'easeInOut',
        repeat: isOpening ? 0 : Infinity,
      }}
      style={{ perspective: 1000 }}
    >
      <div
        className="relative"
        style={{ width: 260, height: 260, transformStyle: 'preserve-3d' }}
      >
        {/* Glow halo */}
        <motion.div
          className="absolute inset-0 -z-10 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(250,204,21,0.55) 0%, rgba(250,204,21,0) 60%)',
            filter: 'blur(20px)',
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity }}
        />

        {/* Box body */}
        <div
          className="absolute inset-x-0 bottom-0 rounded-md border-2 border-gold-400/70 shadow-glow-gold-lg"
          style={{
            height: 160,
            background:
              'linear-gradient(180deg,#1e2a5a 0%,#162447 50%,#0a0f1f 100%)',
            boxShadow:
              'inset 0 0 24px rgba(250,204,21,0.25), 0 12px 40px rgba(0,0,0,0.5)',
          }}
        >
          {/* Vertical gold ribbon */}
          <div
            className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2"
            style={{
              background:
                'linear-gradient(180deg,#fde68a,#facc15 40%,#ca8a04 100%)',
              boxShadow:
                '0 0 14px rgba(250,204,21,0.7), inset 0 0 8px rgba(255,255,255,0.4)',
            }}
          />
          {/* Inner shine */}
          <div
            className="pointer-events-none absolute inset-1 rounded-md"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 30%)',
            }}
          />
        </div>

        {/* Lid */}
        <motion.div
          className="absolute left-0 right-0 top-12 rounded-md border-2 border-gold-400/80"
          style={{
            height: 70,
            background:
              'linear-gradient(180deg,#1e2a5a 0%,#162447 70%,#0a0f1f 100%)',
            boxShadow:
              '0 6px 20px rgba(0,0,0,0.6), inset 0 0 12px rgba(250,204,21,0.3)',
            transformOrigin: 'bottom center',
          }}
          animate={
            isOpening
              ? { y: -120, rotate: -22, opacity: isOpen ? 0 : 1 }
              : { y: 0, rotate: 0 }
          }
          transition={{ duration: 0.9, ease: [0.6, -0.2, 0.3, 1.4] }}
        >
          {/* Horizontal ribbon */}
          <div
            className="absolute left-0 right-0 top-1/2 h-6 -translate-y-1/2"
            style={{
              background:
                'linear-gradient(180deg,#fde68a,#facc15 40%,#ca8a04 100%)',
              boxShadow: '0 0 12px rgba(250,204,21,0.6)',
            }}
          />
          {/* Bow */}
          <motion.div
            className="absolute left-1/2 -top-7 -translate-x-1/2"
            animate={
              isOpening
                ? { y: -120, opacity: 0, scale: 0.3, rotate: 180 }
                : { y: 0, opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <Bow />
          </motion.div>
          {/* Glowing mortarboard on top */}
          <motion.div
            className="absolute left-1/2 -top-14 -translate-x-1/2"
            animate={
              isOpening
                ? { y: -80, opacity: 0, rotate: 180, scale: 0.5 }
                : { y: [0, -4, 0], opacity: 1, rotate: 0, scale: 1 }
            }
            transition={
              isOpening
                ? { duration: 0.7 }
                : { duration: 2.6, ease: 'easeInOut', repeat: Infinity }
            }
          >
            <GradCap size={80} />
          </motion.div>
        </motion.div>

        {/* Untying ribbons that fly off on opening */}
        <AnimatePresence>
          {phase === 'opening' &&
            [-1, 1].map((dir) => (
              <motion.div
                key={dir}
                className="absolute left-1/2 top-1/2"
                style={{
                  width: 28,
                  height: 80,
                  background:
                    'linear-gradient(180deg,#fde68a,#facc15 40%,#ca8a04 100%)',
                  boxShadow: '0 0 12px rgba(250,204,21,0.7)',
                  transformOrigin: 'top center',
                }}
                initial={{ x: -14, y: -40, rotate: 0, opacity: 1 }}
                animate={{
                  x: dir * 200,
                  y: -200,
                  rotate: dir * 360,
                  opacity: 0,
                }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
            ))}
        </AnimatePresence>

        {/* Tap me hint */}
        {!isOpening && (
          <motion.div
            className="pointer-events-none absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-display uppercase tracking-[0.3em] text-gold-300"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            Tap to charge
          </motion.div>
        )}
      </div>
    </motion.button>
  );
}

function Bow() {
  return (
    <svg width="80" height="44" viewBox="0 0 80 44" aria-hidden="true">
      <defs>
        <linearGradient id="bow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
      </defs>
      <path
        d="M40 24 Q20 4 8 18 Q4 28 18 30 Q30 30 40 24 Z"
        fill="url(#bow)"
        stroke="#a16207"
        strokeWidth="1"
      />
      <path
        d="M40 24 Q60 4 72 18 Q76 28 62 30 Q50 30 40 24 Z"
        fill="url(#bow)"
        stroke="#a16207"
        strokeWidth="1"
      />
      <circle cx="40" cy="24" r="6" fill="url(#bow)" stroke="#a16207" />
    </svg>
  );
}
