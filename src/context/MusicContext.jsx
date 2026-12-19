import React, { useCallback, useEffect, useRef, useState } from 'react';
import weddingMusicUrl from '../assets/wedding-music.mp3';
import { MusicContext } from './useMusic';

/**
 * Shared wedding music & entrance popup state provider.
 * Keeps audio paused until the visitor makes a choice in the entrance modal,
 * starts playback synchronously on click when "With Music" is chosen,
 * loops continuously, restarts on ended if enabled, resumes on tab return,
 * and stays synchronized with the navbar MusicToggle button.
 */
export function MusicProvider({ children }) {
  const [entranceOpen, setEntranceOpen] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const userEnabledRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(weddingMusicUrl);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.75;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      if (userEnabledRef.current) {
        audio.currentTime = 0;
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => setIsPlaying(false));
        }
      } else {
        setIsPlaying(false);
      }
    };

    const handleVisibilityChange = () => {
      if (
        document.visibilityState === 'visible' &&
        userEnabledRef.current &&
        audio.paused
      ) {
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    audioRef.current = audio;

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  const enterWithMusic = useCallback(() => {
    const audio = audioRef.current;
    userEnabledRef.current = true;
    setEntranceOpen(false);

    if (!audio) return;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          userEnabledRef.current = false;
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(!audio.paused);
    }
  }, []);

  const enterWithoutMusic = useCallback(() => {
    const audio = audioRef.current;
    userEnabledRef.current = false;
    if (audio) {
      audio.pause();
    }
    setIsPlaying(false);
    setEntranceOpen(false);
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userEnabledRef.current = false;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userEnabledRef.current = true;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          userEnabledRef.current = false;
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(!audio.paused);
    }
  }, []);

  return (
    <MusicContext.Provider
      value={{
        entranceOpen,
        isPlaying,
        enterWithMusic,
        enterWithoutMusic,
        toggleMusic,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}
