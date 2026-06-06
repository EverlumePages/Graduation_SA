import { motion } from 'framer-motion';
import { Fragment } from 'react';
import PageTransition from '../components/PageTransition.jsx';
import AnimatedHeading from '../components/ui/AnimatedHeading.jsx';
import ShimmerText from '../components/ui/ShimmerText.jsx';
import SparkleUnderline from '../components/ui/SparkleUnderline.jsx';
import LaurelCorners from '../components/backgrounds/LaurelCorners.jsx';
import GradCap from '../components/icons/GradCap.jsx';
import Diploma from '../components/icons/Diploma.jsx';
import Laurel from '../components/icons/Laurel.jsx';
import { MESSAGE_LETTER, GRADUATE_NAME } from '../config.js';

// Parses a word and returns either a string or an enhanced React node.
function parseToken(token, key) {
  const shimmer = token.match(/^\{\{shimmer:(.+)\}\}(.*)$/);
  if (shimmer) {
    return (
      <Fragment key={key}>
        <ShimmerText>{shimmer[1]}</ShimmerText>
        {shimmer[2]}
      </Fragment>
    );
  }
  const underline = token.match(/^\{\{underline:(.+)\}\}(.*)$/);
  if (underline) {
    return (
      <Fragment key={key}>
        <SparkleUnderline>{underline[1]}</SparkleUnderline>
        {underline[2]}
      </Fragment>
    );
  }
  return token;
}

export default function MessagePage() {
  // Preserve paragraph breaks by splitting on newlines first.
  const paragraphs = MESSAGE_LETTER.trim()
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  let globalWordIndex = 0;

  return (
    <PageTransition className="relative min-h-screen w-full px-4 pb-32 pt-28 sm:pt-36">
      <LaurelCorners size={150} />

      {/* Floating sidekick decor */}
      <FloatingDecor />

      <div className="mx-auto max-w-3xl text-center">
        <AnimatedHeading
          text={`A Note for ${GRADUATE_NAME}`}
          className="text-4xl sm:text-6xl"
          highlightWords={[GRADUATE_NAME]}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-navy-900/60 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="text-xs font-display uppercase tracking-[0.32em] text-gold-300">
            From One Friend to the Legend
          </span>
        </motion.div>

        {/* The letter itself: word-by-word reveal, like an unrolling diploma. */}
        <div className="relative mt-12 space-y-6 text-left text-lg leading-relaxed text-silver/90 sm:text-xl sm:leading-loose">
          {/* Parchment-ish backdrop card */}
          <motion.div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-3xl"
            style={{
              background:
                'linear-gradient(180deg, rgba(15,23,42,0.7) 0%, rgba(10,15,31,0.85) 100%)',
              boxShadow:
                'inset 0 0 28px rgba(250,204,21,0.18), 0 30px 60px rgba(0,0,0,0.5)',
              border: '1px solid rgba(250,204,21,0.25)',
            }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          />
          {paragraphs.map((para, pi) => {
            const tokens = para.split(/\s+/);
            return (
              <p key={pi} className="relative">
                {tokens.map((token, ti) => {
                  const i = globalWordIndex++;
                  return (
                    <motion.span
                      key={`${pi}-${ti}`}
                      className="inline-block whitespace-pre"
                      initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{
                        delay: 0.9 + i * 0.04,
                        duration: 0.5,
                        ease: 'easeOut',
                      }}
                    >
                      {parseToken(token, `${pi}-${ti}`)}{' '}
                    </motion.span>
                  );
                })}
              </p>
            );
          })}
        </div>

        {/* Bouncing emoji line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 + globalWordIndex * 0.04 }}
          className="mt-12 flex items-center justify-center gap-6 text-4xl"
        >
          {['🎓', '📜', '🏆', '⭐', '🥂'].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -16, 0], rotate: [0, 10, -10, 0] }}
              transition={{
                duration: 1.6,
                delay: i * 0.15,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
              className="inline-block drop-shadow-[0_4px_10px_rgba(250,204,21,0.5)]"
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>

        {/* Signoff laurel flourish */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.5 + globalWordIndex * 0.04, type: 'spring' }}
          className="mx-auto mt-14 flex w-40 justify-center"
        >
          <Laurel size={140} animateIn />
        </motion.div>
      </div>
    </PageTransition>
  );
}

function FloatingDecor() {
  const items = [
    { type: 'cap', x: '8%', y: '20%', size: 56, dur: 12 },
    { type: 'diploma', x: '88%', y: '28%', size: 70, dur: 16 },
    { type: 'laurel', x: '10%', y: '70%', size: 80, dur: 14 },
    { type: 'cap', x: '85%', y: '78%', size: 48, dur: 11 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
      {items.map((it, i) => (
        <motion.div
          key={i}
          className="absolute opacity-50"
          style={{ left: it.x, top: it.y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 8, -8, 0],
            x: [0, 10, -10, 0],
          }}
          transition={{ duration: it.dur, ease: 'easeInOut', repeat: Infinity }}
        >
          {it.type === 'cap' && <GradCap size={it.size} />}
          {it.type === 'diploma' && <Diploma size={it.size} unrolled />}
          {it.type === 'laurel' && <Laurel size={it.size} half animateIn />}
        </motion.div>
      ))}
    </div>
  );
}
