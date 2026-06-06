import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import useMousePosition from '../../hooks/useMousePosition.js';
import GradCap from './GradCap.jsx';

// Hero centerpiece for the home page: a giant cap that tilts toward the cursor
// and floats with a gentle 3D Y-axis rotation.
export default function Mortarboard3D({ size = 320 }) {
  const mouse = useMousePosition();

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { stiffness: 80, damping: 14 });
  const sRotY = useSpring(rotY, { stiffness: 80, damping: 14 });

  useEffect(() => {
    rotX.set(-mouse.y * 18);
    rotY.set(mouse.x * 24);
  }, [mouse.x, mouse.y, rotX, rotY]);

  // Subtle base float so it never feels frozen.
  const bobY = useTransform(sRotX, (v) => v * 0); // placeholder so framer keeps tracking

  return (
    <div
      style={{ perspective: 1200 }}
      className="pointer-events-none select-none drop-shadow-[0_30px_60px_rgba(250,204,21,0.35)]"
    >
      <motion.div
        style={{
          rotateX: sRotX,
          rotateY: sRotY,
          y: bobY,
          transformStyle: 'preserve-3d',
        }}
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity }}
      >
        <GradCap size={size} />
      </motion.div>
    </div>
  );
}
