import { motion } from 'framer-motion';

// Inline word with a hand-drawn-feel gold underline and 3 tiny twinkling stars
// dancing along it.
export default function SparkleUnderline({ children }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10 font-semibold text-gold-300">{children}</span>
      <motion.svg
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
        className="absolute -bottom-1 left-0 h-3 w-full"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <motion.path
          d="M2 8 Q 25 2 50 6 T 98 4"
          fill="none"
          stroke="#facc15"
          strokeWidth="2.4"
          strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 0 4px #facc15)' }}
        />
      </motion.svg>
      {[15, 50, 85].map((cx, i) => (
        <motion.span
          key={i}
          className="absolute -bottom-2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold-300"
          style={{
            left: `${cx}%`,
            boxShadow: '0 0 8px #facc15',
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.4] }}
          transition={{
            duration: 1.6,
            ease: 'easeInOut',
            repeat: Infinity,
            delay: i * 0.4,
          }}
        />
      ))}
    </span>
  );
}
