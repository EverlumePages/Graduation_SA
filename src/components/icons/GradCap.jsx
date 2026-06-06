import { motion } from 'framer-motion';

// Hero-quality mortarboard SVG. Sized purely by the parent (uses viewBox).
// `swing` toggles the tassel's pendulum animation.
export default function GradCap({
  size = 64,
  swing = true,
  goldStrength = 1,
  className = '',
  ...rest
}) {
  const gold = `rgba(250, 204, 21, ${0.85 * goldStrength})`;
  const goldDeep = `rgba(202, 138, 4, ${0.95 * goldStrength})`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <defs>
        <linearGradient id="capBoard" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#05080f" />
        </linearGradient>
        <linearGradient id="capBase" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2a5a" />
          <stop offset="100%" stopColor="#0a0f1f" />
        </linearGradient>
        <linearGradient id="capTrim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={gold} />
          <stop offset="50%" stopColor="#fff3b0" />
          <stop offset="100%" stopColor={goldDeep} />
        </linearGradient>
      </defs>

      {/* Inner cap base */}
      <path
        d="M30 52 Q50 46 70 52 L70 64 Q50 72 30 64 Z"
        fill="url(#capBase)"
        stroke={goldDeep}
        strokeWidth="1.2"
      />

      {/* Mortarboard (flat top) */}
      <polygon
        points="50,30 90,46 50,62 10,46"
        fill="url(#capBoard)"
        stroke={gold}
        strokeWidth="1.6"
      />
      {/* Mortarboard highlight */}
      <polygon
        points="50,30 90,46 50,50 10,46"
        fill="url(#capTrim)"
        opacity="0.18"
      />

      {/* Button on top */}
      <circle cx="50" cy="46" r="2.8" fill={gold} />
      <circle cx="50" cy="46" r="1.2" fill="#fff3b0" />

      {/* Tassel cord + tassel — wrapped in motion for a continuous swing */}
      <motion.g
        style={{ transformOrigin: '50px 46px' }}
        animate={swing ? { rotate: [-10, 10, -10] } : false}
        transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity }}
      >
        <path
          d="M50 46 Q58 60 64 70"
          stroke={gold}
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="64" cy="70" r="2.4" fill={gold} />
        <path
          d="M62 71 L60 80 M64 71 L64 81 M66 71 L68 80"
          stroke={goldDeep}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </motion.g>
    </svg>
  );
}
