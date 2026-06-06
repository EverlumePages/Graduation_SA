import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import Tassel from './icons/Tassel.jsx';
import GradCap from './icons/GradCap.jsx';
import SparkleTrail from './effects/SparkleTrail.jsx';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/message', label: 'Message' },
  { to: '/surprise', label: 'Surprise' },
  { to: '/finale', label: 'Finale' },
];

export default function MagicalNavbar() {
  const { pathname } = useLocation();
  const [tossKey, setTossKey] = useState(0);

  // Trigger a tiny cap-toss whenever the active route changes.
  useEffect(() => {
    setTossKey((k) => k + 1);
  }, [pathname]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, type: 'spring', stiffness: 140, damping: 18 }}
      className={clsx(
        'fixed z-50 left-1/2 -translate-x-1/2',
        // top on desktop, bottom on mobile
        'top-4 sm:top-6',
        'max-sm:top-auto max-sm:bottom-4'
      )}
    >
      <div
        className={clsx(
          'flex items-center gap-1 sm:gap-2 rounded-full',
          'border border-gold-400/30 bg-navy-900/70 backdrop-blur-xl',
          'px-2 py-1.5 sm:px-3 sm:py-2',
          'shadow-glow-gold'
        )}
      >
        {LINKS.map((link) => {
          const isActive =
            link.to === '/'
              ? pathname === '/'
              : pathname.startsWith(link.to);
          return (
            <NavLink key={link.to} to={link.to} className="relative">
              {({ isActive: navActive }) => {
                const active = navActive || isActive;
                return (
                  <motion.div
                    className={clsx(
                      'relative isolate overflow-visible',
                      'px-3 sm:px-4 py-2 rounded-full',
                      'text-[11px] sm:text-sm font-display tracking-[0.18em] uppercase',
                      'transition-colors',
                      active
                        ? 'text-navy-900'
                        : 'text-gold-300 hover:text-white'
                    )}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    {/* Active pill */}
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-gold-gradient shadow-glow-gold"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                    {/* Hover sparkle trail */}
                    <SparkleTrail active={!active} />
                    {/* Active swinging tassel */}
                    {active && (
                      <span className="pointer-events-none absolute -top-3 right-2 hidden sm:block">
                        <Tassel size={18} color="#7c2d12" />
                      </span>
                    )}
                    {/* Tiny cap toss on route activation */}
                    <AnimatePresence>
                      {active && (
                        <motion.span
                          key={tossKey}
                          className="pointer-events-none absolute left-1/2 -top-6 -translate-x-1/2"
                          initial={{ y: 0, opacity: 0, scale: 0.4, rotate: 0 }}
                          animate={{ y: -28, opacity: [0, 1, 0], scale: 1, rotate: 360 }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                        >
                          <GradCap size={22} swing={false} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              }}
            </NavLink>
          );
        })}
      </div>
    </motion.nav>
  );
}
