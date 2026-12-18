import React from 'react';
import { motion } from 'framer-motion';

/**
 * Illustrated storybook watercolor portrait of the Bengali Bride (সুপর্ণা দে).
 */
export default function BridePortrait({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 420 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: '100%', height: 'auto', display: 'block', ...style }}
      role="img"
      aria-label="কনে সুপর্ণা দে-এর চিত্রকল্প"
    >
      <defs>
        <radialGradient id="bride-bg-wash" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FDF3EC" />
          <stop offset="55%" stopColor="#F5DCD9" />
          <stop offset="88%" stopColor="#E6EAD8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFF8ED" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bride-saree" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#903247" />
          <stop offset="55%" stopColor="#762B3D" />
          <stop offset="100%" stopColor="#561B2A" />
        </linearGradient>
        <linearGradient id="bride-zari" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E8CE96" />
          <stop offset="50%" stopColor="#C5A46D" />
          <stop offset="100%" stopColor="#9D7D48" />
        </linearGradient>
        <clipPath id="bride-oval">
          <ellipse cx="210" cy="220" rx="148" ry="172" />
        </clipPath>
      </defs>

      {/* Soft Watercolor Halo */}
      <circle cx="210" cy="220" r="198" fill="url(#bride-bg-wash)" />

      {/* Botanical Muted Rose & Sage Wreath with gentle sway */}
      <motion.g
        opacity="0.9"
        animate={{ rotate: [0.8, -0.8, 0.8] }}
        transition={{ duration: 8.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '210px 220px' }}
      >
        <ellipse cx="210" cy="220" rx="156" ry="180" stroke="#C5A46D" strokeWidth="1.5" strokeDasharray="5 6" />
        <ellipse cx="210" cy="220" rx="149" ry="173" stroke="#D9A0A4" strokeWidth="1.8" />
        {[
          [75, 145, -35],
          [65, 220, -15],
          [82, 295, 25],
          [345, 145, 35],
          [355, 220, 15],
          [338, 295, -25],
        ].map(([x, y, rot], idx) => (
          <g key={idx} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <ellipse cx="0" cy="0" rx="16" ry="7" fill="#A7B59A" opacity="0.82" />
            <ellipse cx="-8" cy="-10" rx="12" ry="5.5" fill="#899C7B" opacity="0.72" transform="rotate(-24)" />
          </g>
        ))}
        {/* Rose & Hibiscus Blossoms */}
        {[
          [92, 108, '#D9A0A4'],
          [328, 108, '#D9A0A4'],
          [98, 336, '#B84757'],
          [322, 336, '#B84757'],
          [210, 400, '#D9A0A4'],
        ].map(([cx, cy, col], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <circle cx="0" cy="0" r="10.5" fill={col} opacity="0.92" />
            <circle cx="0" cy="0" r="4" fill="#FFF8ED" />
          </g>
        ))}
      </motion.g>

      {/* Portrait Content Clipped to Storybook Oval */}
      <g clipPath="url(#bride-oval)">
        <rect x="40" y="30" width="340" height="380" fill="#FBECE4" />
        <ellipse cx="210" cy="145" rx="140" ry="110" fill="#FFF8F0" opacity="0.9" />
        <path d="M50 305 Q145 262, 235 288 T370 278 L370 400 L50 400 Z" fill="#E8CBC7" opacity="0.45" />

        {/* Flowing Sheer Crimson Veil (Orna) gently breathing in breeze */}
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        >
          <path
            d="M150 92 C112 130, 86 245, 76 388 L344 388 C334 245, 308 130, 270 92 Z"
            fill="#8E3247"
            fillOpacity="0.22"
          />
          <path
            d="M150 92 C112 130, 86 245, 76 388"
            stroke="#C5A46D"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M270 92 C308 130, 334 245, 344 388"
            stroke="#C5A46D"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        </motion.g>

        {/* Bride Shoulders & Banarasi Saree */}
        <g transform="translate(210 240)">
          <motion.g
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          >
          <path
            d="M-92 158 C-88 76, -68 20, -46 6 C-20 -6, 20 -6, 46 6 C68 20, 88 76, 92 158 Z"
            fill="url(#bride-saree)"
          />
          {/* Intricate Gold Banarasi Pallu Border */}
          <path
            d="M-48 8 C-24 62, 16 112, 62 156 L92 156 C54 102, 4 44, -22 2 Z"
            fill="#662132"
          />
          <path d="M-46 8 C-22 62, 18 112, 62 156" stroke="url(#bride-zari)" strokeWidth="4.5" fill="none" />
          <path d="M-34 4 C-10 56, 28 106, 74 152" stroke="#F0D8A3" strokeWidth="1.4" strokeDasharray="3 4" fill="none" />

          {/* Gold Necklaces (Choker + Haar) */}
          <path d="M-21 -12 Q0 4, 21 -12" stroke="#E4C686" strokeWidth="4.2" fill="none" />
          <path d="M-29 4 Q0 42, 29 4" stroke="url(#bride-zari)" strokeWidth="3.5" fill="none" />
          <circle cx="0" cy="24" r="4.5" fill="#C5A46D" />
          <circle cx="0" cy="24" r="2" fill="#8E3247" />

          {/* Jasmine & Rose Garland */}
          <path
            d="M-34 12 C-24 90, 24 90, 34 12"
            stroke="#FBF7EE"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-34 12 C-24 90, 24 90, 34 12"
            stroke="#D9A0A4"
            strokeWidth="4.5"
            strokeDasharray="1 9"
            strokeLinecap="round"
            fill="none"
          />

          {/* Neck */}
          <rect x="-13" y="-34" width="26" height="34" rx="10" fill="#E8BD9D" />

          {/* Hair Framing Behind Face */}
          <path
            d="M-44 -70 C-48 -116, 48 -116, 44 -70 C48 -42, 42 -12, 30 0 L-30 0 C-42 -12, -48 -42, -44 -70 Z"
            fill="#241A1D"
          />

          {/* Face */}
          <ellipse cx="0" cy="-65" rx="37" ry="44" fill="#F4CFB4" />

          {/* Gold Maang Tikka (Tikli) */}
          <path d="M0 -114 V-94" stroke="#C5A46D" strokeWidth="1.8" />
          <circle cx="0" cy="-93" r="4.2" fill="#E2C17E" stroke="#762B3D" strokeWidth="1" />

          {/* Hair Parting & Sindoor Glow */}
          <path
            d="M-38 -74 C-26 -96, -10 -104, 0 -98 C10 -104, 26 -96, 38 -74 C36 -108, -36 -108, -38 -74 Z"
            fill="#241A1D"
          />

          {/* Traditional Bengali Chandan Dots above eyebrows */}
          <path
            d="M-26 -84 Q-13 -91, -4 -86 M4 -86 Q13 -91, 26 -84"
            stroke="#FFFDF9"
            strokeWidth="2"
            strokeDasharray="1.5 3.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="0" cy="-82" r="3.4" fill="#B5383E" />

          {/* Delicate Eyebrows & Warm Graceful Eyes with natural blink */}
          <path d="M-21 -76 Q-13 -80, -6 -76" stroke="#332427" strokeWidth="1.9" strokeLinecap="round" fill="none" />
          <path d="M6 -76 Q13 -80, 21 -76" stroke="#332427" strokeWidth="1.9" strokeLinecap="round" fill="none" />
          <motion.g
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 4.9, repeat: Infinity, delay: 0.6, times: [0, 0.91, 0.94, 0.97, 1] }}
            style={{ transformOrigin: '0px -67px' }}
          >
            <ellipse cx="-13" cy="-67" rx="4.2" ry="4.2" fill="#281C1F" />
            <ellipse cx="13" cy="-67" rx="4.2" ry="4.2" fill="#281C1F" />
            <circle cx="-11.5" cy="-68.5" r="1.4" fill="#FFFDF9" />
            <circle cx="14.5" cy="-68.5" r="1.4" fill="#FFFDF9" />
          </motion.g>

          {/* Nose Ring (Nath) & Gentle Smile */}
          <path d="M0 -66 C-1.5 -58, 0 -54, 2 -52" stroke="#D39D7D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <circle cx="-3.5" cy="-54" r="3.5" stroke="#C5A46D" strokeWidth="1.2" fill="none" />
          <path d="M-8 -42 Q0 -36, 8 -42" stroke="#AD5056" strokeWidth="2.1" strokeLinecap="round" fill="none" />

          {/* Rosy Cheek Blush */}
          <ellipse cx="-20" cy="-56" rx="6.5" ry="3.2" fill="#D9A0A4" opacity="0.52" />
          <ellipse cx="20" cy="-56" rx="6.5" ry="3.2" fill="#D9A0A4" opacity="0.52" />

          {/* Gold Jhumka Earrings */}
          <g transform="translate(-38 -56)">
            <circle cx="0" cy="0" r="4" fill="#C5A46D" />
            <path d="M-4 4 L4 4 L6 14 L-6 14 Z" fill="#D9B675" />
          </g>
          <g transform="translate(38 -56)">
            <circle cx="0" cy="0" r="4" fill="#C5A46D" />
            <path d="M-4 4 L4 4 L6 14 L-6 14 Z" fill="#D9B675" />
          </g>

          {/* Traditional White Bengali Mukut */}
          <g transform="translate(0 -103)">
            <path
              d="M-36 10 C-28 -12, -14 -28, 0 -38 C14 -28, 28 -12, 36 10 Q0 2, -36 10 Z"
              fill="#FFFDF9"
              stroke="#DDD0B8"
              strokeWidth="1.5"
            />
            <path d="M-32 7 Q0 -1, 32 7" stroke="#C5A46D" strokeWidth="2.8" fill="none" />
            <path d="M-20 -10 Q0 -17, 20 -10" stroke="#D9A0A4" strokeWidth="1.8" fill="none" />
            <circle cx="0" cy="-39" r="4.5" fill="#FFFDF9" stroke="#C5A46D" strokeWidth="1.3" />
          </g>
          </motion.g>
        </g>
      </g>
    </svg>
  );
}
