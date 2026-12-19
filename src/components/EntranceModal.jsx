import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { useMusic } from '../context/useMusic';
import { AlpanaDivider, CornerFiligree, MangalGhatCrest } from './illustrations/BengaliMotifs';

/**
 * Luxury Bengali wedding entrance popup modal rendered via React portal
 * directly into document.body with z-index 999.
 */
export default function EntranceModal() {
  const { t } = useLanguage();
  const { entranceOpen, enterWithMusic, enterWithoutMusic } = useMusic();

  useEffect(() => {
    if (!entranceOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        enterWithoutMusic();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [entranceOpen, enterWithoutMusic]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {entranceOpen && (
        <motion.div
          key="wedding-entrance-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="entrance-modal-title"
          aria-describedby="entrance-modal-desc"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            backgroundColor: 'rgba(62, 23, 33, 0.56)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            overscrollBehavior: 'contain',
          }}
        >
          <motion.div
            key="wedding-entrance-card"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="parchment-card entrance-modal-card"
            style={{
              width: '100%',
              maxWidth: '490px',
              maxHeight: 'calc(100dvh - 2rem)',
              overflowY: 'auto',
              padding: '2.4rem 1.85rem 2.1rem',
              textAlign: 'center',
              background:
                'linear-gradient(155deg, rgba(255, 252, 246, 0.97) 0%, rgba(250, 239, 224, 0.95) 100%)',
              border: '1.5px solid rgba(197, 164, 109, 0.72)',
              boxShadow:
                '0 32px 80px -18px rgba(42, 11, 19, 0.55), 0 0 0 1px rgba(255, 248, 237, 0.5) inset',
            }}
          >
            {/* Four Ornate Corner Filigrees */}
            <CornerFiligree
              style={{ position: 'absolute', top: 12, left: 12, width: 46, height: 46, opacity: 0.72 }}
            />
            <CornerFiligree
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                width: 46,
                height: 46,
                opacity: 0.72,
                transform: 'scaleX(-1)',
              }}
            />
            <CornerFiligree
              style={{
                position: 'absolute',
                bottom: 12,
                left: 12,
                width: 46,
                height: 46,
                opacity: 0.72,
                transform: 'scaleY(-1)',
              }}
            />
            <CornerFiligree
              style={{
                position: 'absolute',
                bottom: 12,
                right: 12,
                width: 46,
                height: 46,
                opacity: 0.72,
                transform: 'scale(-1, -1)',
              }}
            />

            {/* Auspicious Bengali Mangal Ghat Crest */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.45rem' }}>
              <MangalGhatCrest style={{ width: '68px', height: '62px' }} />
            </div>

            {/* Eyebrow Pill */}
            <div>
              <span className="section-eyebrow">
                <Sparkles size={13} color="#C5A46D" />
                <span>{t.entrance.eyebrow}</span>
              </span>
            </div>

            {/* Couple Title */}
            <h2
              id="entrance-modal-title"
              className="font-serif-bn"
              style={{
                fontSize: 'clamp(1.85rem, 4.8vw, 2.45rem)',
                fontWeight: 700,
                color: '#762B3D',
                marginTop: '0.8rem',
                lineHeight: 1.25,
              }}
            >
              {t.entrance.title}
            </h2>

            <AlpanaDivider style={{ width: 'min(230px, 76%)', marginBlock: '0.55rem' }} />

            <p
              style={{
                fontSize: '0.95rem',
                fontWeight: 600,
                color: '#6E4C53',
                lineHeight: 1.65,
              }}
            >
              {t.entrance.subtitle}
            </p>

            <p
              id="entrance-modal-desc"
              style={{
                marginTop: '0.65rem',
                fontSize: '0.96rem',
                color: '#4A3237',
                lineHeight: 1.75,
                maxWidth: '380px',
                marginInline: 'auto',
              }}
            >
              {t.entrance.message}
            </p>

            {/* Action Buttons */}
            <div
              className="entrance-actions"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.7rem',
                marginTop: '1.5rem',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <motion.button
                type="button"
                onClick={enterWithMusic}
                whileHover={{ y: -1.5, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="entrance-btn-primary font-serif-bn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.55rem',
                  width: '100%',
                  padding: '0.88rem 1.35rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg, #762B3D 0%, #541B29 100%)',
                  color: '#FFF8ED',
                  border: '1.5px solid #C5A46D',
                  boxShadow: '0 12px 26px -10px rgba(118, 43, 61, 0.5)',
                  fontSize: '1.02rem',
                  fontWeight: 600,
                }}
              >
                <Volume2 size={18} color="#E7C88B" />
                <span>{t.entrance.withMusic}</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={enterWithoutMusic}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="entrance-btn-secondary font-serif-bn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  width: '100%',
                  padding: '0.78rem 1.25rem',
                  borderRadius: '999px',
                  background: 'rgba(255, 252, 246, 0.9)',
                  color: '#762B3D',
                  border: '1px solid rgba(197, 164, 109, 0.72)',
                  fontSize: '0.96rem',
                  fontWeight: 600,
                }}
              >
                <VolumeX size={17} color="#8A5D65" />
                <span>{t.entrance.withoutMusic}</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
