import React from 'react';
import { motion } from 'framer-motion';

/**
 * Romantic Ghibli-inspired closing watercolor illustration of the Bengali couple
 * walking hand-in-hand under a floral arch toward a golden sunset.
 */
export default function SunsetCoupleArch({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 1080 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: '100%', height: 'auto', display: 'block', ...style }}
      role="img"
      aria-label="পুষ্পতোরণের নিচে হাতে হাত রেখে নতুন পথচলার সূর্যাস্ত দৃশ্য"
    >
      <defs>
        <linearGradient id="sunset-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF8ED" />
          <stop offset="30%" stopColor="#F5DDD2" />
          <stop offset="68%" stopColor="#E6B2AE" />
          <stop offset="100%" stopColor="#F4C7A1" />
        </linearGradient>

        <radialGradient id="sunset-orb" cx="50%" cy="62%" r="44%">
          <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.96" />
          <stop offset="30%" stopColor="#FBE1B8" stopOpacity="0.72" />
          <stop offset="70%" stopColor="#D9A0A4" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FFF8ED" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="sunset-meadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9BAE8C" />
          <stop offset="55%" stopColor="#7C916D" />
          <stop offset="100%" stopColor="#FFF8ED" />
        </linearGradient>

        <linearGradient id="petal-path" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F4DFC8" />
          <stop offset="100%" stopColor="#DEC0A5" />
        </linearGradient>

        <radialGradient id="closing-vignette" cx="50%" cy="50%" r="53%">
          <stop offset="70%" stopColor="#FFF8ED" stopOpacity="0" />
          <stop offset="93%" stopColor="#FFF8ED" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FFF8ED" stopOpacity="1" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect width="1080" height="520" fill="url(#sunset-sky)" />
      <ellipse cx="540" cy="300" rx="460" ry="240" fill="url(#sunset-orb)" />

      {/* Glowing Setting Sun */}
      <motion.circle
        cx="540"
        cy="285"
        r="62"
        fill="#FFFDF5"
        animate={{ scale: [1, 1.05, 1], opacity: [0.85, 0.96, 0.85] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '540px 285px' }}
      />

      {/* Soft Painted Sunset Clouds drifting gently */}
      <motion.g
        filter="url(#watercolor-wash)"
        opacity="0.75"
        animate={{ x: [-10, 12, -10] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M160 170 C210 138, 290 140, 330 165 C365 142, 420 155, 435 178 C340 190, 220 186, 160 170 Z" fill="#FFF6EA" />
        <path d="M645 162 C695 136, 775 134, 825 162 C865 145, 920 155, 930 176 C840 186, 725 184, 645 162 Z" fill="#FFF6EA" />
      </motion.g>

      {/* Distant Countryside Hills */}
      <path d="M0 325 Q180 265, 360 305 T740 295 T1080 315 L1080 410 L0 410 Z" fill="#A6AC9A" opacity="0.65" />
      <path d="M0 350 Q260 315, 540 340 T1080 335 L1080 520 L0 520 Z" fill="url(#sunset-meadow)" />

      {/* Winding Petal-Strewn Village Path */}
      <path
        d="M505 338 C515 380, 480 445, 415 520 L665 520 C600 445, 565 380, 575 338 Z"
        fill="url(#petal-path)"
        opacity="0.88"
      />
      {/* Scattered Rose & Marigold Petals on Path */}
      {[
        [490, 435, '#D9A0A4'],
        [565, 445, '#E39D46'],
        [520, 465, '#B54556'],
        [465, 488, '#E39D46'],
        [595, 492, '#D9A0A4'],
        [545, 502, '#B54556'],
      ].map(([px, py, col], i) => (
        <ellipse key={i} cx={px} cy={py} rx="6" ry="3" fill={col} opacity="0.8" transform={`rotate(${i * 28} ${px} ${py})`} />
      ))}

      {/* ==================== COUPLE WALKING HAND-IN-HAND (BACK / 3/4 VIEW) ==================== */}
      <g transform="translate(540 330)">
        <motion.g
          animate={{ y: [0, -3.5, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
        <ellipse cx="0" cy="76" rx="68" ry="11" fill="#5D6B51" opacity="0.32" />

        {/* Groom (Left) */}
        <g transform="translate(-26 0)">
          <motion.g
            animate={{ rotate: [-0.6, 0.8, -0.6] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '0px 70px' }}
          >
          {/* Dhoti & walking stride */}
          <path d="M-16 8 L18 8 L22 72 C8 76, -8 76, -20 72 Z" fill="#F8EEDB" stroke="#D7C3A5" strokeWidth="1" />
          {/* Cream Panjabi */}
          <path d="M-19 -44 C-22 -20, -20 8, -16 22 L18 22 C22 8, 22 -20, 18 -44 C10 -50, -10 -50, -19 -44 Z" fill="#FFFBF3" />
          {/* Flowing Maroon Uttoriyo */}
          <path d="M-18 -44 C-8 -18, 10 4, 22 24 L14 30 C2 10, -12 -14, -22 -40 Z" fill="#762B3D" />
          <path d="M-18 -44 C-8 -18, 10 4, 22 24" stroke="#C5A46D" strokeWidth="1.8" fill="none" />
          {/* Right Arm reaching to hold bride's hand */}
          <path d="M16 -38 C24 -20, 26 -2, 24 12" stroke="#F8EEDB" strokeWidth="8" strokeLinecap="round" fill="none" />
          {/* Head (Back/3-4) & Topor */}
          <circle cx="0" cy="-60" r="14" fill="#2B2023" />
          <path d="M-14 -64 C-10 -80, -4 -98, 0 -108 C4 -98, 10 -80, 14 -64 Q0 -60, -14 -64 Z" fill="#FFFDF9" stroke="#C5A46D" strokeWidth="1" />
          </motion.g>
        </g>

        {/* Bride (Right) */}
        <g transform="translate(24 4)">
          <motion.g
            animate={{ rotate: [0.6, -0.8, 0.6] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            style={{ transformOrigin: '0px 70px' }}
          >
          {/* Flowing Maroon Banarasi Skirt & Anchal */}
          <path d="M-16 -14 L18 -14 L26 68 C8 74, -10 74, -24 68 Z" fill="#762B3D" />
          <path d="M-24 60 Q2 67, 26 59 L26 68 C8 74, -10 74, -24 68 Z" fill="#C5A46D" />
          {/* Flowing Sheer Crimson Veil & Anchal fluttering in breeze */}
          <motion.path
            d="M-12 -64 C16 -46, 36 0, 44 46 C26 54, 4 50, -8 42 C-12 4, -14 -34, -12 -64 Z"
            fill="#8E3247"
            fillOpacity="0.88"
            animate={{ skewX: [0, 3, -1, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '-10px -64px' }}
          />
          <path d="M-10 -64 C18 -46, 36 0, 44 46" stroke="#C5A46D" strokeWidth="1.8" fill="none" />
          {/* Left Arm holding groom's hand */}
          <path d="M-14 -34 C-22 -18, -24 0, -24 10" stroke="#762B3D" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Head & Mukut + Floral Bun (Gajra) */}
          <circle cx="0" cy="-58" r="13.5" fill="#241A1D" />
          <path d="M-9 -50 Q0 -44, 9 -50" stroke="#FFFDF9" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M-12 -64 C-8 -76, -4 -82, 0 -86 C4 -82, 8 -76, 12 -64 Z" fill="#FFFDF9" stroke="#C5A46D" strokeWidth="1" />
          </motion.g>
        </g>

        {/* Joined Hands */}
        <circle cx="-1" cy="14" r="4.5" fill="#E8BD9D" />
        </motion.g>
      </g>

      {/* ==================== LUSH BOTANICAL FLORAL ARCH ==================== */}
      <g>
        {/* Wooden / Vine Arch Pillars */}
        <path
          d="M225 510 C225 220, 345 78, 540 68 C735 78, 855 220, 855 510"
          stroke="#6A7D5B"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M242 510 C244 235, 360 95, 540 86 C720 95, 836 235, 838 510"
          stroke="#8FA27F"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Hanging Jasmine & Marigold Garlands swaying softly from Arch */}
        {[350, 415, 480, 600, 665, 730].map((gx, i) => (
          <g key={i} transform={`translate(${gx} ${92 + Math.abs(540 - gx) * 0.45})`}>
            <motion.g
              animate={{ rotate: [-2.2, 2.2, -2.2] }}
              transition={{ duration: 4 + (i % 3) * 0.7, repeat: Infinity, delay: i * 0.25, ease: 'easeInOut' }}
              style={{ transformOrigin: '0px 0px' }}
            >
              <path d="M0 0 V52" stroke="#FFF8ED" strokeWidth="2.5" strokeDasharray="3 4" />
              <circle cx="0" cy="24" r="4.5" fill="#E39D46" />
              <circle cx="0" cy="48" r="5" fill={i % 2 === 0 ? '#D9A0A4' : '#762B3D'} />
            </motion.g>
          </g>
        ))}

        {/* Lush Flower Clusters along the Arch */}
        {[
          [245, 340, '#D9A0A4'],
          [272, 240, '#B54556'],
          [332, 155, '#E39D46'],
          [425, 98, '#D9A0A4'],
          [540, 72, '#B54556'],
          [655, 98, '#D9A0A4'],
          [748, 155, '#E39D46'],
          [808, 240, '#B54556'],
          [835, 340, '#D9A0A4'],
        ].map(([cx, cy, col], idx) => (
          <g key={idx} transform={`translate(${cx} ${cy})`}>
            <ellipse cx="-16" cy="4" rx="16" ry="8" fill="#899C7B" transform="rotate(-25)" />
            <ellipse cx="16" cy="4" rx="16" ry="8" fill="#A7B59A" transform="rotate(25)" />
            <circle cx="0" cy="0" r="13" fill={col} opacity="0.94" />
            <circle cx="0" cy="0" r="4.5" fill="#FFF3CF" />
          </g>
        ))}
      </g>

      {/* Drifting Sunset Petals */}
      {[
        [390, 210],
        [455, 165],
        [635, 185],
        [690, 245],
        [520, 230],
      ].map(([x, y], i) => (
        <motion.ellipse
          key={i}
          cx={x}
          cy={y}
          rx="5"
          ry="2.6"
          fill={i % 2 === 0 ? '#D9A0A4' : '#F3D8C7'}
          animate={{ y: [0, 18, 0], x: [0, 12, 0], rotate: [0, 40, 0] }}
          transition={{ duration: 4.5 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Soft Ivory Edge Vignette */}
      <rect width="1080" height="520" fill="url(#closing-vignette)" pointerEvents="none" />
    </svg>
  );
}
