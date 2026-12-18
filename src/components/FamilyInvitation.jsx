import React from 'react';
import { motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { AlpanaDivider, CornerFiligree, MangalGhatCrest } from './illustrations/BengaliMotifs';

export default function FamilyInvitation() {
  const { t } = useLanguage();

  return (
    <section id="invitation" className="section-pad wash-sage-rose">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8 }}
          className="parchment-card invitation-card"
        >
          <CornerFiligree style={{ position: 'absolute', top: 14, left: 14, width: 56, height: 56, opacity: 0.68 }} />
          <CornerFiligree
            style={{
              position: 'absolute',
              top: 14,
              right: 14,
              width: 56,
              height: 56,
              opacity: 0.68,
              transform: 'scaleX(-1)',
            }}
          />
          <CornerFiligree
            style={{
              position: 'absolute',
              bottom: 14,
              left: 14,
              width: 56,
              height: 56,
              opacity: 0.68,
              transform: 'scaleY(-1)',
            }}
          />
          <CornerFiligree
            style={{
              position: 'absolute',
              bottom: 14,
              right: 14,
              width: 56,
              height: 56,
              opacity: 0.68,
              transform: 'scale(-1, -1)',
            }}
          />

          {/* Decorative Botanical Sprig Header */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.6rem' }}>
            <MangalGhatCrest className="inv-crest" />
          </div>

          <span className="section-eyebrow">
            <MailOpen size={14} color="#762B3D" />
            <span>{t.invitation.eyebrow}</span>
          </span>

          <h2 className="section-heading" style={{ marginTop: '0.9rem' }}>
            {t.invitation.heading}
          </h2>

          <AlpanaDivider />

          <p className="invitation-body">{t.invitation.description}</p>

          {/* Traditional Dual-Date Summary Strip — Reception Highlighted */}
          <div className="invitation-summary">
            <div className="inv-pill highlight">
              <span className="inv-pill-label">{t.invitation.receptionLabel}</span>
              <span className="inv-pill-val font-serif-bn">{t.dates.receptionDate}</span>
              <span className="inv-pill-day">{t.dates.receptionDay}</span>
            </div>
            <div className="inv-pill subtle">
              <span className="inv-pill-label">{t.invitation.weddingLabel}</span>
              <span className="inv-pill-val font-serif-bn">{t.dates.weddingDate}</span>
              <span className="inv-pill-day">{t.dates.weddingDay}</span>
            </div>
          </div>

          {/* Floral Ribbon Sign-off */}
          <div
            className="font-serif-bn"
            style={{
              marginTop: '1.75rem',
              fontSize: '1.18rem',
              fontWeight: 600,
              color: '#762B3D',
            }}
          >
            {t.invitation.signOff}
          </div>
        </motion.div>
      </div>

      <style>{`
        .invitation-card {
          padding: 3.2rem 2.4rem;
          text-align: center;
          max-width: 820px;
          margin-inline: auto;
        }
        .inv-crest {
          width: 82px;
          height: 75px;
        }
        .invitation-body {
          margin-top: 1.15rem;
          font-size: clamp(1.04rem, 2.2vw, 1.22rem);
          line-height: 1.95;
          color: #4A3237;
          max-width: 640px;
          margin-inline: auto;
        }
        .invitation-summary {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1rem;
          margin-top: 1.9rem;
        }
        .inv-pill {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0.9rem 1.75rem;
          border-radius: 18px;
          background: rgba(255, 253, 249, 0.85);
          border: 1px dashed rgba(197, 164, 109, 0.55);
          min-width: 220px;
        }
        .inv-pill.highlight {
          background: linear-gradient(135deg, #762B3D 0%, #541B29 100%);
          border: 2px solid #C5A46D;
          box-shadow: 0 12px 26px -10px rgba(118, 43, 61, 0.45);
        }
        .inv-pill.highlight .inv-pill-label {
          color: #F6E2BA;
        }
        .inv-pill.highlight .inv-pill-val {
          color: #FFF8ED;
          font-size: 1.42rem;
        }
        .inv-pill.highlight .inv-pill-day {
          color: #F3D8C7;
        }
        .inv-pill-label {
          font-size: 0.84rem;
          font-weight: 600;
          color: #8A5D65;
        }
        .inv-pill-val {
          font-size: 1.2rem;
          font-weight: 700;
          color: #762B3D;
          margin-top: 0.15rem;
        }
        .inv-pill-day {
          font-size: 0.8rem;
          color: #6E5056;
        }
        @media (max-width: 640px) {
          .invitation-card {
            padding: 2.3rem 1.25rem;
          }
          .inv-pill {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
