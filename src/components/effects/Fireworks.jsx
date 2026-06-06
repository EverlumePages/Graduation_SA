import { motion } from 'framer-motion';
import { useMemo } from 'react';

// Radial firework burst at a given fractional position. Triggers via a `seed`
// key so the parent can replay it.
export default function Fireworks({
  bursts = 3,
  className = 'pointer-events-none fixed inset-0 z-[55] overflow-hidden',
}) {
  const burstList = useMemo(() => {
    const colors = ['#facc15', '#fde68a', '#10b981', '#cbd5e1', '#fff3b0'];
    return Array.from({ length: bursts }).map((_, i) => ({
      id: i,
      cx: 15 + Math.random() * 70, // vw
      cy: 15 + Math.random() * 55, // vh
      delay: i * 0.45 + Math.random() * 0.3,
      color: colors[i % colors.length],
      petals: 18 + Math.floor(Math.random() * 8),
    }));
  }, [bursts]);

  return (
    <div className={className} aria-hidden="true">
      {burstList.map((b) => (
        <div
          key={b.id}
          className="absolute"
          style={{ left: `${b.cx}vw`, top: `${b.cy}vh` }}
        >
          {/* Initial flash */}
          <motion.div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: 14,
              height: 14,
              background: b.color,
              boxShadow: `0 0 60px ${b.color}`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 4, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, delay: b.delay, ease: 'easeOut' }}
          />
          {/* Petals */}
          {Array.from({ length: b.petals }).map((_, j) => {
            const angle = (j / b.petals) * Math.PI * 2;
            const dist = 140 + Math.random() * 80;
            return (
              <motion.div
                key={j}
                className="absolute rounded-full"
                style={{
                  width: 5,
                  height: 5,
                  background: b.color,
                  boxShadow: `0 0 10px ${b.color}`,
                  left: 0,
                  top: 0,
                }}
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{
                  x: Math.cos(angle) * dist,
                  y: Math.sin(angle) * dist + 40,
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.6,
                  delay: b.delay + 0.05,
                  ease: [0.2, 0.6, 0.3, 1],
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
