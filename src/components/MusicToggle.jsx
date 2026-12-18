import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * Generates a gentle, serene Bengali classical/folk-inspired instrumental
 * (soft Bansuri flute melody over a warm Tanpura drone in Raag Yaman-like scale)
 * using the Web Audio API. Never autoplays; starts only on user click.
 */
function createWeddingMusicEngine() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  // Warm Tanpura-like drone (Sa & Pa)
  const droneFreqs = [130.81, 196.0, 261.63]; // C3, G3, C4
  const droneOscs = droneFreqs.map((freq, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = idx === 0 ? 'sine' : 'triangle';
    osc.frequency.value = freq;
    g.gain.value = idx === 0 ? 0.08 : 0.032;
    osc.connect(g);
    g.connect(master);
    osc.start();
    return osc;
  });

  // Gentle Raag Yaman-inspired auspicious wedding flute phrases (in Hz)
  // C4=261.63, D4=293.66, E4=329.63, F#4=369.99, G4=392.00, A4=440.00, B4=493.88, C5=523.25
  const melody = [
    [329.63, 1.4],
    [369.99, 1.1],
    [392.0, 1.6],
    [440.0, 1.2],
    [392.0, 1.4],
    [369.99, 1.0],
    [329.63, 1.8],
    [293.66, 1.2],
    [261.63, 2.0],
    [293.66, 1.1],
    [329.63, 1.3],
    [392.0, 1.5],
    [493.88, 1.4],
    [523.25, 2.1],
    [493.88, 1.1],
    [440.0, 1.2],
    [392.0, 2.2],
  ];

  let step = 0;
  let timerId = null;
  let stopped = false;

  const playNote = () => {
    if (stopped) return;
    const [freq, dur] = melody[step % melody.length];
    step += 1;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle flute breath vibrato
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 4.6;
    lfoGain.gain.value = 2.2;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfo.start(now);
    lfo.stop(now + dur + 0.3);

    filter.type = 'lowpass';
    filter.frequency.value = 1100;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.14, now + 0.25);
    env.gain.exponentialRampToValueAtTime(0.09, now + dur * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.22);

    osc.connect(filter);
    filter.connect(env);
    env.connect(master);

    osc.start(now);
    osc.stop(now + dur + 0.25);

    timerId = window.setTimeout(playNote, dur * 920);
  };

  return {
    start: async () => {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.45, ctx.currentTime, 0.35);
      if (!timerId) {
        playNote();
      }
    },
    pause: () => {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    },
    destroy: () => {
      stopped = true;
      if (timerId) window.clearTimeout(timerId);
      droneOscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      if (ctx.state !== 'closed') {
        ctx.close();
      }
    },
  };
}

export default function MusicToggle({ scrolled }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const engineRef = useRef(null);

  useEffect(() => {
    return () => {
      if (engineRef.current) {
        engineRef.current.destroy();
        engineRef.current = null;
      }
    };
  }, []);

  const handleToggle = async () => {
    if (!engineRef.current) {
      engineRef.current = createWeddingMusicEngine();
    }
    if (!engineRef.current) return;

    if (isPlaying) {
      engineRef.current.pause();
      setIsPlaying(false);
    } else {
      await engineRef.current.start();
      setIsPlaying(true);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="music-toggle-btn"
      aria-label={isPlaying ? 'আবহ সঙ্গীত বন্ধ করুন' : 'বাঙালি আবহ সঙ্গীত চালু করুন'}
      title={isPlaying ? 'সঙ্গীত বন্ধ করুন' : 'মৃদু আবহ সঙ্গীত শুনুন'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.42rem',
        padding: '0.42rem 0.8rem',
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
      <span>{isPlaying ? 'সুর বাজছে' : 'আবহ সুর'}</span>
    </button>
  );
}
