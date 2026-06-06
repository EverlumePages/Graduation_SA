import { motion } from 'framer-motion';
import { useMemo } from 'react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';

// Deep-space backdrop: navy radial gradient + slow drifting twinkly stars.
export default function StarFieldBackdrop() {
  const reduced = usePrefersReducedMotion();
  const count = reduced ? 35 : 90;

  const stars = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.4,
        delay: Math.random() * 4,
        dur: 2.4 + Math.random() * 3,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-navy-radial">
      {stars.map((s) => (
        <motion.span
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            boxShadow: `0 0 ${s.size * 4}px rgba(255,255,255,0.8)`,
          }}
          animate={{ opacity: [0.15, 1, 0.15] }}
          transition={{
            duration: s.dur,
            delay: s.delay,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
      ))}
      {/* Subtle nebula wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 20% 30%, rgba(16,185,129,0.08) 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(250,204,21,0.08) 0%, transparent 55%)',
        }}
      />
    </div>
  );
}
