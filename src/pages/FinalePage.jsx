import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import AnimatedHeading from '../components/ui/AnimatedHeading.jsx';
import MagicalButton from '../components/ui/MagicalButton.jsx';
import CapTossExplosion from '../components/effects/CapTossExplosion.jsx';
import LaurelCorners from '../components/backgrounds/LaurelCorners.jsx';
import GradCap from '../components/icons/GradCap.jsx';
import { FINALE_MESSAGE } from '../config.js';

export default function FinalePage() {
  const [tossKey, setTossKey] = useState(0);
  const [tossed, setTossed] = useState(false);

  const handleToss = () => {
    setTossKey((k) => k + 1);
    setTossed(true);
  };

  return (
    <PageTransition className="relative min-h-screen w-full overflow-hidden px-4 pb-32 pt-28 sm:pt-36">
      <LaurelCorners size={160} />

      {/* Floating lanterns drifting upward */}
      <FloatingLanterns />

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <AnimatedHeading
          text={FINALE_MESSAGE.big}
          className="text-5xl sm:text-7xl"
          highlightWords={[FINALE_MESSAGE.big.split(' ').slice(-1)[0]]}
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 max-w-xl text-base text-silver/85 sm:text-lg"
        >
          {FINALE_MESSAGE.small}
        </motion.p>

        {/* Pulsing toss button */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            delay: 0.9,
            type: 'spring',
            stiffness: 130,
            damping: 16,
          }}
          className="mt-12"
        >
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
          >
            <MagicalButton size="xl" onClick={handleToss}>
              🎓 Toss Your Cap!
            </MagicalButton>
          </motion.div>
          <motion.div
            className="mt-4 font-display text-xs uppercase tracking-[0.36em] text-gold-300/80"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Tap as many times as you want
          </motion.div>
        </motion.div>

        {/* Big drawn-in laurel flourish after first toss */}
        <AnimatePresence>
          {tossed && (
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.6 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.6,
                type: 'spring',
                stiffness: 100,
                damping: 18,
              }}
              className="mt-16 flex w-full max-w-md justify-center"
            >
              <DrawnLaurel />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Closing signoff */}
        <AnimatePresence>
          {tossed && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-10 flex flex-col items-center"
            >
              <p className="font-display text-2xl text-shimmer sm:text-3xl">
                You earned this. Every bit of it.
              </p>
              <p className="mt-3 text-sm text-silver/70 sm:text-base">
                {FINALE_MESSAGE.signoff}
              </p>
              <motion.div
                className="mt-6"
                animate={{ y: [0, -10, 0], rotate: [-6, 6, -6] }}
                transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity }}
              >
                <GradCap size={64} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Replayable full-screen cap toss takeover */}
      <AnimatePresence>
        {tossKey > 0 && <CapTossExplosion key={tossKey} capCount={80} />}
      </AnimatePresence>
    </PageTransition>
  );
}

// Cluster of floating lanterns drifting up the screen.
function FloatingLanterns() {
  const lanterns = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    x: 8 + Math.random() * 84,
    delay: i * 0.6,
    dur: 14 + Math.random() * 8,
    size: 24 + Math.random() * 24,
  }));
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {lanterns.map((l) => (
        <motion.div
          key={l.id}
          className="absolute"
          style={{ left: `${l.x}%`, bottom: '-80px' }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: -window.innerHeight - 200,
            opacity: [0, 0.9, 0.9, 0],
            x: [0, 20, -20, 0],
          }}
          transition={{
            duration: l.dur,
            delay: l.delay,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          <div
            className="rounded-md border border-gold-400/80"
            style={{
              width: l.size,
              height: l.size * 1.3,
              background:
                'radial-gradient(circle at 50% 30%, #fff3b0 0%, #facc15 50%, #b45309 100%)',
              boxShadow: '0 0 24px rgba(250,204,21,0.85)',
            }}
          />
          <div
            className="mx-auto h-3 w-1"
            style={{ background: '#facc15', opacity: 0.6 }}
          />
        </motion.div>
      ))}
    </div>
  );
}

// SVG laurel that draws itself in via stroke-dashoffset on mount.
function DrawnLaurel() {
  return (
    <svg viewBox="0 0 320 120" className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id="laurelStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
      </defs>
      <motion.path
        d="M20 100 Q60 20 160 18 Q260 20 300 100"
        fill="none"
        stroke="url(#laurelStroke)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        style={{ filter: 'drop-shadow(0 0 8px #facc15)' }}
      />
      {/* Leaves along the curve */}
      {Array.from({ length: 14 }).map((_, i) => {
        const t = i / 13;
        const x = 20 + t * 280;
        const yArc = 100 - 82 * Math.sin(Math.PI * t);
        return (
          <motion.ellipse
            key={i}
            cx={x}
            cy={yArc}
            rx={5}
            ry={11}
            transform={`rotate(${(t - 0.5) * 120} ${x} ${yArc})`}
            fill="url(#laurelStroke)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + i * 0.05, duration: 0.4 }}
          />
        );
      })}
      {/* Center binding gem */}
      <motion.circle
        cx="160"
        cy="20"
        r="6"
        fill="#facc15"
        stroke="#a16207"
        strokeWidth="1.4"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.4, type: 'spring', stiffness: 200 }}
        style={{ filter: 'drop-shadow(0 0 6px #facc15)' }}
      />
    </svg>
  );
}
