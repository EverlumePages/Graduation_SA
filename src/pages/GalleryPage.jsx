import { motion } from 'framer-motion';
import { useState } from 'react';
import PageTransition from '../components/PageTransition.jsx';
import AnimatedHeading from '../components/ui/AnimatedHeading.jsx';
import TiltCard from '../components/ui/TiltCard.jsx';
import Laurel from '../components/icons/Laurel.jsx';
import Tassel from '../components/icons/Tassel.jsx';
import LaurelCorners from '../components/backgrounds/LaurelCorners.jsx';
import { GALLERY } from '../config.js';
import im1 from '../images/im1.png';
import im2 from '../images/im2.png';

// Two large framed photos. Each frame has laurels in opposite top corners,
// hanging tassels, animated shimmering gold border, and a 3D tilt + sparkle
// burst on hover.
export default function GalleryPage() {
  return (
    <PageTransition className="relative min-h-screen w-full px-4 pb-32 pt-28 sm:pt-36">
      <LaurelCorners size={160} />

      <div className="mx-auto max-w-6xl">
        <div className="mb-3 text-center">
          <AnimatedHeading
            text="The Journey, Framed"
            className="text-4xl sm:text-6xl"
            highlightWords={['Framed']}
          />
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center text-base text-silver/80"
        >
          Two snapshots from a chapter that earned every page of itself.
        </motion.p>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <PhotoFrame
            src={im2}
            alt="Graduation ceremony moment in cap and gown"
            caption={GALLERY.ceremonyCaption}
            label="The Day"
            delay={0.6}
          />
          <PhotoFrame
            src={im1}
            alt="Proud moment from the journey"
            caption={GALLERY.momentCaption}
            label="The Story"
            delay={0.9}
          />
        </div>
      </div>
    </PageTransition>
  );
}

function PhotoFrame({ src, alt, caption, label, delay }) {
  const [sparks, setSparks] = useState([]);

  const emitSpark = (e, { nx, ny }) => {
    if (Math.random() > 0.2) return; // throttle
    const id = Date.now() + Math.random();
    setSparks((s) => [
      ...s.slice(-10),
      { id, x: nx * 100 + 50, y: ny * 100 + 50 },
    ]);
    setTimeout(
      () => setSparks((s) => s.filter((sp) => sp.id !== id)),
      900
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotateY: -15 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ delay, type: 'spring', stiffness: 100, damping: 18 }}
      className="relative"
    >
      <TiltCard maxTilt={12} onPointer={emitSpark} className="rounded-3xl">
        {/* Outer ornate frame */}
        <div
          className="relative rounded-3xl p-3 sm:p-4"
          style={{
            background:
              'linear-gradient(135deg,#a16207 0%,#facc15 50%,#a16207 100%)',
            boxShadow:
              '0 30px 60px rgba(0,0,0,0.5), 0 0 40px rgba(250,204,21,0.45), inset 0 0 12px rgba(255,255,255,0.4)',
          }}
        >
          {/* Inner shimmering gold border */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            style={{
              padding: 2,
              background:
                'linear-gradient(120deg, rgba(255,243,176,0) 0%, rgba(255,243,176,0.9) 50%, rgba(255,243,176,0) 100%)',
              backgroundSize: '200% 100%',
              WebkitMask:
                'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
            animate={{ backgroundPosition: ['-200% 0', '200% 0'] }}
            transition={{ duration: 4, ease: 'linear', repeat: Infinity }}
          />

          {/* Inner navy mat */}
          <div
            className="relative overflow-hidden rounded-2xl border border-gold-400/50"
            style={{
              background: '#0a0f1f',
              boxShadow: 'inset 0 0 24px rgba(250,204,21,0.25)',
            }}
          >
            {/* The image */}
            <motion.img
              src={src}
              alt={alt}
              onError={(e) => {
                // If the local file isn't present yet, fall back to a high-quality
                // Unsplash placeholder so the site still looks complete out of the box.
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  src.includes('im2')
                    ? 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80&auto=format'
                    : 'https://images.unsplash.com/photo-1627556704290-2b1f5853ff78?w=1200&q=80&auto=format';
              }}
              className="block aspect-[4/5] w-full object-cover"
              initial={{ scale: 1.1, filter: 'brightness(0.6)' }}
              animate={{ scale: 1, filter: 'brightness(1)' }}
              transition={{ duration: 1.2, delay: delay + 0.2 }}
            />
            {/* Animated golden overlay glow */}
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(250,204,21,0.18) 0%, transparent 60%)',
                mixBlendMode: 'screen',
              }}
              animate={{ opacity: [0.35, 0.65, 0.35] }}
              transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity }}
            />
            {/* Particle overlay */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.span
                key={i}
                className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-gold-300"
                style={{
                  left: `${10 + i * 14}%`,
                  top: `${20 + (i * 33) % 70}%`,
                  boxShadow: '0 0 8px #facc15',
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3 + i * 0.4,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'easeInOut',
                }}
              />
            ))}
            {/* Sparkle bursts from cursor */}
            {sparks.map((s) => (
              <motion.span
                key={s.id}
                className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
                style={{
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  boxShadow:
                    '0 0 8px #fff3b0, 0 0 16px #facc15, 0 0 28px #ca8a04',
                }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 2.4, opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            ))}
            {/* Photo label badge */}
            <motion.div
              className="absolute left-4 top-4 rounded-full border border-gold-400/60 bg-navy-900/80 px-3 py-1 text-[10px] font-display uppercase tracking-[0.32em] text-gold-300 backdrop-blur-md"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: delay + 1, type: 'spring' }}
            >
              {label}
            </motion.div>
          </div>

          {/* Decorative corner laurels */}
          <div className="pointer-events-none absolute -left-4 -top-4 h-16 w-16">
            <Laurel size={64} half animateIn />
          </div>
          <div className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 -scale-x-100">
            <Laurel size={64} half animateIn />
          </div>
          {/* Hanging tassels */}
          <div className="pointer-events-none absolute -bottom-6 left-8">
            <Tassel size={26} />
          </div>
          <div className="pointer-events-none absolute -bottom-6 right-8">
            <Tassel size={26} color="#fde68a" />
          </div>
        </div>
      </TiltCard>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 1.3 }}
        className="mt-10 text-center text-base text-silver/80 sm:text-lg"
      >
        {caption}
      </motion.p>
    </motion.div>
  );
}
