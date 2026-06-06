import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

// Per-route entrance/exit. Variant chosen by route so every nav feels distinct.
const variants = {
  '/': {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.04 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  '/gallery': {
    // diploma-unroll wipe: scale on X then settle
    initial: { opacity: 0, scaleX: 0.05, filter: 'blur(8px)' },
    animate: { opacity: 1, scaleX: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, scaleX: 0.05, filter: 'blur(8px)' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
  '/message': {
    // flying-cap slide in from above
    initial: { opacity: 0, y: -80, rotate: -6 },
    animate: { opacity: 1, y: 0, rotate: 0 },
    exit: { opacity: 0, y: 80, rotate: 6 },
    transition: { type: 'spring', stiffness: 120, damping: 18 },
  },
  '/surprise': {
    // scale + golden flash
    initial: { opacity: 0, scale: 0.5, filter: 'brightness(2) blur(6px)' },
    animate: { opacity: 1, scale: 1, filter: 'brightness(1) blur(0px)' },
    exit: { opacity: 0, scale: 1.2, filter: 'brightness(2) blur(6px)' },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
  '/finale': {
    // golden flash + fade
    initial: { opacity: 0, y: 40, filter: 'brightness(3)' },
    animate: { opacity: 1, y: 0, filter: 'brightness(1)' },
    exit: { opacity: 0, y: -40, filter: 'brightness(3)' },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function PageTransition({ children, className = '' }) {
  const { pathname } = useLocation();
  const v = variants[pathname] || variants['/'];
  return (
    <motion.div
      initial={v.initial}
      animate={v.animate}
      exit={v.exit}
      transition={v.transition}
      className={className}
      style={{ transformOrigin: 'center center' }}
    >
      {children}
    </motion.div>
  );
}
