import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarHeart, ChevronDown, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import HeroCountrysideScene from './illustrations/HeroCountrysideScene';
import { AlpanaDivider, CornerFiligree, MangalGhatCrest } from './illustrations/BengaliMotifs';

export default function Hero() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  const scrollToStory = () => {
    const el = document.getElementById('story');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToReception = () => {
    const el = document.getElementById('reception');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero-section"
      style={{
        position: 'relative',
        minHeight: '100svh',
        paddingTop: '4.9rem',
        paddingBottom: '2.75rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 50% 18%, rgba(243, 216, 199, 0.65) 0%, rgba(255, 248, 237, 0.96) 58%, #FFF8ED 100%)',
      }}
    >
      {/* Decorative Soft Corner Watercolor Washes */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-8%',
          left: '-10%',
          width: '380px',
          height: '380px',
          borderRadius: '999px',
          background: 'radial-gradient(circle, rgba(217,160,164,0.22) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '-8%',
          width: '420px',
          height: '420px',
          borderRadius: '999px',
          background: 'radial-gradient(circle, rgba(167,181,154,0.22) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 10 }}>
        {/* Invitation Card Frame Wrapping Hero Header */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        >
          <div
            className="hero-inner-frame"
            style={{
              maxWidth: '860px',
              marginInline: 'auto',
              textAlign: 'center',
              position: 'relative',
              padding: '2rem 1.4rem 1.25rem',
            }}
          >
            {/* Subtle Gold Corner Motifs */}
            <CornerFiligree
              className="hidden-xs"
              style={{ position: 'absolute', top: 0, left: 0, width: 56, height: 56, opacity: 0.7 }}
            />
            <CornerFiligree
              className="hidden-xs"
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: 56,
                height: 56,
                opacity: 0.7,
                transform: 'scaleX(-1)',
              }}
            />

            {/* Auspicious Bengali Mangal Ghat Emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.4rem' }}
            >
              <MangalGhatCrest className="mangal-crest" />
            </motion.div>

            {/* Concept Line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              style={{ marginBottom: '0.65rem' }}
            >
              <span className="section-eyebrow">
                <Sparkles size={14} color="#C5A46D" />
                <span>{t.hero.conceptTitle}</span>
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28 }}
              style={{
                fontFamily: 'var(--font-serif-bn)',
                fontSize: 'clamp(2.4rem, 6vw, 4.2rem)',
                fontWeight: 700,
                color: '#762B3D',
                letterSpacing: '0.02em',
                lineHeight: 1.2,
              }}
            >
              {t.hero.heading}
            </motion.h1>

            <AlpanaDivider className="hero-divider" />

            {/* Couple's Names */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.38 }}
              className="hero-couple-names-row"
              style={{
                display: 'flex',
                flexWrap: 'nowrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'clamp(0.45rem, 2vw, 1.15rem)',
                marginTop: '0.6rem',
              }}
            >
              <span
                className="font-serif-bn hero-couple-name"
                style={{
                  fontSize: 'clamp(1.18rem, 4.7vw, 2.75rem)',
                  fontWeight: 600,
                  color: '#4F1E2A',
                  whiteSpace: 'nowrap',
                }}
              >
                {t.hero.groomName}
              </span>
              <span
                className="font-serif-bn hero-couple-connector"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 'clamp(1.65rem, 5.2vw, 2.4rem)',
                  height: 'clamp(1.65rem, 5.2vw, 2.4rem)',
                  flexShrink: 0,
                  borderRadius: '999px',
                  border: '1px solid rgba(197, 164, 109, 0.75)',
                  background: 'rgba(243, 216, 199, 0.5)',
                  fontSize: 'clamp(0.82rem, 2.6vw, 1.15rem)',
                  color: '#762B3D',
                  fontWeight: 600,
                }}
              >
                {t.hero.connector}
              </span>
              <span
                className="font-serif-bn hero-couple-name"
                style={{
                  fontSize: 'clamp(1.18rem, 4.7vw, 2.75rem)',
                  fontWeight: 600,
                  color: '#4F1E2A',
                  whiteSpace: 'nowrap',
                }}
              >
                {t.hero.brideName}
              </span>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              style={{
                marginTop: '1rem',
                fontSize: 'clamp(1rem, 2.2vw, 1.18rem)',
                color: '#5F3F46',
                maxWidth: '640px',
                marginInline: 'auto',
                lineHeight: 1.8,
              }}
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Primary Highlighted Invitation Date Badge: Reception (31 Jan 2027) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.58 }}
              style={{
                marginTop: '1.35rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.6rem',
              }}
            >
              <motion.button
                type="button"
                onClick={scrollToReception}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="font-serif-bn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.55rem',
                  padding: '0.78rem 1.75rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg, #762B3D 0%, #541B29 100%)',
                  color: '#FFF8ED',
                  border: '2px solid #C5A46D',
                  boxShadow: '0 14px 32px -8px rgba(118, 43, 61, 0.48), 0 0 0 4px rgba(197, 164, 109, 0.18)',
                  fontSize: 'clamp(1.04rem, 2.4vw, 1.28rem)',
                  fontWeight: 700,
                }}
              >
                <CalendarHeart size={20} color="#E7C88B" />
                <span>
                  {t.hero.receptionPillPrefix} {t.dates.receptionDate}
                </span>
              </motion.button>

              <span
                style={{
                  fontSize: '0.88rem',
                  color: '#6E5056',
                  background: 'rgba(255, 253, 249, 0.75)',
                  border: '1px solid rgba(197, 164, 109, 0.35)',
                  padding: '0.25rem 0.95rem',
                  borderRadius: '999px',
                }}
              >
                {t.hero.weddingNotePrefix} {t.dates.weddingDate} ({t.dates.weddingDay})
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Illustrated Storybook Countryside Scene */}
        <motion.div
          style={{
            y: sceneY,
            maxWidth: '1000px',
            marginInline: 'auto',
            marginTop: '0.5rem',
            position: 'relative',
          }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
        >
          <HeroCountrysideScene className="hero-illustration-svg" />
        </motion.div>

        {/* Elegant Scroll-down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          style={{ display: 'flex', justifyContent: 'center', marginTop: '0.5rem' }}
        >
          <motion.button
            type="button"
            onClick={scrollToStory}
            aria-label={t.hero.scrollAria}
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.2rem',
              background: 'transparent',
              border: 'none',
              color: '#762B3D',
              fontSize: '0.85rem',
              fontWeight: 500,
              padding: '0.5rem 1rem',
            }}
          >
            <span>{t.hero.scrollLabel}</span>
            <ChevronDown size={20} color="#C5A46D" />
          </motion.button>
        </motion.div>
      </div>

      <style>{`
        .mangal-crest {
          width: 72px;
          height: 66px;
        }
        .hero-divider {
          margin-block: 0.45rem;
          width: min(280px, 78%);
        }
        .hero-illustration-svg {
          width: 100%;
          height: auto;
          border-radius: 28px;
        }
        @media (max-width: 640px) {
          .hero-section {
            min-height: auto !important;
            padding-top: 4.5rem !important;
            padding-bottom: 2rem !important;
          }
          .hero-inner-frame {
            padding: 1.2rem 0.35rem 1rem !important;
          }
          .hidden-xs {
            display: none !important;
          }
          .mangal-crest {
            width: 56px !important;
            height: 52px !important;
          }
          .hero-illustration-svg {
            border-radius: 18px;
          }
        }
      `}</style>
    </section>
  );
}
