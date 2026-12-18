import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import GroomPortrait from './illustrations/GroomPortrait';
import BridePortrait from './illustrations/BridePortrait';
import { AlpanaDivider, CornerFiligree } from './illustrations/BengaliMotifs';

function PortraitCard({ person, labels, PortraitComponent, accentColor, delay }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.75, delay, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="parchment-card portrait-story-card"
      style={{
        padding: '2.2rem 1.75rem 2rem',
        textAlign: 'center',
        transition: 'box-shadow 0.35s ease',
      }}
    >
      <CornerFiligree
        color={accentColor}
        style={{ position: 'absolute', top: 10, left: 10, width: 44, height: 44, opacity: 0.55 }}
      />
      <CornerFiligree
        color={accentColor}
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          width: 44,
          height: 44,
          opacity: 0.55,
          transform: 'scaleX(-1)',
        }}
      />

      <span
        style={{
          display: 'inline-block',
          fontSize: '0.82rem',
          fontWeight: 600,
          letterSpacing: '0.04em',
          color: '#762B3D',
          background: 'rgba(243, 216, 199, 0.48)',
          border: '1px solid rgba(197, 164, 109, 0.42)',
          padding: '0.28rem 0.9rem',
          borderRadius: '999px',
          marginBottom: '1rem',
        }}
      >
        {person.roleLabel}
      </span>

      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.35 }}
        style={{ maxWidth: '280px', marginInline: 'auto', marginBottom: '1.1rem' }}
      >
        <PortraitComponent />
      </motion.div>

      <h3
        style={{
          fontSize: 'clamp(1.5rem, 3vw, 1.95rem)',
          fontWeight: 700,
          color: '#762B3D',
        }}
      >
        {person.name}
      </h3>

      <AlpanaDivider className="card-divider" />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem',
          marginTop: '0.75rem',
          fontSize: '1.02rem',
          color: '#4A3237',
        }}
      >
        <p>
          <strong style={{ color: '#762B3D', fontWeight: 600 }}>{labels.nameLabel}</strong> {person.name}
        </p>
        <p>
          <strong style={{ color: '#762B3D', fontWeight: 600 }}>{labels.fatherLabel}</strong> {person.father}
        </p>
        <p>
          <strong style={{ color: '#762B3D', fontWeight: 600 }}>{labels.motherLabel}</strong> {person.mother}
        </p>
      </div>

      <p
        style={{
          marginTop: '1.15rem',
          fontSize: '0.94rem',
          color: '#6E5056',
          lineHeight: 1.75,
          maxWidth: '340px',
          marginInline: 'auto',
          fontStyle: 'italic',
        }}
      >
        “{person.note}”
      </p>
    </motion.article>
  );
}

export default function LoveStory() {
  const { t } = useLanguage();

  return (
    <section id="story" className="section-pad wash-sage-rose">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <span className="section-eyebrow">
            <Heart size={14} color="#762B3D" fill="#D9A0A4" />
            <span>{t.story.eyebrow}</span>
          </span>
          <h2 className="section-heading">{t.story.heading}</h2>
          <p className="section-sub">{t.story.subtitle}</p>
          <AlpanaDivider />
        </motion.div>

        <div className="story-grid">
          <PortraitCard
            person={t.story.groom}
            labels={t.story}
            PortraitComponent={GroomPortrait}
            accentColor="#A7B59A"
            delay={0.1}
          />
          <PortraitCard
            person={t.story.bride}
            labels={t.story}
            PortraitComponent={BridePortrait}
            accentColor="#D9A0A4"
            delay={0.22}
          />
        </div>
      </div>

      <style>{`
        .story-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2.25rem;
          max-width: 960px;
          margin-inline: auto;
        }
        .card-divider {
          width: min(220px, 72%);
          margin-block: 0.45rem;
        }
        @media (max-width: 780px) {
          .story-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
        @media (max-width: 480px) {
          .portrait-story-card {
            padding: 1.75rem 1.15rem 1.6rem !important;
          }
        }
      `}</style>
    </section>
  );
}
