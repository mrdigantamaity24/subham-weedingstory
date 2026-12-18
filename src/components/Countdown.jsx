import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';
import { COUPLE_DATA, RECEPTION_DATA, toBengaliDigits } from '../data/weddingData';
import { AlpanaDivider } from './illustrations/BengaliMotifs';

/**
 * Computes remaining days, hours, minutes, seconds until target local date/time.
 * Clamps all values at zero once the event begins.
 */
function getRemainingTime(targetDate) {
  const diffMs = targetDate.getTime() - Date.now();
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, started: false };
}

function formatPadBn(num) {
  return toBengaliDigits(String(num).padStart(2, '0'));
}

export default function Countdown() {
  const receptionTarget = new Date(2027, 0, 31, 0, 0, 0);
  const weddingTarget = new Date(2027, 0, 29, 0, 0, 0);

  const [receptionLeft, setReceptionLeft] = useState(() => getRemainingTime(receptionTarget));
  const [weddingLeft, setWeddingLeft] = useState(() => getRemainingTime(weddingTarget));

  useEffect(() => {
    const tick = () => {
      setReceptionLeft(getRemainingTime(new Date(2027, 0, 31, 0, 0, 0)));
      setWeddingLeft(getRemainingTime(new Date(2027, 0, 29, 0, 0, 0)));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const receptionUnits = [
    { label: 'দিন', value: toBengaliDigits(receptionLeft.days) },
    { label: 'ঘণ্টা', value: formatPadBn(receptionLeft.hours) },
    { label: 'মিনিট', value: formatPadBn(receptionLeft.minutes) },
    { label: 'সেকেন্ড', value: formatPadBn(receptionLeft.seconds) },
  ];

  const weddingUnits = [
    { label: 'দিন', value: toBengaliDigits(weddingLeft.days) },
    { label: 'ঘণ্টা', value: formatPadBn(weddingLeft.hours) },
    { label: 'মিনিট', value: formatPadBn(weddingLeft.minutes) },
    { label: 'সেকেন্ড', value: formatPadBn(weddingLeft.seconds) },
  ];

  return (
    <section id="countdown" className="section-pad wash-ivory-peach">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <span className="section-eyebrow">
            <Clock size={14} color="#762B3D" />
            <span>সময় গণনা</span>
          </span>
          <h2 className="section-heading">আর মাত্র কিছুদিনের অপেক্ষা</h2>
          <p className="section-sub">
            শুভ বৌভাত উৎসবের মধুর ক্ষণ এগিয়ে আসছে প্রতিটি মুহূর্তে।
          </p>
          <AlpanaDivider />
        </motion.div>

        {/* PRIMARY HIGHLIGHTED COUNTDOWN: Reception (31 January 2027) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75 }}
          className="countdown-reception-primary"
        >
          <div style={{ textAlign: 'center', marginBottom: '1.45rem' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.32rem 1rem',
                borderRadius: '999px',
                background: 'rgba(197, 164, 109, 0.2)',
                border: '1px solid rgba(229, 207, 164, 0.58)',
                color: '#F6E2BA',
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              <Sparkles size={14} color="#E7C88B" />
              <span>আমন্ত্রিত উৎসব — শুভ বৌভাত</span>
            </span>

            <div
              style={{
                fontFamily: 'var(--font-serif-bn)',
                fontSize: 'clamp(1.35rem, 3.2vw, 1.85rem)',
                fontWeight: 700,
                color: '#FFF8ED',
                marginTop: '0.6rem',
              }}
            >
              {RECEPTION_DATA.dateDisplay} ({RECEPTION_DATA.dayDisplay})
            </div>

            {receptionLeft.started && (
              <div style={{ marginTop: '0.35rem', color: '#F6E2BA', fontWeight: 600 }}>
                শুভ বৌভাত উৎসব শুরু হয়েছে!
              </div>
            )}
          </div>

          <div className="countdown-grid">
            {receptionUnits.map((unit) => (
              <div key={unit.label} className="countdown-tile-royal">
                <motion.span
                  key={unit.value}
                  initial={{ opacity: 0.6, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="countdown-number-royal"
                >
                  {unit.value}
                </motion.span>
                <span className="countdown-label-royal">{unit.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* SECONDARY COUNTDOWN STRIP: Wedding (29 January 2027) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, delay: 0.14 }}
          className="parchment-card wedding-countdown-strip"
        >
          <div className="wed-strip-head">
            <span style={{ color: '#762B3D', fontWeight: 700 }}>
              শুভ বিবাহ — {COUPLE_DATA.weddingDateDisplay}
            </span>
            <span style={{ fontSize: '0.84rem', color: '#6E5056' }}>
              {weddingLeft.started ? 'শুভ মুহূর্ত শুরু হয়েছে!' : `${COUPLE_DATA.weddingDayDisplay}`}
            </span>
          </div>

          <div className="wed-strip-units">
            {weddingUnits.map((unit) => (
              <div key={unit.label} className="wed-strip-tile">
                <span className="wed-strip-num">{unit.value}</span>
                <span className="wed-strip-lbl">{unit.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        .countdown-reception-primary {
          max-width: 840px;
          margin-inline: auto;
          padding: 2.3rem 1.85rem;
          border-radius: 28px;
          background: linear-gradient(155deg, #6E2436 0%, #521A28 100%);
          border: 2px solid #C5A46D;
          box-shadow: 0 22px 54px -16px rgba(72, 20, 34, 0.45), 0 0 0 4px rgba(197, 164, 109, 0.16);
          position: relative;
        }
        .countdown-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
        }
        .countdown-tile-royal {
          background: linear-gradient(160deg, rgba(255, 250, 240, 0.96) 0%, rgba(247, 232, 214, 0.94) 100%);
          border: 1.5px solid #C5A46D;
          border-radius: 20px;
          padding: 1.25rem 0.65rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 26px -12px rgba(28, 7, 12, 0.45);
        }
        .countdown-number-royal {
          font-family: var(--font-serif-bn);
          font-size: clamp(2rem, 4.8vw, 3.05rem);
          font-weight: 700;
          color: #762B3D;
          line-height: 1.15;
        }
        .countdown-label-royal {
          margin-top: 0.3rem;
          font-size: 0.95rem;
          font-weight: 600;
          color: #5F3F46;
        }
        .wedding-countdown-strip {
          max-width: 840px;
          margin: 1.4rem auto 0;
          padding: 1.25rem 1.75rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .wed-strip-head {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          font-family: var(--font-serif-bn);
          font-size: 1.05rem;
        }
        .wed-strip-units {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex-wrap: wrap;
        }
        .wed-strip-tile {
          background: rgba(255, 253, 249, 0.9);
          border: 1px solid rgba(197, 164, 109, 0.5);
          border-radius: 13px;
          padding: 0.48rem 0.85rem;
          min-width: 64px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .wed-strip-num {
          font-family: var(--font-serif-bn);
          font-size: 1.32rem;
          font-weight: 700;
          color: #762B3D;
          line-height: 1.15;
        }
        .wed-strip-lbl {
          font-size: 0.74rem;
          color: #6E5056;
        }
        @media (max-width: 640px) {
          .countdown-reception-primary {
            padding: 1.65rem 0.95rem;
            border-radius: 22px;
          }
          .countdown-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.75rem;
          }
          .wedding-countdown-strip {
            flex-direction: column;
            justify-content: center;
            text-align: center;
            padding: 1.25rem 0.95rem;
            border-radius: 20px;
          }
          .wed-strip-units {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            width: 100%;
            gap: 0.45rem;
          }
          .wed-strip-tile {
            min-width: 0;
            padding: 0.45rem 0.25rem;
          }
          .wed-strip-num {
            font-size: 1.18rem;
          }
        }
      `}</style>
    </section>
  );
}
