import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hand-painted watercolor-styled SVG storybook scene of a Bengali bride and groom
 * standing amidst a sunlit Bengal countryside meadow with kashphool, hibiscus, and marigolds.
 */
export default function HeroCountrysideScene({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 1200 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: '100%', height: 'auto', display: 'block', ...style }}
      role="img"
      aria-label="বাংলার প্রকৃতির মাঝে শুভম ও সুপর্ণার শুভ বিবাহের চিত্রকল্প"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF8ED" />
          <stop offset="35%" stopColor="#FBE9DB" />
          <stop offset="72%" stopColor="#F3D8C7" />
          <stop offset="100%" stopColor="#FFF8ED" />
        </linearGradient>

        <radialGradient id="hero-sun-halo" cx="50%" cy="40%" r="48%">
          <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#F9E3C6" stopOpacity="0.65" />
          <stop offset="70%" stopColor="#EBC2AE" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFF8ED" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="distant-hills" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C7CEBC" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#A7B59A" stopOpacity="0.88" />
        </linearGradient>

        <linearGradient id="mid-hills" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B4C1A7" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#899C7C" stopOpacity="0.92" />
        </linearGradient>

        <linearGradient id="meadow-ground" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B7C4A5" />
          <stop offset="45%" stopColor="#99AA87" />
          <stop offset="100%" stopColor="#FFF8ED" />
        </linearGradient>

        <linearGradient id="pond-shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E8D8CA" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#FFF4E2" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#DFC7BE" stopOpacity="0.55" />
        </linearGradient>

        <linearGradient id="maroon-banarasi" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8E3247" />
          <stop offset="50%" stopColor="#762B3D" />
          <stop offset="100%" stopColor="#581C2B" />
        </linearGradient>

        <linearGradient id="ivory-silk" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="55%" stopColor="#F7ECD8" />
          <stop offset="100%" stopColor="#EAD7BA" />
        </linearGradient>

        <linearGradient id="gold-zari" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E3C892" />
          <stop offset="50%" stopColor="#C5A46D" />
          <stop offset="100%" stopColor="#9B7B47" />
        </linearGradient>

        <radialGradient id="edge-fade" cx="50%" cy="50%" r="52%">
          <stop offset="72%" stopColor="#FFF8ED" stopOpacity="0" />
          <stop offset="93%" stopColor="#FFF8ED" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FFF8ED" stopOpacity="1" />
        </radialGradient>
      </defs>

      {/* Sky Backdrop */}
      <rect width="1200" height="720" fill="url(#hero-sky)" />
      <ellipse cx="600" cy="300" rx="520" ry="300" fill="url(#hero-sun-halo)" />

      {/* Ghibli-style Billowing Watercolor Clouds drifting gently */}
      <motion.g
        filter="url(#watercolor-wash)"
        opacity="0.82"
        animate={{ x: [-12, 14, -12] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M110 215 C140 165, 220 155, 265 182 C295 140, 385 138, 425 180 C465 170, 515 190, 520 222 C430 232, 200 232, 110 215 Z"
          fill="#FFFDF9"
        />
        <path
          d="M710 198 C745 148, 835 145, 880 175 C920 135, 1005 145, 1035 186 C1070 182, 1110 202, 1110 224 C990 232, 810 230, 710 198 Z"
          fill="#FFFDF9"
        />
        <path
          d="M165 215 C240 226, 420 226, 495 216"
          stroke="#E7C9BE"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M750 206 C840 220, 990 220, 1080 210"
          stroke="#E7C9BE"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.45"
        />
      </motion.g>

      {/* Soft Rising Sun with Gentle Radiance */}
      <motion.circle
        cx="600"
        cy="252"
        r="76"
        fill="#FFFDF6"
        animate={{ scale: [1, 1.04, 1], opacity: [0.85, 0.96, 0.85] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '600px 252px' }}
      />
      <motion.circle
        cx="600"
        cy="252"
        r="96"
        stroke="#C5A46D"
        strokeWidth="1"
        strokeDasharray="4 6"
        opacity="0.35"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '600px 252px' }}
      />

      {/* Distant Bengal Hills */}
      <g filter="url(#watercolor-soft)">
        <path
          d="M0 390 Q170 315, 340 365 T690 350 T1020 365 L1200 340 L1200 500 L0 500 Z"
          fill="url(#distant-hills)"
        />
        {/* Misty tree silhouettes on horizon */}
        <path
          d="M70 385 Q95 340, 130 375 Q160 335, 195 378 Q225 352, 250 382 L250 430 L70 430 Z"
          fill="#9EB092"
          opacity="0.55"
        />
        <path
          d="M910 382 Q945 332, 985 372 Q1020 328, 1060 370 Q1095 345, 1135 380 L1135 430 L910 430 Z"
          fill="#9EB092"
          opacity="0.55"
        />
      </g>

      {/* Midground Rolling Foliage */}
      <path
        d="M0 430 Q210 385, 430 422 T890 412 T1200 428 L1200 560 L0 560 Z"
        fill="url(#mid-hills)"
      />

      {/* Village Pond / Stream reflecting golden sky */}
      <path
        d="M150 495 Q410 472, 600 492 T1040 485 Q950 520, 620 518 T150 495 Z"
        fill="url(#pond-shimmer)"
      />
      <path d="M360 496 H490 M660 502 H810 M520 508 H615" stroke="#FFFDF7" strokeWidth="2" strokeLinecap="round" opacity="0.65" />

      {/* Meadow Foreground */}
      <path
        d="M0 500 Q310 468, 600 488 T1200 492 L1200 720 L0 720 Z"
        fill="url(#meadow-ground)"
      />

      {/* Soft Village Cottage Silhouette in far distance */}
      <g opacity="0.68" transform="translate(215 390)">
        <path d="M0 24 L26 6 L54 24 Z" fill="#8E5B4C" />
        <rect x="6" y="24" width="42" height="22" fill="#F2E2CE" />
        <rect x="21" y="31" width="11" height="15" fill="#762B3D" opacity="0.7" />
      </g>

      {/* Romantic Botanical Floral Arch Behind Couple */}
      <g opacity="0.92">
        <path
          d="M365 565 C365 320, 440 165, 600 150 C760 165, 835 320, 835 565"
          stroke="#7E916F"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M378 565 C382 335, 452 182, 600 168 C748 182, 818 335, 822 565"
          stroke="#C5A46D"
          strokeWidth="2.2"
          strokeDasharray="4 5"
          fill="none"
          opacity="0.75"
        />
        {/* Hanging Marigold & Jasmine Garlands swaying gently */}
        {[425, 475, 535, 665, 725, 775].map((x, idx) => (
          <g key={x} transform={`translate(${x} ${180 + Math.abs(600 - x) * 0.42})`}>
            <motion.g
              animate={{ rotate: [-2.5, 2.5, -2.5] }}
              transition={{ duration: 4.2 + (idx % 3) * 0.6, repeat: Infinity, delay: idx * 0.25, ease: 'easeInOut' }}
              style={{ transformOrigin: '0px 0px' }}
            >
              <path d="M0 0 V58" stroke="#F4EFE6" strokeWidth="2.2" strokeDasharray="3 4" />
              <circle cx="0" cy="18" r="5" fill="#E39D46" opacity="0.9" />
              <circle cx="0" cy="36" r="4.5" fill={idx % 2 === 0 ? '#D9A0A4' : '#F4DFB6'} />
              <circle cx="0" cy="56" r="5.5" fill="#C97336" opacity="0.9" />
            </motion.g>
          </g>
        ))}

        {/* Clusters of Hibiscus & Rose along arch */}
        {[
          [405, 315, '#D9A0A4'],
          [442, 232, '#B64657'],
          [515, 175, '#E39D46'],
          [600, 152, '#B64657'],
          [685, 175, '#E39D46'],
          [758, 232, '#D9A0A4'],
          [795, 315, '#B64657'],
        ].map(([cx, cy, col], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <circle cx="-12" cy="4" r="10" fill="#8EA17D" opacity="0.85" />
            <circle cx="12" cy="6" r="9" fill="#A7B59A" opacity="0.85" />
            <circle cx="0" cy="0" r="11" fill={col} opacity="0.92" />
            <circle cx="0" cy="0" r="4" fill="#F8E2B0" />
          </g>
        ))}
      </g>

      {/* ==================== COUPLE CENTERPIECE ==================== */}
      <g transform="translate(600 412)">
        {/* Soft Shadow beneath couple */}
        <ellipse cx="0" cy="164" rx="145" ry="20" fill="#6D7A60" opacity="0.28" />

        {/* === GROOM (LEFT - SHUBHAM) === */}
        <g transform="translate(-68 0)">
          <motion.g
            animate={{ y: [0, -2.5, 0], rotate: [-0.4, 0.5, -0.4] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '0px 140px' }}
          >
          {/* Dhoti lower drape */}
          <path
            d="M-34 38 L34 38 L44 152 C20 158, -20 158, -42 152 Z"
            fill="url(#ivory-silk)"
            stroke="#D6C2A3"
            strokeWidth="1.2"
          />
          {/* Dhoti kocha pleats */}
          <path d="M-4 44 L-10 153 M5 44 L8 153 M0 46 L0 155" stroke="#CEB795" strokeWidth="1.1" />
          <path d="M-38 145 Q0 153, 38 145" stroke="url(#gold-zari)" strokeWidth="2.5" fill="none" />

          {/* Panjabi tunic */}
          <path
            d="M-38 -56 C-42 -20, -42 28, -36 66 C-12 72, 16 72, 38 66 C42 24, 42 -22, 38 -56 C24 -66, -24 -66, -38 -56 Z"
            fill="url(#ivory-silk)"
            stroke="#D7C3A5"
            strokeWidth="1.2"
          />
          {/* Gold collar & button placket */}
          <path d="M-11 -62 Q0 -52, 11 -62" stroke="url(#gold-zari)" strokeWidth="3" fill="none" />
          <path d="M0 -55 V-8" stroke="url(#gold-zari)" strokeWidth="2" />
          <circle cx="0" cy="-42" r="2" fill="#C5A46D" />
          <circle cx="0" cy="-28" r="2" fill="#C5A46D" />

          {/* Left Arm resting gracefully */}
          <path
            d="M-38 -52 C-54 -25, -52 12, -36 32 L-24 24 C-34 8, -34 -18, -26 -42 Z"
            fill="url(#ivory-silk)"
            stroke="#D7C3A5"
            strokeWidth="1"
          />
          {/* Right Arm holding hands / garland */}
          <path
            d="M36 -50 C52 -24, 58 6, 66 22 L52 28 C44 12, 38 -10, 26 -38 Z"
            fill="url(#ivory-silk)"
            stroke="#D7C3A5"
            strokeWidth="1"
          />

          {/* Deep Maroon & Gold Uttoriyo (Shawl) */}
          <path
            d="M-34 -58 C-18 -20, 10 12, 34 40 L44 30 C24 2, -2 -30, -18 -62 Z"
            fill="url(#maroon-banarasi)"
          />
          <path
            d="M-34 -58 C-18 -20, 10 12, 34 40"
            stroke="url(#gold-zari)"
            strokeWidth="2.4"
            fill="none"
          />
          <path
            d="M-24 -60 C-10 -24, 16 6, 40 34"
            stroke="url(#gold-zari)"
            strokeWidth="1.2"
            fill="none"
            opacity="0.8"
          />

          {/* Groom Neck & Head */}
          <rect x="-8" y="-82" width="16" height="22" rx="6" fill="#E4B898" />
          <ellipse cx="2" cy="-102" rx="22" ry="26" fill="#EBC4A6" />
          {/* Gentle Hair */}
          <path
            d="M-21 -106 C-22 -128, 22 -130, 24 -104 C20 -116, -12 -118, -21 -106 Z"
            fill="#2B2124"
          />
          {/* Groom Facial Features (warm serene expression + periodic blink) */}
          <path d="M-7 -104 Q-3 -107, 1 -104" stroke="#3D2B2E" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9 -104 Q13 -107, 17 -104" stroke="#3D2B2E" strokeWidth="1.6" strokeLinecap="round" />
          <motion.g
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.92, 0.95, 0.98, 1] }}
            style={{ transformOrigin: '5px -100px' }}
          >
            <circle cx="-3" cy="-100" r="1.7" fill="#2B2124" />
            <circle cx="13" cy="-100" r="1.7" fill="#2B2124" />
          </motion.g>
          <path d="M3 -90 Q7 -87, 11 -90" stroke="#A65E58" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* Subtle rosy blush */}
          <ellipse cx="-8" cy="-95" rx="4" ry="2.2" fill="#D9A0A4" opacity="0.45" />
          <ellipse cx="16" cy="-95" rx="4" ry="2.2" fill="#D9A0A4" opacity="0.45" />

          {/* Traditional Bengali White Topor */}
          <g transform="translate(1 -118)">
            <path
              d="M-22 2 C-16 -12, -8 -44, 0 -64 C8 -44, 16 -12, 22 2 Q0 8, -22 2 Z"
              fill="#FFFDF9"
              stroke="#E2D3B9"
              strokeWidth="1.2"
            />
            <path d="M-19 0 Q0 6, 19 0" stroke="#C5A46D" strokeWidth="2.5" fill="none" />
            <path d="M-13 -18 Q0 -13, 13 -18" stroke="#D9A0A4" strokeWidth="1.5" fill="none" />
            <path d="M-7 -36 Q0 -32, 7 -36" stroke="#C5A46D" strokeWidth="1.5" fill="none" />
            <circle cx="0" cy="-65" r="3.5" fill="#FFFDF9" stroke="#C5A46D" strokeWidth="1" />
          </g>

          {/* Groom's Flower Garland (Boromala) */}
          <path
            d="M-16 -56 C-12 -14, 12 -14, 16 -56"
            stroke="#F4EFE6"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-16 -56 C-12 -14, 12 -14, 16 -56"
            stroke="#E39D46"
            strokeWidth="3.5"
            strokeDasharray="1 7"
            strokeLinecap="round"
            fill="none"
          />
          </motion.g>
        </g>

        {/* === BRIDE (RIGHT - SUPARNA) === */}
        <g transform="translate(62 4)">
          <motion.g
            animate={{ y: [0, -2.5, 0], rotate: [0.4, -0.5, 0.4] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            style={{ transformOrigin: '0px 140px' }}
          >
          {/* Flowing Banarasi Saree Skirt */}
          <path
            d="M-32 -28 C-40 30, -48 100, -54 150 C-18 158, 22 158, 52 148 C46 95, 36 28, 30 -28 Z"
            fill="url(#maroon-banarasi)"
          />
          {/* Saree vertical pleats */}
          <path
            d="M-14 15 L-18 150 M-2 15 L-3 152 M10 15 L12 151 M22 15 L26 148"
            stroke="#4E1624"
            strokeWidth="1.3"
            opacity="0.7"
          />
          {/* Antique Gold Banarasi Zari Bottom Border */}
          <path
            d="M-53 136 C-18 145, 22 145, 51 134 L52 148 C22 158, -18 158, -54 150 Z"
            fill="url(#gold-zari)"
            opacity="0.92"
          />
          <path
            d="M-51 131 C-18 139, 22 139, 49 129"
            stroke="#E7CE98"
            strokeWidth="1.5"
            strokeDasharray="3 4"
            fill="none"
          />

          {/* Blouse & Torso */}
          <path
            d="M-28 -58 C-32 -32, -30 -8, -26 6 L28 6 C32 -10, 32 -34, 26 -58 Z"
            fill="#662132"
          />
          {/* Diagonal Saree Pallu / Anchal */}
          <path
            d="M-28 -56 C-10 -22, 14 8, 32 24 L38 6 C20 -12, -2 -40, -14 -60 Z"
            fill="url(#maroon-banarasi)"
          />
          <path
            d="M-28 -56 C-10 -22, 14 8, 32 24"
            stroke="url(#gold-zari)"
            strokeWidth="2.8"
            fill="none"
          />

          {/* Translucent Crimson Veil (Orna) gently fluttering in breeze */}
          <motion.path
            d="M-22 -118 C-38 -88, -44 -20, -48 45 C-28 52, 34 48, 48 35 C44 -24, 34 -88, 18 -118 Z"
            fill="#9B394E"
            fillOpacity="0.28"
            stroke="#D9A0A4"
            strokeWidth="1"
            animate={{ skewX: [0, 2.2, -0.8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '0px -118px' }}
          />

          {/* Bride Arms & Shankha-Pola Bangles */}
          <path
            d="M-28 -52 C-42 -26, -46 0, -54 16 L-44 22 C-34 6, -28 -16, -20 -42 Z"
            fill="#EBC4A6"
          />
          {/* Shankha-Pola on left wrist */}
          <circle cx="-48" cy="14" r="3" fill="#FFFDF9" />
          <circle cx="-46" cy="11" r="3" fill="#B5383E" />

          {/* Gold Necklace */}
          <path d="M-12 -60 Q0 -44, 12 -60" stroke="#E5C582" strokeWidth="3.2" fill="none" />
          <circle cx="0" cy="-50" r="2.6" fill="#C5A46D" />

          {/* Neck & Head */}
          <rect x="-7" y="-82" width="14" height="22" rx="5" fill="#E4B898" />
          <ellipse cx="-2" cy="-100" rx="20" ry="24" fill="#F0CCB0" />
          {/* Dark Hair & Bun */}
          <path
            d="M-22 -102 C-22 -125, 18 -126, 20 -100 C12 -114, -12 -114, -22 -102 Z"
            fill="#261C1F"
          />
          {/* Chandan dots & Bindi */}
          <circle cx="-4" cy="-107" r="2.1" fill="#B5383E" />
          <path d="M-13 -112 Q-4 -116, 5 -112" stroke="#FFFDF9" strokeWidth="1.2" strokeDasharray="1.2 2.2" fill="none" />

          {/* Soft shy eyes & gentle smile */}
          <path d="M-13 -101 Q-9 -98, -5 -101" stroke="#3D2B2E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M1 -101 Q5 -98, 9 -101" stroke="#3D2B2E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M-6 -90 Q-2 -87, 2 -90" stroke="#B2595D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <ellipse cx="-12" cy="-95" rx="3.8" ry="2" fill="#D9A0A4" opacity="0.52" />
          <ellipse cx="6" cy="-95" rx="3.8" ry="2" fill="#D9A0A4" opacity="0.52" />

          {/* Gold Jhumka Earring */}
          <circle cx="17" cy="-94" r="2.8" fill="#C5A46D" />
          <path d="M15 -90 L19 -90 L21 -84 L13 -84 Z" fill="#C5A46D" />

          {/* Traditional Bengali White Mukut */}
          <g transform="translate(-1 -118)">
            <path
              d="M-20 4 C-16 -10, -8 -20, 0 -26 C8 -20, 16 -10, 20 4 Q0 0, -20 4 Z"
              fill="#FFFDF9"
              stroke="#DFD0B5"
              strokeWidth="1.2"
            />
            <path d="M-17 3 Q0 -3, 17 3" stroke="#C5A46D" strokeWidth="2" fill="none" />
            <circle cx="0" cy="-26" r="3" fill="#FFFDF9" stroke="#C5A46D" strokeWidth="1" />
          </g>

          {/* Bride's Garland */}
          <path
            d="M-14 -56 C-10 -20, 10 -20, 14 -56"
            stroke="#F4EFE6"
            strokeWidth="6.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-14 -56 C-10 -20, 10 -20, 14 -56"
            stroke="#D9A0A4"
            strokeWidth="3"
            strokeDasharray="1 6"
            strokeLinecap="round"
            fill="none"
          />
          </motion.g>
        </g>

        {/* Joined Hands holding shared Garland */}
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="-1" cy="24" r="6" fill="#E8BD9D" />
          <path d="M-12 24 Q0 42, 14 24" stroke="#F4EFE6" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M-12 24 Q0 42, 14 24" stroke="#E39D46" strokeWidth="2.5" strokeDasharray="1 5" strokeLinecap="round" fill="none" />
        </motion.g>
      </g>

      {/* Foreground Kashphool (White Autumn Plumes) & Wildflowers with gentle sway */}
      <motion.g
        animate={{ rotate: [-1.2, 1.4, -1.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '140px 670px' }}
      >
        {[
          [85, 680, 505],
          [125, 690, 520],
          [165, 685, 535],
          [205, 695, 555],
        ].map(([x, y1, y2], idx) => (
          <g key={idx}>
            <path d={`M${x} ${y1} Q${x + 12} ${(y1 + y2) / 2}, ${x + 6} ${y2}`} stroke="#7E916F" strokeWidth="2" fill="none" />
            <ellipse cx={x + 7} cy={y2} rx="8" ry="26" fill="#FFFDF8" opacity="0.9" transform={`rotate(8 ${x + 7} ${y2})`} />
            <ellipse cx={x + 7} cy={y2} rx="4" ry="20" fill="#F2E4CE" opacity="0.7" transform={`rotate(8 ${x + 7} ${y2})`} />
          </g>
        ))}
      </motion.g>

      <motion.g
        animate={{ rotate: [1.2, -1.4, 1.2] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '1050px 670px' }}
      >
        {[
          [990, 695, 545],
          [1035, 688, 520],
          [1078, 692, 505],
          [1118, 685, 528],
        ].map(([x, y1, y2], idx) => (
          <g key={idx}>
            <path d={`M${x} ${y1} Q${x - 12} ${(y1 + y2) / 2}, ${x - 6} ${y2}`} stroke="#7E916F" strokeWidth="2" fill="none" />
            <ellipse cx={x - 7} cy={y2} rx="8" ry="26" fill="#FFFDF8" opacity="0.9" transform={`rotate(-8 ${x - 7} ${y2})`} />
            <ellipse cx={x - 7} cy={y2} rx="4" ry="20" fill="#F2E4CE" opacity="0.7" transform={`rotate(-8 ${x - 7} ${y2})`} />
          </g>
        ))}
      </motion.g>

      {/* Framing Tree Branches & Hibiscus Corner Accents */}
      <g opacity="0.88">
        <path d="M-10 90 Q120 115, 225 60" stroke="#785E4C" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M1210 105 Q1075 130, 965 72" stroke="#785E4C" strokeWidth="7" strokeLinecap="round" fill="none" />
        {[
          [55, 95],
          [115, 110],
          [175, 82],
          [1140, 108],
          [1075, 122],
          [1015, 90],
        ].map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <ellipse cx="-14" cy="4" rx="14" ry="7" fill="#A7B59A" transform="rotate(-20)" />
            <ellipse cx="14" cy="6" rx="14" ry="7" fill="#899C7C" transform="rotate(22)" />
            <circle cx="0" cy="0" r="8" fill={i % 2 === 0 ? '#D9A0A4' : '#B54556'} opacity="0.9" />
            <circle cx="0" cy="0" r="2.8" fill="#F8E2B0" />
          </g>
        ))}
      </g>

      {/* Gentle Animated Golden Fireflies / Sparkles */}
      {[
        [330, 260, 0],
        [470, 195, 0.9],
        [730, 200, 1.5],
        [865, 270, 0.5],
        [410, 415, 1.1],
        [790, 405, 1.8],
      ].map(([cx, cy, delay], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r="3.2"
          fill="#FFF3C8"
          filter="url(#warm-glow)"
          animate={{ opacity: [0.25, 0.95, 0.25], y: [0, -8, 0] }}
          transition={{ duration: 3.4 + (i % 3), repeat: Infinity, delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Soft Warm Ivory Vignette so edges melt into #FFF8ED */}
      <rect width="1200" height="720" fill="url(#edge-fade)" pointerEvents="none" />
    </svg>
  );
}
