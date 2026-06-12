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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setTossKey((k) => k + 1);
  }, [pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const activeLink =
    LINKS.find((link) =>
      link.to === '/' ? pathname === '/' : pathname.startsWith(link.to)
    ) || LINKS[0];

  return (
    <>
      {/* ── Desktop nav (sm and above) — unchanged ── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 140, damping: 18 }}
        className="hidden sm:block fixed z-50 left-1/2 -translate-x-1/2 top-6"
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

      {/* ── Mobile nav (below sm) ── */}

      {/* Invisible backdrop — closes menu on outside tap */}
      {menuOpen && (
        <div
          className="sm:hidden fixed inset-0 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="sm:hidden fixed z-50 top-4 left-1/2 -translate-x-1/2">
        {/* Slide-down menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className={clsx(
                'absolute top-full mt-3 left-1/2 -translate-x-1/2',
                'flex flex-col gap-1 rounded-2xl',
                'border border-gold-400/30 bg-navy-900/95 backdrop-blur-xl',
                'px-3 py-3',
                'shadow-glow-gold',
                'min-w-[200px]'
              )}
            >
              {LINKS.map((link) => {
                const isActive =
                  link.to === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.to);
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                  >
                    {({ isActive: navActive }) => {
                      const active = navActive || isActive;
                      return (
                        <motion.div
                          className={clsx(
                            'relative isolate overflow-visible',
                            'px-4 py-2.5 rounded-full text-center',
                            'text-sm font-display tracking-[0.18em] uppercase',
                            'transition-colors',
                            active ? 'text-navy-900' : 'text-gold-300'
                          )}
                          whileTap={{ scale: 0.94 }}
                        >
                          {active && (
                            <motion.span
                              layoutId="mobile-nav-pill"
                              className="absolute inset-0 -z-10 rounded-full bg-gold-gradient shadow-glow-gold"
                              transition={{
                                type: 'spring',
                                stiffness: 360,
                                damping: 30,
                              }}
                            />
                          )}
                          {link.label}
                        </motion.div>
                      );
                    }}
                  </NavLink>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Trigger pill */}
        <motion.button
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 140, damping: 18 }}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          className={clsx(
            'flex items-center gap-3 rounded-full',
            'border border-gold-400/30 bg-navy-900/70 backdrop-blur-xl',
            'px-4 py-2',
            'shadow-glow-gold cursor-pointer'
          )}
        >
          <GradCap size={16} swing={false} />
          <span className="font-display text-xs uppercase tracking-[0.18em] text-gold-300">
            {activeLink.label}
          </span>
          <motion.span
            animate={{ rotate: menuOpen ? 135 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-gold-300"
          >
            {menuOpen ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gold-300">
                <line x1="3" y1="3" x2="13" y2="13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="13" y1="3" x2="3" y2="13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gold-300">
                <line x1="2" y1="4.5" x2="14" y2="4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="2" y1="11.5" x2="14" y2="11.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
          </motion.span>
        </motion.button>
      </div>
    </>
  );
}
