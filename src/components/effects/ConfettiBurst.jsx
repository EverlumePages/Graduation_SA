import { motion } from 'framer-motion';
import { useMemo } from 'react';
import GradCap from '../icons/GradCap.jsx';

// A radial confetti explosion. Mixes square confetti, golden particles,
// and tiny grad caps. Self-unmounts via parent (use a key + state to retrigger).
// `originX/Y` are in CSS pixels relative to the bursting element; default
// covers full screen.
export default function ConfettiBurst({
  count = 70,
  spread = 520, // max px each piece travels
  durationMs = 2400,
  className = 'pointer-events-none fixed inset-0 z-[60] overflow-hidden',
  originX = '50%',
  originY = '50%',
  includeCaps = true,
}) {
  const pieces = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = spread * (0.4 + Math.random() * 0.6);
      const x = Math.cos(angle) * dist;
      const y = Math.sin(angle) * dist - 60; // bias slightly up
      const palette = [
        '#facc15',
        '#fde68a',
        '#ca8a04',
        '#10b981',
        '#cbd5e1',
        '#fff3b0',
        '#b45309',
      ];
      const type =
        includeCaps && i % 9 === 0 ? 'cap' : i % 11 === 0 ? 'diploma' : 'square';
      arr.push({
        id: i,
        x,
        y,
        rot: Math.random() * 720 - 360,
        color: palette[i % palette.length],
        size: 6 + Math.random() * 10,
        type,
        delay: Math.random() * 0.12,
      });
    }
    return arr;
  }, [count, spread, includeCaps]);

  return (
    <div className={className} aria-hidden="true">
      <div className="absolute" style={{ left: originX, top: originY }}>
        {pieces.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            style={{ left: 0, top: 0 }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
            animate={{
              x: p.x,
              y: p.y + 220, // gravity pull
              opacity: [1, 1, 0],
              rotate: p.rot,
              scale: [0.6, 1, 0.95],
            }}
            transition={{
              duration: durationMs / 1000,
              ease: [0.18, 0.7, 0.3, 1],
              delay: p.delay,
            }}
          >
            {p.type === 'square' && (
              <div
                style={{
                  width: p.size,
                  height: p.size * 0.5,
                  background: p.color,
                  borderRadius: 2,
                  boxShadow: `0 0 ${p.size}px ${p.color}80`,
                }}
              />
            )}
            {p.type === 'cap' && <GradCap size={p.size * 2.6} swing={false} />}
            {p.type === 'diploma' && (
              <div
                style={{
                  width: p.size * 2,
                  height: p.size * 0.8,
                  background:
                    'linear-gradient(90deg,#fff8e7 0%,#f1e3b6 100%)',
                  borderRadius: 2,
                  borderLeft: '3px solid #facc15',
                  borderRight: '3px solid #facc15',
                  boxShadow: '0 0 12px rgba(250,204,21,0.6)',
                }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
