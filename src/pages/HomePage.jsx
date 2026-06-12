import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import AnimatedHeading from '../components/ui/AnimatedHeading.jsx';
import MagicalButton from '../components/ui/MagicalButton.jsx';
import Mortarboard3D from '../components/icons/Mortarboard3D.jsx';
import Diploma from '../components/icons/Diploma.jsx';
import Tassel from '../components/icons/Tassel.jsx';
import LaurelCorners from '../components/backgrounds/LaurelCorners.jsx';
import ConfettiBurst from '../components/effects/ConfettiBurst.jsx';
import { GRADUATE_NAME } from '../config.js';

export default function HomePage() {
  const navigate = useNavigate();
  const [burstKey, setBurstKey] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  // Fire one big confetti burst on initial mount.
  useEffect(() => {
    setBurstKey((k) => k + 1);
  }, []);

  const handleEnter = () => {
    setBurstKey((k) => k + 1);
    setTransitioning(true);
    setTimeout(() => navigate('/gallery'), 650);
  };

  return (
    <PageTransition className="relative min-h-screen w-full overflow-hidden px-4 pb-32 pt-28 sm:pt-36">
      <LaurelCorners size={180} />

      {/* Initial-mount confetti */}
      <ConfettiBurst key={burstKey} count={90} spread={700} durationMs={2600} />

      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4 inline-flex items-center gap-3 rounded-full border border-gold-400/40 bg-navy-900/60 px-4 py-1.5 backdrop-blur-md"
        >
          <motion.span
            animate={{ rotate: [0, 14, -14, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-lg"
          >
            🎓
          </motion.span>
          <span className="font-display text-xs uppercase tracking-[0.32em] text-gold-300">
            Class of Legends
          </span>
          <motion.span
            animate={{ rotate: [0, -14, 14, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-lg"
          >
            ✨
          </motion.span>
        </motion.div>

        <AnimatedHeading
          text="Congratulations"
          className="text-3xl sm:text-7xl md:text-8xl"
        />
        <div className="mt-2">
          <AnimatedHeading
            text={`${GRADUATE_NAME}!`}
            className="text-6xl sm:text-8xl md:text-[7.5rem]"
            highlightWords={[GRADUATE_NAME]}
            delay={0.4}
          />
        </div>
        <div className="mt-2">
          <AnimatedHeading
            text="on Your Graduation"
            className="text-3xl sm:text-5xl md:text-6xl"
            delay={0.8}
          />
        </div>

        {/* 3D Mortarboard centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.1, type: 'spring', stiffness: 110, damping: 16 }}
          className="relative mt-12 flex h-[340px] w-full items-center justify-center sm:h-[420px]"
        >
          {/* Scale wrapper — shrinks orbit + cap on mobile to prevent overflow */}
          <div className="relative flex items-center justify-center max-sm:scale-[0.65]">
            {/* Orbiting diplomas around the cap */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 18 + i * 6,
                  ease: 'linear',
                  repeat: Infinity,
                }}
                style={{
                  width: 360 + i * 80,
                  height: 360 + i * 80,
                }}
              >
                <motion.div
                  className="absolute"
                  style={{
                    left: '50%',
                    top: 0,
                    transform: 'translateX(-50%)',
                  }}
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 18 + i * 6,
                    ease: 'linear',
                    repeat: Infinity,
                  }}
                >
                  <Diploma size={42 - i * 6} unrolled />
                </motion.div>
              </motion.div>
            ))}
            <Mortarboard3D size={300} />
            {/* Hanging tassel from the cap (decorative, below) */}
            <motion.div
              className="absolute"
              style={{ bottom: 30, left: 'calc(50% + 70px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
            >
              <Tassel size={28} />
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="mt-6 max-w-xl text-balance text-base text-silver/80 sm:text-lg"
        >
          The cap is in the air, the diploma is in hand — and a whole magical celebration
          is waiting for you on the other side of this button.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9 }}
          className="mt-10"
        >
          <MagicalButton size="xl" onClick={handleEnter}>
            Enter the Celebration
          </MagicalButton>
        </motion.div>

        {/* Tiny hint to scroll explore */}
        <motion.div
          className="mt-12 text-xs uppercase tracking-[0.4em] text-gold-300/70"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Use the nav to explore ↑
        </motion.div>
      </div>

      {/* Extra burst at transition */}
      {transitioning && (
        <ConfettiBurst count={130} spread={900} durationMs={1200} />
      )}
    </PageTransition>
  );
}
