import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// A trail of golden sparkles that follow the mouse while hovering the parent.
// Mount inside any element with `relative` positioning.
export default function SparkleTrail({ active = true }) {
  const ref = useRef(null);
  const [sparks, setSparks] = useState([]);
  const idRef = useRef(0);

  useEffect(() => {
    if (!active) return;
    const el = ref.current?.parentElement;
    if (!el) return;
    const handler = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = idRef.current++;
      setSparks((s) => [...s.slice(-14), { id, x, y, t: Date.now() }]);
      setTimeout(() => {
        setSparks((s) => s.filter((sp) => sp.id !== id));
      }, 800);
    };
    el.addEventListener('mousemove', handler);
    return () => el.removeEventListener('mousemove', handler);
  }, [active]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      {sparks.map((s) => (
        <motion.div
          key={s.id}
          className="absolute"
          style={{ left: s.x, top: s.y }}
          initial={{ opacity: 1, scale: 0.4, rotate: 0 }}
          animate={{ opacity: 0, scale: 1.6, rotate: 180, y: -20 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <svg width="14" height="14" viewBox="-7 -7 14 14">
            <path
              d="M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4 Z"
              fill="#fff3b0"
              stroke="#facc15"
              strokeWidth="0.6"
              style={{ filter: 'drop-shadow(0 0 4px #facc15)' }}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
