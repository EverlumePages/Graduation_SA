import { motion } from 'framer-motion';

// Standalone swinging tassel — used hanging from frames, nav active state, etc.
export default function Tassel({ size = 36, color = '#facc15', className = '' }) {
  return (
    <motion.svg
      width={size}
      height={size * 1.6}
      viewBox="0 0 30 50"
      className={className}
      aria-hidden="true"
      style={{ transformOrigin: '15px 2px' }}
      animate={{ rotate: [-10, 10, -10] }}
      transition={{ duration: 2.6, ease: 'easeInOut', repeat: Infinity }}
    >
      <defs>
        <linearGradient id="tasselCord" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
      </defs>
      {/* Cord */}
      <path
        d="M15 0 Q15 14 15 22"
        stroke="url(#tasselCord)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Bead */}
      <circle cx="15" cy="24" r="4" fill={color} stroke="#a16207" strokeWidth="0.8" />
      {/* Strands */}
      {[-6, -3, 0, 3, 6].map((dx, i) => (
        <line
          key={i}
          x1={15 + dx}
          y1="28"
          x2={15 + dx * 1.4}
          y2="46"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ))}
      <path
        d="M9 46 Q15 50 21 46"
        stroke="#a16207"
        strokeWidth="0.8"
        fill="none"
      />
    </motion.svg>
  );
}
