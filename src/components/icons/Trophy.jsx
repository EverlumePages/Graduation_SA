import { motion } from 'framer-motion';

// Glowing achievement trophy. Spins gently and glints.
export default function Trophy({ size = 120, className = '' }) {
  return (
    <motion.svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 100 120"
      className={className}
      aria-hidden="true"
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
    >
      <defs>
        <linearGradient id="cupGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="40%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
        <radialGradient id="cupShine" cx="0.3" cy="0.3" r="0.8">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>

      {/* Handles */}
      <path
        d="M30 35 Q14 38 18 60 Q22 70 32 65"
        fill="none"
        stroke="url(#cupGrad)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M70 35 Q86 38 82 60 Q78 70 68 65"
        fill="none"
        stroke="url(#cupGrad)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Cup */}
      <path
        d="M28 22 L72 22 L66 70 Q50 80 34 70 Z"
        fill="url(#cupGrad)"
        stroke="#78350f"
        strokeWidth="1.5"
      />
      <ellipse cx="50" cy="22" rx="22" ry="4" fill="#a16207" />
      <ellipse cx="50" cy="22" rx="20" ry="3" fill="#fff3b0" />

      {/* Shine */}
      <path d="M36 28 L42 60 L38 60 L32 30 Z" fill="url(#cupShine)" />

      {/* Stem */}
      <rect x="44" y="76" width="12" height="14" fill="url(#baseGrad)" />

      {/* Base */}
      <rect x="30" y="90" width="40" height="8" rx="2" fill="url(#baseGrad)" stroke="#78350f" />
      <rect x="26" y="98" width="48" height="6" rx="2" fill="#78350f" />

      {/* Star on cup */}
      <g transform="translate(50 48)">
        <path
          d="M0 -10 L3 -3 L10 -3 L4.5 1.5 L7 9 L0 5 L-7 9 L-4.5 1.5 L-10 -3 L-3 -3 Z"
          fill="#fff"
          stroke="#a16207"
          strokeWidth="0.5"
        />
      </g>
    </motion.svg>
  );
}
