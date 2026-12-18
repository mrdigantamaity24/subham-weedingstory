import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { JANUARY_2027_DAYS } from '../data/weddingData';
import { AlpanaDivider, CornerFiligree, MangalGhatCrest } from './illustrations/BengaliMotifs';

export default function WeddingDate() {
  const { t, fmtDigits } = useLanguage();

  return (
    <section id="wedding-date" className="section-pad wash-ivory-peach">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: 'center', marginBottom: '2.75rem' }}
        >
          <span className="section-eyebrow">
            <Calendar size={14} color="#762B3D" />
            <span>{t.weddingDate.eyebrow}</span>
          </span>
          <h2 className="section-heading">{t.weddingDate.heading}</h2>
          <p className="section-sub">
            {t.weddingDate.subtitleBefore}{' '}
            <strong style={{ color: '#762B3D' }}>{t.dates.receptionDate}</strong>
            {t.weddingDate.subtitleAfter}
          </p>
          <AlpanaDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8 }}
          className="parchment-card wedding-date-card"
        >
          <CornerFiligree style={{ position: 'absolute', top: 12, left: 12, width: 48, height: 48, opacity: 0.6 }} />
          <CornerFiligree
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              width: 48,
              height: 48,
              opacity: 0.6,
              transform: 'scaleX(-1)',
            }}
          />

          <div className="wedding-date-grid">
            {/* Left Side: Reception Date Prominently Highlighted + Subtle Wedding Date */}
            <div className="wedding-date-info">
              <MangalGhatCrest className="date-crest" />

              <span
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#762B3D',
                  background: 'rgba(217, 160, 164, 0.3)',
                  border: '1px solid rgba(197, 164, 109, 0.55)',
                  padding: '0.25rem 0.9rem',
                  borderRadius: '999px',
                }}
              >
                {t.weddingDate.cardBadge}
              </span>

              <div
                className="font-serif-bn"
                style={{
                  fontSize: 'clamp(2.15rem, 4.6vw, 3.1rem)',
                  fontWeight: 700,
                  color: '#762B3D',
                  lineHeight: 1.24,
                  marginTop: '0.55rem',
                }}
              >
                {t.dates.receptionDate}
              </div>

              <div
                style={{
                  marginTop: '0.5rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.38rem 1.15rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg, #762B3D, #581D2C)',
                  border: '1px solid #C5A46D',
                  color: '#FFF8ED',
                  fontWeight: 600,
                  fontSize: '0.94rem',
                  boxShadow: '0 8px 18px -6px rgba(118, 43, 61, 0.4)',
                }}
              >
                <HeartHandshake size={16} color="#E7C88B" />
                <span>
                  {t.dates.receptionDay} • {t.weddingDate.receptionPillSuffix}
                </span>
              </div>

              {/* Subtle Secondary Wedding Date Reference */}
              <div
                style={{
                  marginTop: '1.15rem',
                  padding: '0.6rem 1.05rem',
                  borderRadius: '14px',
                  background: 'rgba(255, 253, 249, 0.85)',
                  border: '1px dashed rgba(197, 164, 109, 0.55)',
                  fontSize: '0.9rem',
                  color: '#6E5056',
                }}
              >
                <strong style={{ color: '#762B3D' }}>{t.weddingDate.weddingPrefix}</strong>{' '}
                {t.dates.weddingDate} ({t.dates.weddingDay})
              </div>

              <p
                style={{
                  marginTop: '0.9rem',
                  color: '#5F3F46',
                  fontSize: '0.95rem',
                  lineHeight: 1.75,
                  maxWidth: '340px',
                }}
              >
                {t.weddingDate.cardNote}
              </p>
            </div>

            {/* Right Side: Illustrated January 2027 Calendar (31st Highlighted!) */}
            <div className="calendar-box">
              <div className="calendar-header">
                <span className="font-serif-bn" style={{ fontWeight: 700, fontSize: '1.22rem', color: '#762B3D' }}>
                  {t.weddingDate.calendarMonth}
                </span>
                <span style={{ fontSize: '0.8rem', color: '#8A6741', fontWeight: 600 }}>
                  {t.weddingDate.calendarTag}
                </span>
              </div>

              <div className="calendar-weekdays">
                {t.weddingDate.weekdays.map((day) => (
                  <div key={day} className="calendar-weekday">
                    {day}
                  </div>
                ))}
              </div>

              <div className="calendar-days">
                {JANUARY_2027_DAYS.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} className="calendar-cell empty" />;
                  }
                  const isWedding = day === 29;
                  const isReception = day === 31;

                  return (
                    <div
                      key={day}
                      className={`calendar-cell ${isReception ? 'is-reception-primary' : ''} ${isWedding ? 'is-wedding-subtle' : ''}`}
                      title={
                        isReception
                          ? `${t.dates.receptionDate} — ${t.weddingDate.receptionTag}`
                          : isWedding
                            ? `${t.dates.weddingDate} — ${t.weddingDate.weddingTag}`
                            : undefined
                      }
                    >
                      <span>{fmtDigits(day)}</span>
                      {isReception && <span className="cell-tag primary">{t.weddingDate.receptionTag}</span>}
                      {isWedding && <span className="cell-tag subtle">{t.weddingDate.weddingTag}</span>}
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="calendar-legend">
                <span className="legend-item strong">
                  <span className="legend-dot reception-primary" /> {t.weddingDate.legendReception}
                </span>
                <span className="legend-item">
                  <span className="legend-dot wedding-subtle" /> {t.weddingDate.legendWedding}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .wedding-date-card {
          padding: 2.5rem 2.25rem;
        }
        .wedding-date-grid {
          display: grid;
          grid-template-columns: 1fr 1.12fr;
          gap: 2.25rem;
          align-items: center;
        }
        .wedding-date-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .date-crest {
          width: 82px;
          height: 75px;
          margin-bottom: 0.5rem;
        }
        .calendar-box {
          background: rgba(255, 253, 249, 0.9);
          border: 1px solid rgba(197, 164, 109, 0.45);
          border-radius: 20px;
          padding: 1.35rem 1.25rem;
          box-shadow: inset 0 0 24px rgba(243, 216, 199, 0.25);
        }
        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.75rem;
          margin-bottom: 0.75rem;
          border-bottom: 1px dashed rgba(197, 164, 109, 0.55);
        }
        .calendar-weekdays,
        .calendar-days {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 0.35rem;
          text-align: center;
        }
        .calendar-weekday {
          font-size: 0.8rem;
          font-weight: 600;
          color: #762B3D;
          padding-bottom: 0.35rem;
        }
        .calendar-cell {
          position: relative;
          min-height: 2.55rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          font-size: 0.95rem;
          color: #4A3237;
          font-weight: 500;
        }
        .calendar-cell.is-reception-primary {
          background: linear-gradient(135deg, #762B3D, #541B29);
          color: #FFF8ED;
          font-weight: 700;
          border: 2px solid #C5A46D;
          box-shadow: 0 8px 22px -5px rgba(118, 43, 61, 0.58), 0 0 0 3px rgba(197, 164, 109, 0.28);
          transform: scale(1.09);
          z-index: 2;
        }
        .calendar-cell.is-wedding-subtle {
          background: rgba(243, 216, 199, 0.35);
          color: #72555B;
          font-weight: 600;
          border: 1px dashed rgba(197, 164, 109, 0.65);
        }
        .cell-tag {
          font-size: 0.5rem;
          line-height: 1;
          margin-top: 2px;
        }
        .cell-tag.primary {
          color: #F6DFB0;
          font-weight: 600;
        }
        .cell-tag.subtle {
          color: #72555B;
        }
        .calendar-legend {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem 1.25rem;
          margin-top: 1.05rem;
          padding-top: 0.75rem;
          border-top: 1px dashed rgba(197, 164, 109, 0.4);
          font-size: 0.8rem;
          color: #5F3F46;
        }
        .legend-item {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
        .legend-item.strong {
          font-weight: 700;
          color: #762B3D;
        }
        .legend-dot {
          width: 11px;
          height: 11px;
          border-radius: 999px;
          display: inline-block;
        }
        .legend-dot.reception-primary {
          background: #762B3D;
          border: 1.5px solid #C5A46D;
        }
        .legend-dot.wedding-subtle {
          background: rgba(243, 216, 199, 0.65);
          border: 1px dashed #C5A46D;
        }
        @media (max-width: 780px) {
          .wedding-date-card {
            padding: 1.75rem 1.1rem;
          }
          .wedding-date-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
        @media (max-width: 440px) {
          .calendar-box {
            padding: 1rem 0.65rem;
            border-radius: 16px;
          }
          .calendar-weekdays,
          .calendar-days {
            gap: 0.2rem;
          }
          .calendar-cell {
            min-height: 2.25rem;
            font-size: 0.84rem;
            border-radius: 9px;
          }
          .cell-tag {
            font-size: 0.44rem;
          }
        }
      `}</style>
    </section>
  );
}
