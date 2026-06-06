import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';

// 3D-tilt wrapper. Children get a parallax glare overlay and depth.
// Pass `glow` to enable a glowing border on hover.
export default function TiltCard({
  children,
  className = '',
  maxTilt = 14,
  glow = true,
  onPointer, // optional callback (e) when pointer moves over — used for sparkle emission
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotY = useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const sRotX = useSpring(rotX, { stiffness: 240, damping: 18 });
  const sRotY = useSpring(rotY, { stiffness: 240, damping: 18 });
  const glareX = useTransform(x, [-0.5, 0.5], ['20%', '80%']);
  const glareY = useTransform(y, [-0.5, 0.5], ['20%', '80%']);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(nx);
    y.set(ny);
    onPointer?.(e, { nx, ny });
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: sRotX,
        rotateY: sRotY,
        transformStyle: 'preserve-3d',
        perspective: 1200,
      }}
      whileHover={glow ? { boxShadow: '0 0 60px rgba(250,204,21,0.45)' } : undefined}
      transition={{ duration: 0.3 }}
      className={`relative ${className}`}
    >
      <div style={{ transform: 'translateZ(40px)' }}>{children}</div>
      {/* Parallax glare */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background: `radial-gradient(circle at var(--gx) var(--gy), rgba(255,243,176,0.35) 0%, rgba(255,255,255,0) 50%)`,
          ['--gx']: glareX,
          ['--gy']: glareY,
        }}
      />
    </motion.div>
  );
}
