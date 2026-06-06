import { motion } from 'framer-motion';

// Ring of 5 glowing orbs that fill up as the user "charges" the gift.
// `lit` = how many of them are currently active (0..total).
export default function MilestoneOrbs({ total = 5, lit = 0, radius = 220 }) {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ width: radius * 2, height: radius * 2 }}
    >
      {Array.from({ length: total }).map((_, i) => {
        // Distribute the orbs evenly around the circle, starting at the top.
        const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const isLit = i < lit;
        return (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ x, y }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.08, type: 'spring', stiffness: 200 }}
          >
            <motion.div
              className="relative h-7 w-7 rounded-full"
              animate={
                isLit
                  ? {
                      background: '#facc15',
                      boxShadow: '0 0 24px #facc15, 0 0 60px #ca8a04',
                      scale: [1, 1.3, 1],
                    }
                  : {
                      background: 'rgba(202,138,4,0.18)',
                      boxShadow: '0 0 6px rgba(202,138,4,0.4)',
                      scale: 1,
                    }
              }
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div
                className="absolute inset-1 rounded-full"
                style={{
                  background: isLit
                    ? 'radial-gradient(circle at 30% 30%, #fff3b0, #facc15 60%, #ca8a04 100%)'
                    : 'radial-gradient(circle at 30% 30%, rgba(253,230,138,0.3), rgba(202,138,4,0.15) 60%, transparent)',
                }}
              />
            </motion.div>
            {/* Spark trail when newly lit */}
            {isLit && (
              <motion.div
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1 }}
              >
                {[0, 1, 2, 3].map((s) => (
                  <motion.span
                    key={s}
                    className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-gold-300"
                    style={{ boxShadow: '0 0 6px #facc15' }}
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{
                      x: Math.cos((s / 4) * Math.PI * 2) * 40,
                      y: Math.sin((s / 4) * Math.PI * 2) * 40,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.8 }}
                  />
                ))}
              </motion.div>
            )}
          </motion.div>
        );
      })}
      {/* Connector ring */}
      <svg
        className="absolute left-0 top-0 h-full w-full"
        viewBox={`0 0 ${radius * 2} ${radius * 2}`}
      >
        <motion.circle
          cx={radius}
          cy={radius}
          r={radius}
          fill="none"
          stroke="#facc15"
          strokeWidth="1"
          strokeDasharray="4 8"
          opacity="0.3"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
          style={{ transformOrigin: `${radius}px ${radius}px` }}
        />
      </svg>
    </div>
  );
}
