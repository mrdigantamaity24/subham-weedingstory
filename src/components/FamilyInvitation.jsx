import React from 'react';
import { motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { COUPLE_DATA, INVITATION_DATA, RECEPTION_DATA } from '../data/weddingData';
import { AlpanaDivider, CornerFiligree, MangalGhatCrest } from './illustrations/BengaliMotifs';

export default function FamilyInvitation() {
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
            <span>প্রীতি ও শুভেচ্ছা বার্তা</span>
          </span>

          <h2 className="section-heading" style={{ marginTop: '0.9rem' }}>
            {INVITATION_DATA.heading}
          </h2>

          <AlpanaDivider />

          <p className="invitation-body">{INVITATION_DATA.description}</p>

          {/* Traditional Dual-Date Summary Strip — Reception Highlighted */}
          <div className="invitation-summary">
            <div className="inv-pill highlight">
              <span className="inv-pill-label">শুভ বৌভাত • সাদর আমন্ত্রণ</span>
              <span className="inv-pill-val">{RECEPTION_DATA.dateDisplay}</span>
              <span className="inv-pill-day">{RECEPTION_DATA.dayDisplay}</span>
            </div>
            <div className="inv-pill subtle">
              <span className="inv-pill-label">শুভ বিবাহ</span>
              <span className="inv-pill-val">{COUPLE_DATA.weddingDateDisplay}</span>
              <span className="inv-pill-day">{COUPLE_DATA.weddingDayDisplay}</span>
            </div>
          </div>

          {/* Floral Ribbon Sign-off */}
          <div
            style={{
              marginTop: '1.75rem',
              fontFamily: 'var(--font-serif-bn)',
              fontSize: '1.15rem',
              fontWeight: 600,
              color: '#762B3D',
            }}
          >
            বিনীত নিবেদক — দাস ও দে পরিবারবর্গ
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
          font-family: var(--font-serif-bn);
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
