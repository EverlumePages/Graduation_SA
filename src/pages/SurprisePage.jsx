import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition.jsx';
import AnimatedHeading from '../components/ui/AnimatedHeading.jsx';
import MagicalButton from '../components/ui/MagicalButton.jsx';
import ShimmerText from '../components/ui/ShimmerText.jsx';
import AchievementGiftBox from '../components/gift/AchievementGiftBox.jsx';
import MilestoneOrbs from '../components/gift/MilestoneOrbs.jsx';
import ConfettiBurst from '../components/effects/ConfettiBurst.jsx';
import Fireworks from '../components/effects/Fireworks.jsx';
import Trophy from '../components/icons/Trophy.jsx';
import LaurelCorners from '../components/backgrounds/LaurelCorners.jsx';
import { SURPRISE_REVEAL } from '../config.js';

const TOTAL_CHARGES = 5;

export default function SurprisePage() {
  const navigate = useNavigate();
  const [charge, setCharge] = useState(0);
  const [phase, setPhase] = useState('closed'); // 'closed' | 'charging' | 'opening' | 'open'
  const [burstKey, setBurstKey] = useState(0);
  const [fireKey, setFireKey] = useState(0);

  const handleClick = useCallback(() => {
    if (phase === 'opening' || phase === 'open') return;
    const next = charge + 1;
    setCharge(next);
    setPhase('charging');
    // small click confetti
    setBurstKey((k) => k + 1);
    if (next >= TOTAL_CHARGES) {
      setTimeout(() => {
        setPhase('opening');
      }, 350);
    }
  }, [charge, phase]);

  // After "opening" animation completes, switch to "open" + fire the big burst.
  useEffect(() => {
    if (phase !== 'opening') return;
    const t = setTimeout(() => {
      setPhase('open');
      setBurstKey((k) => k + 1);
      setFireKey((k) => k + 1);
    }, 900);
    return () => clearTimeout(t);
  }, [phase]);

  const reset = () => {
    setCharge(0);
    setPhase('closed');
  };

  return (
    <PageTransition className="relative min-h-screen w-full overflow-hidden px-4 pb-32 pt-28 sm:pt-36">
      <LaurelCorners size={150} />

      {/* Black-out backdrop pulled in to focus attention */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(5,8,15,0.85) 0%, rgba(5,8,15,0.5) 50%, transparent 100%)',
        }}
        animate={{ opacity: phase === 'open' ? 0.3 : 0.85 }}
        transition={{ duration: 0.6 }}
      />

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <AnimatedHeading
          text="An Achievement Awaits"
          className="text-4xl sm:text-6xl"
          highlightWords={['Achievement']}
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 max-w-md text-balance text-sm text-silver/70 sm:text-base"
        >
          {phase === 'open'
            ? 'You unlocked it. Your reward is right here.'
            : `Tap the gift ${TOTAL_CHARGES} times to charge the magic.`}
        </motion.p>

        {/* Centerpiece */}
        <div className="relative mt-16 flex h-[520px] w-full items-center justify-center sm:h-[560px]">
          {phase !== 'open' && (
            <MilestoneOrbs total={TOTAL_CHARGES} lit={charge} radius={210} />
          )}
          <div className="relative">
            <AnimatePresence mode="wait">
              {phase !== 'open' ? (
                <motion.div
                  key="box"
                  initial={{ opacity: 0, scale: 0.4, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.6, rotate: 12 }}
                  transition={{ type: 'spring', stiffness: 140, damping: 16 }}
                >
                  <AchievementGiftBox phase={phase} onClick={handleClick} />
                </motion.div>
              ) : (
                <motion.div
                  key="reveal"
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.2,
                    type: 'spring',
                    stiffness: 100,
                    damping: 14,
                  }}
                  className="flex flex-col items-center"
                >
                  {/* Glowing trophy rising up */}
                  <motion.div
                    initial={{ y: 120, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.3,
                      type: 'spring',
                      stiffness: 80,
                      damping: 14,
                    }}
                    className="relative"
                  >
                    {/* Trophy glow */}
                    <motion.div
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(250,204,21,0.6) 0%, rgba(250,204,21,0) 60%)',
                        filter: 'blur(20px)',
                      }}
                      animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2.4, repeat: Infinity }}
                    />
                    <Trophy size={180} />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Charge progress hint */}
        {phase !== 'open' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-4 font-display text-xs uppercase tracking-[0.36em] text-gold-300/80"
          >
            Charge {charge} / {TOTAL_CHARGES}
          </motion.div>
        )}

        {/* Reveal content */}
        <AnimatePresence>
          {phase === 'open' && (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 flex flex-col items-center"
            >
              <h2 className="font-display text-3xl sm:text-4xl">
                <ShimmerText>{SURPRISE_REVEAL.headline}</ShimmerText>
              </h2>
              <p className="mt-4 max-w-xl text-base text-silver/85 sm:text-lg">
                {SURPRISE_REVEAL.body}
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <MagicalButton onClick={() => navigate('/finale')}>
                  {SURPRISE_REVEAL.cta}
                </MagicalButton>
                <MagicalButton tone="emerald" size="md" onClick={reset}>
                  Play Again
                </MagicalButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* On-click small burst */}
      <AnimatePresence>
        {burstKey > 0 && (
          <ConfettiBurst
            key={`b-${burstKey}`}
            count={phase === 'open' ? 160 : 35}
            spread={phase === 'open' ? 900 : 320}
            durationMs={phase === 'open' ? 3000 : 1100}
          />
        )}
      </AnimatePresence>
      {/* Big fireworks on reveal */}
      {phase === 'open' && (
        <Fireworks key={`f-${fireKey}`} bursts={5} />
      )}
    </PageTransition>
  );
}
