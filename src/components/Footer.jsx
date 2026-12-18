import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import SunsetCoupleArch from './illustrations/SunsetCoupleArch';
import { AlpanaDivider } from './illustrations/BengaliMotifs';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      style={{
        position: 'relative',
        paddingTop: '4.5rem',
        paddingBottom: '2.75rem',
        background:
          'linear-gradient(180deg, #FFF8ED 0%, #FBEDE2 60%, #F4DFD1 100%)',
        borderTop: '1px solid rgba(197, 164, 109, 0.3)',
        overflow: 'hidden',
      }}
    >
      <div className="container-wide" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          style={{ maxWidth: '820px', marginInline: 'auto' }}
        >
          <p
            className="font-serif-bn"
            style={{
              fontSize: 'clamp(1.35rem, 3.2vw, 2rem)',
              fontWeight: 600,
              color: '#762B3D',
              lineHeight: 1.55,
              maxWidth: '680px',
              marginInline: 'auto',
            }}
          >
            “{t.footer.blessingQuote}”
          </p>

          <AlpanaDivider />

          <div
            className="font-serif-bn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              fontSize: 'clamp(1.6rem, 3.6vw, 2.25rem)',
              fontWeight: 700,
              color: '#541B29',
              marginTop: '0.35rem',
            }}
          >
            <Heart size={20} color="#762B3D" fill="#D9A0A4" />
            <span>{t.footer.coupleSign}</span>
            <Heart size={20} color="#762B3D" fill="#D9A0A4" />
          </div>
        </motion.div>

        {/* Romantic Sunset Floral Arch Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.95, delay: 0.1 }}
          style={{ maxWidth: '940px', margin: '1.25rem auto 0' }}
        >
          <SunsetCoupleArch className="closing-arch-svg" />
        </motion.div>

        {/* Final Footer Sign-off */}
        <div
          style={{
            marginTop: '1.75rem',
            paddingTop: '1.35rem',
            borderTop: '1px dashed rgba(197, 164, 109, 0.55)',
            maxWidth: '520px',
            marginInline: 'auto',
          }}
        >
          <p
            className="font-serif-bn"
            style={{
              fontSize: '1.12rem',
              fontWeight: 600,
              color: '#762B3D',
            }}
          >
            {t.footer.footerLine}
          </p>
        </div>
      </div>

      <style>{`
        .closing-arch-svg {
          width: 100%;
          height: auto;
          border-radius: 26px;
        }
      `}</style>
    </footer>
  );
}
