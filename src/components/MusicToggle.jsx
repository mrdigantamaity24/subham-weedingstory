import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { useMusic } from '../context/useMusic';

/**
 * Navbar toggle button synchronized with MusicContext.
 * Lets the visitor pause or resume the background music anytime.
 */
export default function MusicToggle({ scrolled }) {
  const { t } = useLanguage();
  const { isPlaying, toggleMusic } = useMusic();

  return (
    <button
      type="button"
      onClick={toggleMusic}
      className="music-toggle-btn"
      aria-label={isPlaying ? t.music.stopAria : t.music.startAria}
      title={isPlaying ? t.music.stopTitle : t.music.startTitle}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.4rem',
        padding: '0.42rem 0.78rem',
        borderRadius: '999px',
        fontSize: '0.82rem',
        fontWeight: 500,
        whiteSpace: 'nowrap',
        border: `1px solid ${scrolled ? 'rgba(118, 43, 61, 0.25)' : 'rgba(197, 164, 109, 0.55)'}`,
        background: isPlaying
          ? 'rgba(118, 43, 61, 0.92)'
          : scrolled
            ? 'rgba(255, 248, 237, 0.92)'
            : 'rgba(255, 248, 237, 0.78)',
        color: isPlaying ? '#FFF8ED' : '#762B3D',
        backdropFilter: 'blur(8px)',
        transition: 'all 0.28s ease',
        boxShadow: isPlaying ? '0 6px 18px rgba(118, 43, 61, 0.25)' : 'none',
      }}
    >
      {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
      <span className="music-label-text">{isPlaying ? t.music.playing : t.music.idle}</span>
    </button>
  );
}
