import React from 'react';
import { motion } from 'framer-motion';

/**
 * Traditional Bengali Alpana & Lotus Divider
 */
export function AlpanaDivider({
  className = '',
  style = {},
  color = '#C5A46D',
  accent = '#762B3D',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 360 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`alpana-divider ${className}`.trim()}
      style={{
        display: 'block',
        marginInline: 'auto',
        width: 'min(300px, 82%)',
        height: 'auto',
        marginBlock: '0.65rem',
        ...style,
      }}
      aria-hidden="true"
      {...props}
    >
      {/* Flowing scroll lines */}
      <path
        d="M12 22 C48 22, 62 12, 92 22 C115 29, 134 22, 152 22"
        stroke={color}
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M348 22 C312 22, 298 12, 268 22 C245 29, 226 22, 208 22"
        stroke={color}
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Delicate rice-paste dots */}
      <circle cx="38" cy="18" r="1.6" fill={color} opacity="0.7" />
      <circle cx="72" cy="27" r="1.8" fill={accent} opacity="0.55" />
      <circle cx="116" cy="17" r="1.6" fill={color} opacity="0.7" />
      <circle cx="322" cy="18" r="1.6" fill={color} opacity="0.7" />
      <circle cx="288" cy="27" r="1.8" fill={accent} opacity="0.55" />
      <circle cx="244" cy="17" r="1.6" fill={color} opacity="0.7" />

      {/* Center Lotus / Alpana Motif */}
      <g transform="translate(180 22)">
        <path
          d="M0 -14 C4 -8, 6 -2, 0 4 C-6 -2, -4 -8, 0 -14 Z"
          fill={accent}
          fillOpacity="0.16"
          stroke={color}
          strokeWidth="1.3"
        />
        <path
          d="M0 -2 C7 -10, 14 -7, 13 0 C9 3, 4 3, 0 4 Z"
          fill={color}
          fillOpacity="0.15"
          stroke={color}
          strokeWidth="1.2"
        />
        <path
          d="M0 -2 C-7 -10, -14 -7, -13 0 C-9 3, -4 3, 0 4 Z"
          fill={color}
          fillOpacity="0.15"
          stroke={color}
          strokeWidth="1.2"
        />
        <path
          d="M-16 6 C-8 10, 8 10, 16 6"
          stroke={accent}
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="0" cy="-16.5" r="1.6" fill={accent} opacity="0.8" />
        <circle cx="0" cy="12" r="1.8" fill={color} />
      </g>
    </svg>
  );
}

/**
 * Auspicious Bengali Mangal Ghat (মঙ্গলঘট) with Mango Leaves & Coconut
 */
export function MangalGhatCrest({
  className = '',
  style = {},
  gold = '#C5A46D',
  maroon = '#762B3D',
  sage = '#A7B59A',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        display: 'block',
        width: '76px',
        height: '70px',
        ...style,
      }}
      aria-hidden="true"
      {...props}
    >
      {/* Halo glow */}
      <motion.circle
        cx="60"
        cy="56"
        r="46"
        stroke={gold}
        strokeWidth="0.9"
        strokeDasharray="3 4"
        opacity="0.55"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '60px 56px' }}
      />
      <circle cx="60" cy="56" r="40" stroke={maroon} strokeWidth="0.7" opacity="0.28" />

      {/* Five Mango Leaves gently swaying */}
      <motion.g
        animate={{ rotate: [-1.8, 1.8, -1.8] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '60px 44px' }}
      >
        <path d="M60 44 C50 28, 36 22, 26 24 C32 34, 46 42, 60 44 Z" fill={sage} fillOpacity="0.75" stroke="#6E825E" strokeWidth="1" />
        <path d="M60 44 C70 28, 84 22, 94 24 C88 34, 74 42, 60 44 Z" fill={sage} fillOpacity="0.75" stroke="#6E825E" strokeWidth="1" />
        <path d="M60 42 C53 24, 45 14, 38 11 C40 22, 48 34, 60 42 Z" fill={sage} fillOpacity="0.88" stroke="#6E825E" strokeWidth="1" />
        <path d="M60 42 C67 24, 75 14, 82 11 C80 22, 72 34, 60 42 Z" fill={sage} fillOpacity="0.88" stroke="#6E825E" strokeWidth="1" />
        <path d="M60 40 C56 24, 57 12, 60 7 C63 12, 64 24, 60 40 Z" fill={sage} stroke="#6E825E" strokeWidth="1" />
      </motion.g>

      {/* Coconut */}
      <ellipse cx="60" cy="36" rx="11" ry="12" fill="#8D5B3E" />
      <path d="M54 27 C57 25, 63 25, 66 27" stroke="#C5A46D" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
      {/* Sindoor dot on coconut */}
      <circle cx="60" cy="34" r="2.2" fill="#B5383E" />

      {/* Brass / Terracotta Ghat Pot */}
      <path
        d="M44 46 C46 43, 74 43, 76 46 C73 50, 73 51, 77 55 C84 63, 81 80, 68 86 L52 86 C39 80, 36 63, 43 55 C47 51, 47 50, 44 46 Z"
        fill={gold}
        fillOpacity="0.28"
        stroke={maroon}
        strokeWidth="1.5"
      />
      {/* Pot Rim */}
      <ellipse cx="60" cy="45.5" rx="16.5" ry="3.2" fill="#FFF8ED" stroke={maroon} strokeWidth="1.3" />
      {/* Decorative Sindoor Swastik / Sacred Dot */}
      <circle cx="60" cy="67" r="7.5" fill="#FFF8ED" fillOpacity="0.8" stroke={gold} strokeWidth="1" />
      <path
        d="M60 62 V72 M55 67 H65 M60 62 H64 M64 67 V71 M60 72 H56 M56 67 V63"
        stroke={maroon}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Base Alpana dots */}
      <path d="M44 89 H76" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="38" cy="89" r="1.5" fill={maroon} opacity="0.6" />
      <circle cx="82" cy="89" r="1.5" fill={maroon} opacity="0.6" />
    </svg>
  );
}

/**
 * Ornate Invitation Card Corner Filigree
 */
export function CornerFiligree({
  className = '',
  style = {},
  color = '#C5A46D',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`corner-ornament ${className}`.trim()}
      style={{
        width: '48px',
        height: '48px',
        pointerEvents: 'none',
        ...style,
      }}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M6 74 V26 C6 15, 15 6, 26 6 H74"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M14 64 V28 C14 20, 20 14, 28 14 H64"
        stroke={color}
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />
      <path
        d="M14 22 C22 22, 26 16, 26 8 M22 14 C22 22, 16 26, 8 26"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="15" cy="15" r="2.6" fill={color} opacity="0.8" />
      <circle cx="32" cy="10" r="1.4" fill={color} opacity="0.7" />
      <circle cx="10" cy="32" r="1.4" fill={color} opacity="0.7" />
    </svg>
  );
}
