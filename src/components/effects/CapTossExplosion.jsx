import { motion } from 'framer-motion';
import { useMemo } from 'react';
import GradCap from '../icons/GradCap.jsx';
import ConfettiBurst from './ConfettiBurst.jsx';
import Fireworks from './Fireworks.jsx';

// Full-screen finale takeover: ~80 caps flying in arcs from the bottom,
// dense confetti, multiple fireworks bursts.
export default function CapTossExplosion({ capCount = 80 }) {
  const caps = useMemo(() => {
    return Array.from({ length: capCount }).map((_, i) => {
      const startX = Math.random() * 100; // vw
      const targetX = startX + (Math.random() * 30 - 15);
      const targetY = -(60 + Math.random() * 40); // up into negative vh
      const peakY = targetY - 20;
      return {
        id: i,
        size: 30 + Math.random() * 60,
        startX,
        peakX: (startX + targetX) / 2,
        targetX,
        targetY,
        peakY,
        delay: Math.random() * 0.6,
        rot: Math.random() * 720 - 360,
        dur: 2.2 + Math.random() * 1.4,
      };
    });
  }, [capCount]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
      aria-hidden="true"
    >
      {/* Golden vignette flash */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(250,204,21,0.35) 0%, rgba(10,15,31,0) 60%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.6, 0] }}
        transition={{ duration: 3, ease: 'easeOut' }}
      />

      {/* Confetti */}
      <ConfettiBurst
        count={140}
        spread={900}
        durationMs={3200}
        originX="50%"
        originY="50%"
        className="pointer-events-none absolute inset-0"
      />

      {/* Layered fireworks at staggered times */}
      <Fireworks bursts={2} className="pointer-events-none absolute inset-0" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Fireworks bursts={3} className="pointer-events-none absolute inset-0" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <Fireworks bursts={2} className="pointer-events-none absolute inset-0" />
      </motion.div>

      {/* Cap rain — tossed up from the bottom */}
      {caps.map((c) => (
        <motion.div
          key={c.id}
          className="absolute"
          style={{ left: `${c.startX}vw`, top: '100vh' }}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 0 }}
          animate={{
            x: [`0vw`, `${(c.peakX - c.startX)}vw`, `${(c.targetX - c.startX)}vw`],
            y: [`0vh`, `${c.peakY}vh`, `${c.targetY}vh`],
            rotate: c.rot,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: c.dur,
            delay: c.delay,
            ease: [0.2, 0.7, 0.3, 1],
            times: [0, 0.5, 1],
          }}
        >
          <GradCap size={c.size} swing={false} />
        </motion.div>
      ))}
    </div>
  );
}
