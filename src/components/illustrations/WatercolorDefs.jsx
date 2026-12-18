import React from 'react';

/**
 * Shared SVG filter and gradient definitions that give illustrations
 * a soft hand-painted watercolor wash and organic paper texture.
 */
export default function WatercolorDefs() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{
        position: 'fixed',
        width: 0,
        height: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <filter id="watercolor-soft" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.025"
            numOctaves="3"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="3.2"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          <feGaussianBlur in="displaced" stdDeviation="0.45" />
        </filter>

        <filter id="watercolor-wash" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018"
            numOctaves="4"
            seed="12"
            result="washNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="washNoise"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
            result="washDisplaced"
          />
          <feGaussianBlur in="washDisplaced" stdDeviation="1.6" />
        </filter>

        <filter id="warm-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <radialGradient id="ivory-vignette" cx="50%" cy="50%" r="54%">
          <stop offset="68%" stopColor="#FFF8ED" stopOpacity="0" />
          <stop offset="92%" stopColor="#FFF8ED" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFF8ED" stopOpacity="1" />
        </radialGradient>
      </defs>
    </svg>
  );
}
