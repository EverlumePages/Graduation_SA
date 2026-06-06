import { motion } from 'framer-motion';
import { useMemo } from 'react';
import GradCap from '../icons/GradCap.jsx';
import Diploma from '../icons/Diploma.jsx';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import useMousePosition from '../../hooks/useMousePosition.js';

// 6–10 grad caps (and a couple diplomas) tumbling at different depths,
// with subtle mouse parallax for that "alive world" feel.
export default function FloatingCapsLayer() {
  const reduced = usePrefersReducedMotion();
  const isMobile =
    typeof window !== 'undefined' && window.innerWidth < 640;
  const baseCount = isMobile ? 5 : 9;
  const count = reduced ? 3 : baseCount;
  const mouse = useMousePosition();

  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        depth: 0.4 + Math.random() * 0.8, // for parallax
        size: 30 + Math.random() * 60,
        dx: Math.random() * 80 - 40,
        dy: Math.random() * 80 - 40,
        rot: Math.random() * 360,
        dur: 14 + Math.random() * 14,
        delay: Math.random() * 5,
        kind: i % 4 === 0 ? 'diploma' : 'cap',
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {items.map((it) => (
        <motion.div
          key={it.id}
          className="absolute opacity-70"
          style={{
            left: `${it.x}%`,
            top: `${it.y}%`,
            x: mouse.x * 20 * it.depth,
            y: mouse.y * 14 * it.depth,
            filter: `blur(${(1 - it.depth) * 1.5}px)`,
          }}
          animate={{
            x: [0, it.dx, -it.dx * 0.7, 0],
            y: [0, it.dy, -it.dy * 0.7, 0],
            rotate: [it.rot, it.rot + 360],
          }}
          transition={{
            duration: it.dur,
            delay: it.delay,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        >
          {it.kind === 'cap' ? (
            <GradCap size={it.size} swing={false} goldStrength={it.depth} />
          ) : (
            <Diploma size={it.size} unrolled />
          )}
        </motion.div>
      ))}
    </div>
  );
}
