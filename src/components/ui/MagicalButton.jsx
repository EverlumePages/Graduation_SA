import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useState } from 'react';

// The one and only button used across the site. Gold gradient, shimmer sweep,
// click ripple, hover lift + glow, optional `tone` switch for emerald accent.
export default function MagicalButton({
  children,
  onClick,
  tone = 'gold', // 'gold' | 'emerald'
  size = 'lg', // 'md' | 'lg' | 'xl'
  className = '',
  ...rest
}) {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    setRipples((r) => [...r, { id, x, y }]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 800);
    onClick?.(e);
  };

  const sizes = {
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
    xl: 'px-12 py-5 text-xl',
  };

  const toneBg =
    tone === 'emerald'
      ? 'linear-gradient(135deg,#10b981 0%,#059669 50%,#065f46 100%)'
      : 'linear-gradient(135deg,#fde68a 0%,#facc15 35%,#ca8a04 65%,#fde68a 100%)';

  const toneGlow =
    tone === 'emerald'
      ? '0 0 24px rgba(16,185,129,0.55), 0 8px 28px rgba(5,150,105,0.45)'
      : '0 0 28px rgba(250,204,21,0.55), 0 10px 36px rgba(202,138,4,0.45)';

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.06, y: -3 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      className={clsx(
        'relative overflow-hidden rounded-full font-display font-bold uppercase tracking-[0.16em]',
        'text-navy-900 select-none',
        'border border-gold-300/60',
        sizes[size],
        className
      )}
      style={{
        background: toneBg,
        backgroundSize: '200% 200%',
        boxShadow: toneGlow,
      }}
      {...rest}
    >
      {/* Animated shimmer sweep across the surface */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(120deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 70%)',
          mixBlendMode: 'screen',
        }}
        animate={{ x: ['-130%', '130%'] }}
        transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity }}
      />
      {/* Click ripples */}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/55"
          style={{ left: r.x, top: r.y }}
          initial={{ width: 0, height: 0, opacity: 0.6, x: 0, y: 0 }}
          animate={{ width: 320, height: 320, opacity: 0, x: -160, y: -160 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      ))}
      <span className="relative z-10 drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">
        {children}
      </span>
    </motion.button>
  );
}
