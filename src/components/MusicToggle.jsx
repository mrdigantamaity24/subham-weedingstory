import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import weddingMusicUrl from '../assets/wedding-music.mp3';

/**
 * Plays the wedding background music automatically on page open/reload.
 * If the browser blocks unmuted autoplay on initial load, seamlessly starts
 * on the visitor's first interaction anywhere on the page unless manually muted.
 */
export default function MusicToggle({ scrolled }) {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const userMutedRef = useRef(false);
  const cleanupUnlockRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(weddingMusicUrl);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.75;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);
    audioRef.current = audio;

    const removeUnlockListeners = () => {
      if (cleanupUnlockRef.current) {
        cleanupUnlockRef.current();
        cleanupUnlockRef.current = null;
      }
    };

    const tryPlay = async () => {
      if (userMutedRef.current || !audioRef.current) return;
      try {
        await audio.play();
        setIsPlaying(true);
        removeUnlockListeners();
      } catch {
        setIsPlaying(false);
      }
    };

    // Fallback unlock when browser blocks immediate autoplay until first user gesture
    const handleFirstInteraction = (e) => {
      if (userMutedRef.current) {
        removeUnlockListeners();
        return;
      }
      if (e?.target && typeof e.target.closest === 'function' && e.target.closest('.music-toggle-btn')) {
        return;
      }
      tryPlay();
    };

    const unlockEvents = ['pointerdown', 'touchstart', 'keydown'];
    unlockEvents.forEach((evt) => {
      window.addEventListener(evt, handleFirstInteraction, { passive: true });
    });
    cleanupUnlockRef.current = () => {
      unlockEvents.forEach((evt) => {
        window.removeEventListener(evt, handleFirstInteraction);
      });
    };

    // Attempt immediate playback when site opens or reloads
    tryPlay();

    return () => {
      removeUnlockListeners();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (cleanupUnlockRef.current) {
      cleanupUnlockRef.current();
      cleanupUnlockRef.current = null;
    }

    if (!audio.paused) {
      userMutedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userMutedRef.current = false;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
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
