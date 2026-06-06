import { motion } from 'framer-motion';

// Symmetrical laurel wreath (or single sprig via `half`). Leaves stagger-in
// when `animateIn` is true.
export default function Laurel({
  size = 120,
  half = false, // when true, only the right sprig
  animateIn = true,
  className = '',
}) {
  const leaves = [
    // {cx, cy, rx, ry, rotate}
    { cx: 60, cy: 75, rx: 6, ry: 12, rot: -30 },
    { cx: 50, cy: 60, rx: 6, ry: 12, rot: -45 },
    { cx: 44, cy: 44, rx: 6, ry: 12, rot: -60 },
    { cx: 42, cy: 28, rx: 6, ry: 12, rot: -75 },
    { cx: 46, cy: 14, rx: 5, ry: 10, rot: -90 },
  ];

  const renderSide = (side) =>
    leaves.map((l, i) => {
      const cx = side === 'left' ? 100 - l.cx : l.cx;
      const rot = side === 'left' ? -l.rot : l.rot;
      return (
        <motion.ellipse
          key={`${side}-${i}`}
          cx={cx}
          cy={l.cy}
          rx={l.rx}
          ry={l.ry}
          transform={`rotate(${rot} ${cx} ${l.cy})`}
          fill="url(#leafGrad)"
          stroke="#16a34a"
          strokeWidth="0.6"
          initial={animateIn ? { opacity: 0, scale: 0.4 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.05 * i + (side === 'left' ? 0.25 : 0),
            ease: 'easeOut',
          }}
        />
      );
    });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="60%" stopColor="#059669" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
      </defs>

      {/* Right sprig (always shown) */}
      {renderSide('right')}
      {/* Left sprig (mirrored) */}
      {!half && renderSide('left')}

      {/* Center binding */}
      {!half && (
        <motion.circle
          cx="50"
          cy="85"
          r="3"
          fill="#facc15"
          stroke="#a16207"
          strokeWidth="0.8"
          initial={animateIn ? { scale: 0 } : false}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 220 }}
        />
      )}
    </svg>
  );
}
