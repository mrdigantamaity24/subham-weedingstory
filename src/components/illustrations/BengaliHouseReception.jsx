import React from 'react';
import { motion } from 'framer-motion';

/**
 * Ghibli-inspired twilight storybook illustration of a traditional Bengali house
 * in rural Bengal decorated for a Boubhat wedding reception.
 */
export default function BengaliHouseReception({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 960 540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: '100%', height: 'auto', display: 'block', ...style }}
      role="img"
      aria-label="বরের নিজ বাসভবন — বৌভাত উৎসবের আলোকসজ্জায় সজ্জিত ঐতিহ্যবাহী বাঙালি বাড়ি"
    >
      <defs>
        <linearGradient id="rec-twilight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4F1E2B" />
          <stop offset="45%" stopColor="#762B3D" />
          <stop offset="78%" stopColor="#B86B72" />
          <stop offset="100%" stopColor="#F3D8C7" />
        </linearGradient>

        <radialGradient id="house-warm-aura" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFE9B5" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#E6B26C" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#762B3D" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="courtyard-ground" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6D584A" />
          <stop offset="45%" stopColor="#8E7563" />
          <stop offset="100%" stopColor="#5D2231" />
        </linearGradient>

        <linearGradient id="terracotta-roof" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9A4D3E" />
          <stop offset="100%" stopColor="#6F3228" />
        </linearGradient>

        <linearGradient id="house-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF5E4" />
          <stop offset="100%" stopColor="#EAD7BC" />
        </linearGradient>

        <radialGradient id="lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF8D6" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#F2B857" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F2B857" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Twilight Sky */}
      <rect width="960" height="540" rx="22" fill="url(#rec-twilight)" />
      <ellipse cx="480" cy="330" rx="440" ry="220" fill="url(#house-warm-aura)" />

      {/* Crescent Moon & Evening Stars */}
      <g transform="translate(805 84)">
        <circle cx="0" cy="0" r="24" fill="#FFF8DC" opacity="0.92" />
        <circle cx="10" cy="-6" r="21" fill="#5D2231" />
      </g>
      {[
        [140, 74],
        [235, 112],
        [345, 62],
        [635, 78],
        [720, 118],
        [875, 136],
      ].map(([sx, sy], i) => (
        <motion.circle
          key={i}
          cx={sx}
          cy={sy}
          r={i % 2 === 0 ? 2 : 1.5}
          fill="#FFF6D6"
          animate={{ opacity: [0.35, 0.95, 0.35] }}
          transition={{ duration: 2.8 + (i % 3), repeat: Infinity, delay: i * 0.4 }}
        />
      ))}

      {/* Belpahari Rolling Hills & Sal Forest Silhouette */}
      <path
        d="M0 325 Q140 248, 300 296 T620 282 T960 292 L960 410 L0 410 Z"
        fill="#4E3A41"
        opacity="0.65"
      />
      {/* Lush Sal & Banyan Trees flanking the home */}
      <g opacity="0.92">
        <path d="M90 400 V270" stroke="#4D372F" strokeWidth="14" strokeLinecap="round" />
        <circle cx="70" cy="245" r="56" fill="#5E7355" />
        <circle cx="122" cy="260" r="46" fill="#748B69" />
        <circle cx="38" cy="268" r="40" fill="#4D6145" />

        <path d="M860 400 V265" stroke="#4D372F" strokeWidth="14" strokeLinecap="round" />
        <circle cx="848" cy="240" r="58" fill="#5E7355" />
        <circle cx="898" cy="262" r="44" fill="#4D6145" />
        <circle cx="800" cy="268" r="42" fill="#748B69" />
      </g>

      {/* Courtyard Ground */}
      <path d="M0 398 L960 398 L960 540 L0 540 Z" fill="url(#courtyard-ground)" />
      {/* Warm Brick / Stone Path */}
      <path d="M405 408 L555 408 L630 540 L330 540 Z" fill="#9E7E6B" opacity="0.65" />

      {/* Traditional Courtyard Alpana Mandala */}
      <g transform="translate(480 475)" opacity="0.72">
        <ellipse cx="0" cy="0" rx="76" ry="26" stroke="#FFF8ED" strokeWidth="1.8" strokeDasharray="5 5" />
        <ellipse cx="0" cy="0" rx="52" ry="17" stroke="#FFF8ED" strokeWidth="1.5" />
        <ellipse cx="0" cy="0" rx="22" ry="7.5" fill="#FFF8ED" fillOpacity="0.22" stroke="#FFF8ED" strokeWidth="1.4" />
        <circle cx="-64" cy="0" r="2.2" fill="#FFF8ED" />
        <circle cx="64" cy="0" r="2.2" fill="#FFF8ED" />
      </g>

      {/* ==================== TRADITIONAL BENGALI COURTYARD HOUSE ==================== */}
      <g transform="translate(215 162)">
        {/* Upper Balustrade / Chhad Parapet */}
        <rect x="65" y="45" width="400" height="32" fill="#F2E1CA" stroke="#D3BA97" strokeWidth="1.5" />
        {/* Terracotta Roof Crown */}
        <path d="M38 56 L265 2 L492 56 Z" fill="url(#terracotta-roof)" />
        <path d="M52 56 L265 10 L478 56" stroke="#C5A46D" strokeWidth="2.5" fill="none" />
        {/* Decorative Gable Window */}
        <circle cx="265" cy="36" r="10" fill="#FFE7A6" stroke="#762B3D" strokeWidth="2" />

        {/* Main House Facade */}
        <rect x="60" y="76" width="410" height="164" fill="url(#house-wall)" stroke="#D5BC99" strokeWidth="1.5" />

        {/* Warm Glowing Windows (Left & Right) */}
        {[96, 388].map((wx, idx) => (
          <g key={idx} transform={`translate(${wx} 105)`}>
            <rect x="0" y="0" width="46" height="62" rx="22" fill="#FFD98E" stroke="#7B4333" strokeWidth="3" />
            <path d="M23 0 V62 M0 32 H46" stroke="#7B4333" strokeWidth="2.2" />
            {/* Wooden louvered shutters */}
            <rect x="-12" y="10" width="11" height="52" fill="#7D493A" />
            <rect x="47" y="10" width="11" height="52" fill="#7D493A" />
          </g>
        ))}

        {/* Pillared Arched Veranda (Baranda) */}
        <rect x="165" y="88" width="200" height="152" fill="#E8D2B4" />
        {/* Arches */}
        <path
          d="M175 240 V125 C175 102, 225 102, 225 125 V240"
          fill="#63302A"
          fillOpacity="0.22"
          stroke="#FFF8ED"
          strokeWidth="4"
        />
        <path
          d="M305 240 V125 C305 102, 355 102, 355 125 V240"
          fill="#63302A"
          fillOpacity="0.22"
          stroke="#FFF8ED"
          strokeWidth="4"
        />
        {/* Grand Central Carved Doorway */}
        <path d="M232 240 V120 C232 96, 298 96, 298 120 V240 Z" fill="#FFE7AD" stroke="#762B3D" strokeWidth="3.5" />
        <path d="M265 100 V240" stroke="#7B4333" strokeWidth="2" />

        {/* Veranda Steps */}
        <rect x="148" y="236" width="234" height="11" rx="2" fill="#D5BC9B" />
        <rect x="136" y="246" width="258" height="12" rx="2" fill="#C4A886" />

        {/* === WEDDING RECEPTION DECORATIONS === */}
        {/* Twinkling Fairy Light Drapes across Roof & Facade */}
        <path
          d="M42 58 Q152 94, 265 58 Q378 94, 488 58"
          stroke="#FFE8A3"
          strokeWidth="1.6"
          fill="none"
          opacity="0.75"
        />
        {[65, 105, 148, 192, 232, 298, 338, 382, 425, 465].map((lx, idx) => (
          <motion.g key={idx}>
            <circle cx={lx} cy={70 + (idx % 2 === 0 ? 12 : 4)} r="7" fill="url(#lamp-glow)" />
            <motion.circle
              cx={lx}
              cy={70 + (idx % 2 === 0 ? 12 : 4)}
              r="2.4"
              fill="#FFF7D0"
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.8 + (idx % 3) * 0.5, repeat: Infinity, delay: idx * 0.15 }}
            />
          </motion.g>
        ))}

        {/* Cascading Marigold & Jasmine Strings down the Pillars swaying gently */}
        {[172, 224, 306, 358].map((gx, i) => (
          <motion.g
            key={i}
            animate={{ rotate: [-1.8, 1.8, -1.8] }}
            transition={{ duration: 4.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${gx}px 94px` }}
          >
            <path d={`M${gx} 94 V224`} stroke="#FFF8ED" strokeWidth="4" strokeDasharray="1 8" strokeLinecap="round" />
            <path d={`M${gx} 98 V220`} stroke="#E89A3C" strokeWidth="5.5" strokeDasharray="1 16" strokeLinecap="round" />
          </motion.g>
        ))}

        {/* Floral Toran (তোরণ) Arch over Main Doorway */}
        <g transform="translate(265 104)">
          <path d="M-44 18 Q0 -12, 44 18" stroke="#6E865F" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M-42 20 Q0 -8, 42 20" stroke="#E89A3C" strokeWidth="5" strokeDasharray="2 7" strokeLinecap="round" fill="none" />
          <circle cx="0" cy="-2" r="7" fill="#B5383E" />
          <circle cx="0" cy="-2" r="3" fill="#FFE8A3" />
        </g>

        {/* Auspicious Banana Plantain Stems (কলাগাছ) & Mangal Ghat flanking the gate */}
        {[142, 388].map((bx, idx) => (
          <g key={idx} transform={`translate(${bx} 245)`}>
            {/* Banana stem */}
            <rect x="-5" y="-58" width="10" height="58" rx="3" fill="#7D9668" />
            {/* Lush Banana Leaves gently swaying */}
            <motion.g
              animate={{ rotate: idx === 0 ? [-2, 2.2, -2] : [2.2, -2, 2.2] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '0px -50px' }}
            >
              <path d="M0 -54 C-26 -72, -40 -58, -42 -42 C-24 -44, -10 -46, 0 -54 Z" fill="#8EA776" />
              <path d="M0 -54 C26 -72, 40 -58, 42 -42 C24 -44, 10 -46, 0 -54 Z" fill="#7B9464" />
              <path d="M0 -58 C-14 -84, 14 -84, 0 -58 Z" fill="#9BB384" />
            </motion.g>
            {/* Terracotta Mangal Ghat at base */}
            <ellipse cx="0" cy="4" rx="11" ry="10" fill="#B55B44" />
            <ellipse cx="0" cy="-4" rx="8" ry="2.2" fill="#FFF5E4" />
          </g>
        ))}

        {/* Glowing Earthen Lamps (প্রদীপ) along Veranda Steps */}
        {[168, 212, 318, 362].map((px, i) => (
          <g key={i} transform={`translate(${px} 234)`}>
            <circle cx="0" cy="-6" r="14" fill="url(#lamp-glow)" />
            <path d="M-6 0 Q0 6, 6 0 Z" fill="#A8523B" />
            <motion.path
              d="M0 -9 C3 -5, 3 -1, 0 0 C-3 -1, -3 -5, 0 -9 Z"
              fill="#FFE99B"
              animate={{ scaleY: [0.92, 1.12, 0.92], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
              style={{ transformOrigin: '0px 0px' }}
            />
          </g>
        ))}
      </g>

      {/* Foreground Hanging Marigold Corner Festoons */}
      <g opacity="0.92">
        <path d="M0 40 Q120 96, 235 0" stroke="#768B64" strokeWidth="4" fill="none" />
        <path d="M960 40 Q840 96, 725 0" stroke="#768B64" strokeWidth="4" fill="none" />
        {[48, 95, 145, 192].map((x, i) => (
          <circle key={`fl-${i}`} cx={x} cy={52 - i * 6} r="7" fill={i % 2 === 0 ? '#E89A3C' : '#F6DFB7'} />
        ))}
        {[912, 865, 815, 768].map((x, i) => (
          <circle key={`fr-${i}`} cx={x} cy={52 - i * 6} r="7" fill={i % 2 === 0 ? '#E89A3C' : '#F6DFB7'} />
        ))}
      </g>

      {/* Evening Courtyard Fireflies */}
      {[
        [185, 360],
        [285, 330],
        [670, 345],
        [780, 375],
        [470, 290],
      ].map(([fx, fy], idx) => (
        <motion.circle
          key={`ff-${idx}`}
          cx={fx}
          cy={fy}
          r="2.6"
          fill="#FFE89C"
          animate={{
            y: [0, -14, -4, -18, 0],
            x: [0, 8, -6, 4, 0],
            opacity: [0.25, 0.95, 0.45, 0.9, 0.25],
          }}
          transition={{ duration: 5 + idx * 0.6, repeat: Infinity, delay: idx * 0.4, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
}
