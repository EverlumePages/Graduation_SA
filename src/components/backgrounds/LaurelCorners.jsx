import { motion } from 'framer-motion';
import Laurel from '../icons/Laurel.jsx';

// Two ornate laurel sprigs anchored in opposite corners of any page.
// They draw themselves in then idle with a subtle sway.
export default function LaurelCorners({ size = 160 }) {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute -left-6 -top-4 opacity-80"
        initial={{ opacity: 0, x: -40, rotate: -20 }}
        animate={{ opacity: 0.8, x: 0, rotate: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{ width: size, height: size }}
      >
        <motion.div
          animate={{ rotate: [-3, 3, -3] }}
          transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
        >
          <Laurel size={size} half animateIn />
        </motion.div>
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -right-6 -top-4 -scale-x-100 opacity-80"
        initial={{ opacity: 0, x: 40, rotate: 20 }}
        animate={{ opacity: 0.8, x: 0, rotate: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.15 }}
        style={{ width: size, height: size }}
      >
        <motion.div
          animate={{ rotate: [3, -3, 3] }}
          transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
        >
          <Laurel size={size} half animateIn />
        </motion.div>
      </motion.div>
    </>
  );
}
