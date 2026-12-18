import React from 'react';
import { motion } from 'framer-motion';

/**
 * Illustrated storybook watercolor portrait of the Bengali Groom (শুভম দাস).
 */
export default function GroomPortrait({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 420 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: '100%', height: 'auto', display: 'block', ...style }}
      role="img"
      aria-label="বর শুভম দাসের চিত্রকল্প"
    >
      <defs>
        <radialGradient id="groom-bg-wash" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#F5EFE3" />
          <stop offset="55%" stopColor="#E4EAD9" />
          <stop offset="88%" stopColor="#F3D8C7" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFF8ED" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="groom-panjabi" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="55%" stopColor="#F6EAD5" />
          <stop offset="100%" stopColor="#E5D1B1" />
        </linearGradient>
        <linearGradient id="groom-shawl" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8E3247" />
          <stop offset="60%" stopColor="#762B3D" />
          <stop offset="100%" stopColor="#561B29" />
        </linearGradient>
        <clipPath id="groom-oval">
          <ellipse cx="210" cy="220" rx="148" ry="172" />
        </clipPath>
      </defs>

      {/* Soft Watercolor Halo */}
      <circle cx="210" cy="220" r="198" fill="url(#groom-bg-wash)" />

      {/* Botanical Sage & Marigold Wreath behind oval with gentle sway */}
      <motion.g
        opacity="0.88"
        animate={{ rotate: [-0.8, 0.8, -0.8] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '210px 220px' }}
      >
        <ellipse cx="210" cy="220" rx="156" ry="180" stroke="#C5A46D" strokeWidth="1.5" strokeDasharray="5 6" />
        <ellipse cx="210" cy="220" rx="149" ry="173" stroke="#A7B59A" strokeWidth="1.8" />
        {/* Sage leaves around wreath */}
        {[
          [75, 145, -35],
          [65, 220, -15],
          [82, 295, 25],
          [345, 145, 35],
          [355, 220, 15],
          [338, 295, -25],
        ].map(([x, y, rot], idx) => (
          <g key={idx} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <ellipse cx="0" cy="0" rx="16" ry="7" fill="#A7B59A" opacity="0.8" />
            <ellipse cx="8" cy="-10" rx="13" ry="6" fill="#8A9C7B" opacity="0.7" transform="rotate(28)" />
          </g>
        ))}
        {/* Marigold & Jasmine blossoms */}
        {[
          [92, 108, '#E29E48'],
          [328, 108, '#E29E48'],
          [98, 336, '#D9A0A4'],
          [322, 336, '#D9A0A4'],
          [210, 400, '#E29E48'],
        ].map(([cx, cy, col], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <circle cx="0" cy="0" r="10" fill={col} opacity="0.92" />
            <circle cx="0" cy="0" r="3.8" fill="#FFF8ED" />
          </g>
        ))}
      </motion.g>

      {/* Portrait Content Clipped to Storybook Oval */}
      <g clipPath="url(#groom-oval)">
        {/* Distant Ghibli Sky & Hills inside frame */}
        <rect x="40" y="30" width="340" height="380" fill="#F8EADF" />
        <ellipse cx="210" cy="145" rx="140" ry="110" fill="#FFF9F0" opacity="0.9" />
        <path d="M50 300 Q130 255, 225 282 T370 272 L370 400 L50 400 Z" fill="#C2CEB6" opacity="0.65" />

        {/* Groom Shoulders & Panjabi with subtle living breathing motion */}
        <g transform="translate(210 232)">
          <motion.g
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          >
          <path
            d="M-98 165 C-96 86, -78 24, -54 8 C-26 -6, 26 -6, 54 8 C78 24, 96 86, 98 165 Z"
            fill="url(#groom-panjabi)"
            stroke="#D9C5A7"
            strokeWidth="1.5"
          />
          {/* Gold Collar & Placket */}
          <path d="M-24 2 Q0 22, 24 2" stroke="#C5A46D" strokeWidth="4.5" fill="none" />
          <path d="M0 15 V118" stroke="#C5A46D" strokeWidth="2.5" />
          <circle cx="0" cy="40" r="3" fill="#C5A46D" />
          <circle cx="0" cy="64" r="3" fill="#C5A46D" />
          <circle cx="0" cy="88" r="3" fill="#C5A46D" />

          {/* Deep Maroon & Zari Uttoriyo Shawl */}
          <path
            d="M-64 12 C-38 66, 8 118, 62 162 L96 162 C62 110, 4 50, -32 2 Z"
            fill="url(#groom-shawl)"
          />
          <path d="M-62 12 C-36 64, 8 116, 60 162" stroke="#C5A46D" strokeWidth="3.5" fill="none" />
          <path d="M-40 4 C-14 54, 30 108, 80 158" stroke="#E4C688" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />

          {/* Garland around neck */}
          <path
            d="M-28 14 C-20 82, 20 82, 28 14"
            stroke="#FBF7EE"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-28 14 C-20 82, 20 82, 28 14"
            stroke="#E29E48"
            strokeWidth="5"
            strokeDasharray="1 10"
            strokeLinecap="round"
            fill="none"
          />

          {/* Neck */}
          <rect x="-15" y="-32" width="30" height="36" rx="12" fill="#E3B594" />
          <path d="M-15 -14 Q0 -4, 15 -14" fill="#D5A07D" opacity="0.55" />

          {/* Face */}
          <ellipse cx="0" cy="-64" rx="40" ry="48" fill="#EFC6A8" />
          {/* Ears */}
          <ellipse cx="-39" cy="-62" rx="6" ry="10" fill="#E6B898" />
          <ellipse cx="39" cy="-62" rx="6" ry="10" fill="#E6B898" />

          {/* Soft Ghibli-styled Dark Hair */}
          <path
            d="M-42 -70 C-44 -116, 44 -118, 42 -68 C32 -90, 14 -96, 0 -92 C-16 -96, -34 -88, -42 -70 Z"
            fill="#2B2023"
          />
          <path d="M-36 -74 C-24 -86, -8 -88, 2 -82" stroke="#47373B" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Eyebrows */}
          <path d="M-22 -76 Q-13 -81, -5 -76" stroke="#332427" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M5 -76 Q13 -81, 22 -76" stroke="#332427" strokeWidth="2.4" strokeLinecap="round" fill="none" />

          {/* Expressive Warm Eyes with gentle natural blink */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 4.6, repeat: Infinity, times: [0, 0.91, 0.94, 0.97, 1] }}
            style={{ transformOrigin: '0px -66px' }}
          >
            <ellipse cx="-14" cy="-66" rx="4.2" ry="4.5" fill="#2A1E21" />
            <ellipse cx="14" cy="-66" rx="4.2" ry="4.5" fill="#2A1E21" />
            <circle cx="-12.5" cy="-67.5" r="1.4" fill="#FFFDF9" />
            <circle cx="15.5" cy="-67.5" r="1.4" fill="#FFFDF9" />
          </motion.g>

          {/* Nose & Serene Warm Smile */}
          <path d="M0 -65 C-2 -57, 0 -53, 3 -51" stroke="#CE9977" strokeWidth="1.7" strokeLinecap="round" fill="none" />
          <path d="M-9 -41 Q0 -34, 10 -41" stroke="#9E5650" strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Soft Cheek Blush */}
          <ellipse cx="-22" cy="-55" rx="7" ry="3.5" fill="#D9A0A4" opacity="0.4" />
          <ellipse cx="22" cy="-55" rx="7" ry="3.5" fill="#D9A0A4" opacity="0.4" />

          {/* Traditional White Bengali Topor */}
          <g transform="translate(0 -92)">
            <path
              d="M-40 4 C-30 -20, -14 -72, 0 -106 C14 -72, 30 -20, 40 4 Q0 14, -40 4 Z"
              fill="#FFFDF9"
              stroke="#DFD0B7"
              strokeWidth="1.6"
            />
            <path d="M-36 1 Q0 11, 36 1" stroke="#C5A46D" strokeWidth="3.5" fill="none" />
            <path d="M-24 -26 Q0 -18, 24 -26" stroke="#D9A0A4" strokeWidth="2" fill="none" />
            <path d="M-14 -54 Q0 -48, 14 -54" stroke="#C5A46D" strokeWidth="2" fill="none" />
            {/* Sholapith floral emblem on Topor */}
            <circle cx="0" cy="-14" r="5" fill="#FFF8ED" stroke="#C5A46D" strokeWidth="1.2" />
            <circle cx="0" cy="-108" r="5.5" fill="#FFFDF9" stroke="#C5A46D" strokeWidth="1.4" />
          </g>
          </motion.g>
        </g>
      </g>
    </svg>
  );
}
