import { motion } from 'framer-motion';
import clsx from 'clsx';

// Per-letter staggered entrance heading with the gold gradient + slow shimmer.
// Renders the text wrapped in motion.spans so each glyph springs in.
export default function AnimatedHeading({
  text,
  className = '',
  as: Tag = 'h1',
  delay = 0,
  letterClassName = '',
  highlightWords = [], // array of words rendered with emerald glow
}) {
  const words = text.split(' ');

  return (
    <Tag
      className={clsx(
        'font-display leading-[1.05] tracking-tight',
        className
      )}
    >
      {words.map((word, wi) => {
        const isHighlight = highlightWords.includes(word.replace(/[!.,?]/g, ''));
        return (
          <span key={wi} className="inline-block whitespace-nowrap">
            {word.split('').map((ch, ci) => (
              <motion.span
                key={ci}
                className={clsx(
                  'inline-block',
                  isHighlight
                    ? 'text-emerald-400 drop-shadow-[0_0_18px_rgba(16,185,129,0.55)]'
                    : 'text-shimmer',
                  letterClassName
                )}
                initial={{ y: 60, opacity: 0, rotateX: -90, scale: 0.6 }}
                animate={{ y: 0, opacity: 1, rotateX: 0, scale: 1 }}
                transition={{
                  delay: delay + wi * 0.06 + ci * 0.025,
                  type: 'spring',
                  stiffness: 220,
                  damping: 18,
                }}
              >
                {ch}
              </motion.span>
            ))}
            {wi < words.length - 1 && <span>&nbsp;</span>}
          </span>
        );
      })}
    </Tag>
  );
}
