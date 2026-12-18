import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck2, Home, MapPin, Navigation, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { RECEPTION_MAP_URL } from '../data/weddingData';
import BengaliHouseReception from './illustrations/BengaliHouseReception';
import { AlpanaDivider, CornerFiligree } from './illustrations/BengaliMotifs';

export default function Reception() {
  const { t } = useLanguage();

  return (
    <section
      id="reception"
      className="section-pad"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background:
          'linear-gradient(165deg, #541B29 0%, #762B3D 48%, #5D1F2E 100%)',
        color: '#FFF8ED',
      }}
    >
      {/* Subtle Golden & Rose Radial Ambient Glows */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 20% 20%, rgba(197, 164, 109, 0.22) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(217, 160, 164, 0.2) 0%, transparent 46%)',
        }}
      />

      {/* Subtle Floating Golden Blossoms inside Reception Section */}
      {[
        { left: '8%', top: '14%', delay: 0 },
        { left: '88%', top: '18%', delay: 1.1 },
        { left: '12%', top: '82%', delay: 0.6 },
        { left: '90%', top: '76%', delay: 1.6 },
      ].map((pos, idx) => (
        <motion.div
          key={idx}
          aria-hidden="true"
          animate={{ y: [0, -12, 0], rotate: [0, 15, 0], opacity: [0.35, 0.72, 0.35] }}
          transition={{ duration: 4.5 + idx * 0.5, repeat: Infinity, delay: pos.delay, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: pos.left,
            top: pos.top,
            pointerEvents: 'none',
          }}
        >
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="7" r="4" fill="#E5CFA4" fillOpacity="0.45" />
            <circle cx="21" cy="14" r="4" fill="#D9A0A4" fillOpacity="0.45" />
            <circle cx="14" cy="21" r="4" fill="#E5CFA4" fillOpacity="0.45" />
            <circle cx="7" cy="14" r="4" fill="#D9A0A4" fillOpacity="0.45" />
            <circle cx="14" cy="14" r="2.8" fill="#FFF8ED" fillOpacity="0.7" />
          </svg>
        </motion.div>
      ))}

      <div className="container-wide" style={{ position: 'relative', zIndex: 5 }}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.38rem 1.15rem',
              borderRadius: '999px',
              background: 'rgba(197, 164, 109, 0.18)',
              border: '1px solid rgba(229, 207, 164, 0.55)',
              color: '#F6E2BA',
              fontSize: '0.88rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
            }}
          >
            <Sparkles size={14} color="#E7C88B" />
            <span>{t.reception.eyebrow}</span>
          </span>

          <h2
            style={{
              fontSize: 'clamp(2.15rem, 4.8vw, 3.35rem)',
              fontWeight: 700,
              color: '#FFF8ED',
              marginTop: '0.85rem',
              lineHeight: 1.28,
            }}
          >
            {t.reception.heading}
          </h2>

          <AlpanaDivider color="#E5CFA4" accent="#F3D8C7" />
        </motion.div>

        {/* Royal Decorative Invitation Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="reception-royal-card"
        >
          <CornerFiligree color="#E5CFA4" style={{ position: 'absolute', top: 14, left: 14, width: 54, height: 54, opacity: 0.78 }} />
          <CornerFiligree
            color="#E5CFA4"
            style={{
              position: 'absolute',
              top: 14,
              right: 14,
              width: 54,
              height: 54,
              opacity: 0.78,
              transform: 'scaleX(-1)',
            }}
          />
          <CornerFiligree
            color="#E5CFA4"
            style={{
              position: 'absolute',
              bottom: 14,
              left: 14,
              width: 54,
              height: 54,
              opacity: 0.78,
              transform: 'scaleY(-1)',
            }}
          />
          <CornerFiligree
            color="#E5CFA4"
            style={{
              position: 'absolute',
              bottom: 14,
              right: 14,
              width: 54,
              height: 54,
              opacity: 0.78,
              transform: 'scale(-1, -1)',
            }}
          />

          {/* Prominent Date Highlight Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="reception-date-banner"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#E8CC93', fontSize: '0.95rem', fontWeight: 600 }}>
              <CalendarCheck2 size={18} />
              <span>{t.reception.dateLabel}</span>
            </div>
            <div className="reception-date-big font-serif-bn">{t.dates.receptionDate}</div>
          </motion.div>

          {/* Content Grid: House Illustration + Venue & Address */}
          <div className="reception-content-grid">
            {/* Traditional Bengali House Decorated for Wedding */}
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.4 }}
              className="reception-illustration-wrap"
            >
              <BengaliHouseReception className="reception-house-svg" />
            </motion.div>

            {/* Venue & Address Card */}
            <div className="reception-details-box">
              <div className="venue-badge">
                <Home size={18} color="#762B3D" />
                <span>{t.reception.venueBadge}</span>
              </div>

              <h3 className="venue-title">{t.reception.venueTitle}</h3>

              <div className="address-block">
                <MapPin size={21} color="#C5A46D" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <div>
                  <div style={{ fontSize: '0.84rem', color: '#8A5D65', fontWeight: 600, marginBottom: '0.2rem' }}>
                    {t.reception.addressLabel}
                  </div>
                  <p className="address-text">{t.reception.address}</p>
                </div>
              </div>

              <div style={{ marginTop: '1.6rem' }}>
                <motion.a
                  href={RECEPTION_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="map-cta-button font-serif-bn"
                >
                  <Navigation size={18} />
                  <span>{t.reception.mapButtonLabel}</span>
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .reception-royal-card {
          position: relative;
          background: linear-gradient(155deg, rgba(64, 19, 30, 0.92) 0%, rgba(92, 29, 45, 0.96) 100%);
          border: 1.5px solid rgba(197, 164, 109, 0.72);
          border-radius: 30px;
          padding: 2.6rem 2.4rem;
          box-shadow: var(--shadow-royal);
        }
        .reception-royal-card::after {
          content: '';
          position: absolute;
          inset: 10px;
          border-radius: 22px;
          border: 1px dashed rgba(229, 207, 164, 0.35);
          pointer-events: none;
        }
        .reception-date-banner {
          max-width: 640px;
          margin-inline: auto;
          margin-bottom: 2.4rem;
          padding: 1.35rem 1.75rem;
          border-radius: 22px;
          text-align: center;
          background: linear-gradient(135deg, rgba(197, 164, 109, 0.2) 0%, rgba(255, 248, 237, 0.08) 100%);
          border: 1.5px solid rgba(229, 207, 164, 0.72);
          box-shadow: 0 12px 32px -12px rgba(0, 0, 0, 0.35);
        }
        .reception-date-big {
          font-family: var(--font-serif-bn);
          font-size: clamp(2.25rem, 5.8vw, 3.65rem);
          font-weight: 700;
          color: #FFF8ED;
          text-shadow: 0 4px 18px rgba(197, 164, 109, 0.38);
          line-height: 1.25;
          margin-top: 0.35rem;
        }
        .reception-content-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          gap: 2.2rem;
          align-items: center;
        }
        .reception-illustration-wrap {
          border-radius: 22px;
          overflow: hidden;
          border: 1.5px solid rgba(229, 207, 164, 0.65);
          box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.45);
        }
        .reception-house-svg {
          width: 100%;
          height: auto;
        }
        .reception-details-box {
          background: linear-gradient(155deg, #FFF8ED 0%, #F9ECDA 100%);
          color: #4A3237;
          border-radius: 24px;
          padding: 2rem 1.85rem;
          border: 1.5px solid #C5A46D;
          box-shadow: 0 16px 38px -14px rgba(32, 8, 14, 0.45);
          position: relative;
        }
        .venue-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.3rem 0.95rem;
          border-radius: 999px;
          background: rgba(217, 160, 164, 0.32);
          border: 1px solid rgba(197, 164, 109, 0.55);
          color: #762B3D;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .venue-title {
          font-family: var(--font-serif-bn);
          font-size: clamp(1.65rem, 3.2vw, 2.2rem);
          font-weight: 700;
          color: #762B3D;
          margin-top: 0.85rem;
          line-height: 1.3;
        }
        .address-block {
          display: flex;
          align-items: flex-start;
          gap: 0.7rem;
          margin-top: 1.15rem;
          padding: 1rem 1.05rem;
          border-radius: 16px;
          background: rgba(255, 253, 249, 0.85);
          border: 1px solid rgba(197, 164, 109, 0.4);
        }
        .address-text {
          font-size: 1.03rem;
          font-weight: 500;
          color: #3E1F27;
          line-height: 1.7;
        }
        .map-cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          width: 100%;
          padding: 0.95rem 1.5rem;
          border-radius: 999px;
          background: linear-gradient(135deg, #762B3D 0%, #581D2C 100%);
          color: #FFF8ED;
          border: 1.5px solid #C5A46D;
          font-family: var(--font-serif-bn);
          font-size: 1.05rem;
          font-weight: 600;
          box-shadow: 0 12px 26px -10px rgba(118, 43, 61, 0.55);
          transition: box-shadow 0.25s ease;
        }
        .map-cta-button:hover {
          box-shadow: 0 16px 32px -10px rgba(118, 43, 61, 0.7);
        }
        @media (max-width: 880px) {
          .reception-royal-card {
            padding: 2rem 1.15rem;
            border-radius: 24px;
          }
          .reception-royal-card::after {
            inset: 7px;
            border-radius: 18px;
          }
          .reception-content-grid {
            grid-template-columns: 1fr;
            gap: 1.4rem;
          }
          .reception-details-box {
            padding: 1.5rem 1.15rem;
            border-radius: 18px;
          }
        }
        @media (max-width: 480px) {
          .reception-royal-card {
            padding: 1.75rem 0.9rem;
          }
          .reception-date-banner {
            padding: 1rem 0.85rem;
            margin-bottom: 1.5rem;
            border-radius: 16px;
          }
          .reception-illustration-wrap {
            border-radius: 16px;
          }
          .address-block {
            padding: 0.85rem 0.85rem;
          }
          .address-text {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </section>
  );
}
