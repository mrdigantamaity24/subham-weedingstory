import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PETAL_SPECS = [
  { id: 1, left: '6%', delay: 0, duration: 13, size: 14, color: '#D9A0A4', drift: 36 },
  { id: 2, left: '16%', delay: 2.5, duration: 15, size: 11, color: '#F3D8C7', drift: -28 },
  { id: 3, left: '28%', delay: 5, duration: 14, size: 13, color: '#E5B883', drift: 30 },
  { id: 4, left: '42%', delay: 1.4, duration: 16, size: 12, color: '#D9A0A4', drift: -35 },
  { id: 5, left: '58%', delay: 4.2, duration: 13.5, size: 15, color: '#F3D8C7', drift: 26 },
  { id: 6, left: '72%', delay: 0.8, duration: 15.5, size: 12, color: '#D9A0A4', drift: -30 },
  { id: 7, left: '84%', delay: 3.6, duration: 14.2, size: 13, color: '#E5B883', drift: 24 },
  { id: 8, left: '93%', delay: 6.1, duration: 16.2, size: 11, color: '#D9A0A4', drift: -26 },
];

/**
 * Ambient floating flower petals overlay. Lightweight and respects reduced motion.
 */
export default function FloatingPetals() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 15,
      }}
    >
      {PETAL_SPECS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: '-8vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: '108vh',
            x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.4, 0],
            rotate: [0, 95, 190, 290, 360],
            opacity: [0, 0.7, 0.75, 0.55, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: petal.left,
            top: 0,
          }}
        >
          <svg width={petal.size} height={petal.size * 1.3} viewBox="0 0 20 26" fill="none">
            <path
              d="M10 1 C17 6, 19 16, 10 24 C1 16, 3 6, 10 1 Z"
              fill={petal.color}
              fillOpacity="0.68"
            />
            <path
              d="M10 4 C10 11, 10 17, 10 22"
              stroke="#FFF8ED"
              strokeWidth="0.9"
              strokeOpacity="0.55"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
