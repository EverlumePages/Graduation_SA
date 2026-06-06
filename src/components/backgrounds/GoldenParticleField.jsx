import { motion } from 'framer-motion';
import { useMemo } from 'react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';

// Drifting golden motes that orbit lazily across the viewport.
export default function GoldenParticleField() {
  const reduced = usePrefersReducedMotion();
  const isMobile =
    typeof window !== 'undefined' && window.innerWidth < 640;
  const baseCount = isMobile ? 18 : 40;
  const count = reduced ? Math.floor(baseCount / 2) : baseCount;

  const motes = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 6,
        dx: Math.random() * 60 - 30,
        dy: Math.random() * 60 - 30,
        dur: 8 + Math.random() * 12,
        delay: Math.random() * 4,
        hue: Math.random() > 0.3 ? '#facc15' : '#fde68a',
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      {motes.map((m) => (
        <motion.span
          key={m.id}
          className="absolute rounded-full"
          style={{
            left: `${m.x}%`,
            top: `${m.y}%`,
            width: m.size,
            height: m.size,
            background: m.hue,
            boxShadow: `0 0 ${m.size * 3}px ${m.hue}`,
          }}
          animate={{
            x: [0, m.dx, -m.dx * 0.6, 0],
            y: [0, m.dy, -m.dy * 0.6, 0],
            opacity: [0.2, 0.95, 0.5, 0.2],
            scale: [0.8, 1.2, 0.9, 0.8],
          }}
          transition={{
            duration: m.dur,
            delay: m.delay,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}
