import { motion } from 'framer-motion';

// Diploma scroll. `unrolled` morphs from a tight scroll to an open document.
export default function Diploma({ size = 64, unrolled = true, className = '' }) {
  return (
    <svg
      width={size}
      height={size * 0.7}
      viewBox="0 0 120 80"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff8e7" />
          <stop offset="100%" stopColor="#f1e3b6" />
        </linearGradient>
        <linearGradient id="ribbon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
        <linearGradient id="rollSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a16207" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
      </defs>

      {/* Open paper — fades + scales depending on unrolled */}
      <motion.g
        initial={false}
        animate={{ scaleX: unrolled ? 1 : 0.05, opacity: unrolled ? 1 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '60px 40px' }}
      >
        <rect x="22" y="14" width="76" height="52" rx="2" fill="url(#paper)" stroke="#a16207" />
        {/* Calligraphy lines */}
        <line x1="30" y1="24" x2="90" y2="24" stroke="#a16207" strokeWidth="1.5" opacity="0.55" />
        <line x1="34" y1="32" x2="86" y2="32" stroke="#a16207" strokeWidth="1" opacity="0.4" />
        <line x1="38" y1="40" x2="82" y2="40" stroke="#a16207" strokeWidth="1" opacity="0.4" />
        <line x1="36" y1="48" x2="84" y2="48" stroke="#a16207" strokeWidth="1" opacity="0.4" />
        {/* Wax seal */}
        <circle cx="40" cy="58" r="5" fill="#b91c1c" stroke="#facc15" strokeWidth="1" />
        {/* Signature swoop */}
        <path
          d="M52 58 q8 4 16 0 t10 -2"
          stroke="#a16207"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Left roll cap */}
      <rect x="14" y="10" width="10" height="60" rx="3" fill="url(#rollSide)" stroke="#a16207" />
      {/* Right roll cap */}
      <rect x="96" y="10" width="10" height="60" rx="3" fill="url(#rollSide)" stroke="#a16207" />

      {/* Ribbon */}
      <rect x="56" y="6" width="8" height="68" fill="url(#ribbon)" opacity="0.85" />
      <path d="M50 6 L60 14 L70 6 Z" fill="#a16207" />
    </svg>
  );
}
