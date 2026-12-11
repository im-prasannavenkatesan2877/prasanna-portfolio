import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { EASE_OUT_EXPO } from '../utils/motion';

/**
 * Calm Indian Flute (Bansuri) instrumental track.
 * Source: Public Domain recording from Wikimedia Commons
 * ("Bansuri sample E bass.ogg"), stored locally in public/audio/.
 * Never autoplays — requires explicit visitor interaction.
 */
const AUDIO_SRC = '/audio/indian-flute-bansuri.ogg';
const DEFAULT_VOLUME = 0.22;
const VOLUME_STORAGE_KEY = 'pv_flute_volume';
const FADE_DURATION_MS = 850;

function SoundWaveBars({ isPlaying }) {
  const shouldReduceMotion = useReducedMotion();
  const heights = [0.4, 0.9, 0.55, 0.8];

  return (
    <div className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
      {heights.map((target, idx) => (
        <motion.span
          key={idx}
          animate={
            isPlaying && !shouldReduceMotion
              ? { scaleY: [0.3, target, 0.4, 1, 0.3] }
              : { scaleY: isPlaying ? target : 0.25 }
          }
          transition={
            isPlaying && !shouldReduceMotion
              ? {
                  duration: 1.15 + idx * 0.16,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : { duration: 0.25 }
          }
          className={`w-[2.5px] h-full origin-bottom rounded-full transition-colors duration-300 ${
            isPlaying ? 'bg-[#F36C43]' : 'bg-[#817A73]/40'
          }`}
        />
      ))}
    </div>
  );
}

export default function AmbientMusicPlayer() {
  const shouldReduceMotion = useReducedMotion();
  const audioRef = useRef(null);
  const fadeRafRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [playbackNotice, setPlaybackNotice] = useState('');
  const [volume, setVolume] = useState(() => {
    try {
      const saved = sessionStorage.getItem(VOLUME_STORAGE_KEY);
      if (saved !== null) {
        const parsed = parseFloat(saved);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
          return parsed;
        }
      }
    } catch {
      // sessionStorage unavailable
    }
    return DEFAULT_VOLUME;
  });

  const cancelFade = () => {
    if (fadeRafRef.current) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  };

  const fadeVolume = (from, to, durationMs, onDone) => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelFade();

    if (shouldReduceMotion || durationMs <= 0) {
      audio.volume = to;
      if (onDone) onDone();
      return;
    }

    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / durationMs);
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * progress));
      if (progress < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
        if (onDone) onDone();
      }
    };
    fadeRafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => cancelFade();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && isPlaying && !fadeRafRef.current) {
      audio.volume = volume;
    }
    try {
      sessionStorage.setItem(VOLUME_STORAGE_KEY, String(volume));
    } catch {
      // ignore storage errors
    }
  }, [volume, isPlaying]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio || audioUnavailable) return;
    setPlaybackNotice('');

    if (isPlaying) {
      fadeVolume(audio.volume, 0, FADE_DURATION_MS, () => {
        audio.pause();
        setIsPlaying(false);
      });
      return;
    }

    try {
      audio.volume = 0;
      await audio.play();
      setIsPlaying(true);
      fadeVolume(0, volume, FADE_DURATION_MS);
    } catch {
      setIsPlaying(false);
      setPlaybackNotice('Unable to play flute audio in this browser.');
    }
  };

  const handleVolumeChange = (event) => {
    const nextVol = parseFloat(event.target.value);
    if (!Number.isNaN(nextVol)) {
      cancelFade();
      setVolume(nextVol);
      if (audioRef.current) {
        audioRef.current.volume = nextVol;
      }
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex flex-col items-end">
      {/* Hidden audio element — NEVER autoplays */}
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="metadata"
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onError={() => {
          setAudioUnavailable(true);
          setIsPlaying(false);
        }}
      />

      {/* Expandable Volume Control Popover */}
      <AnimatePresence>
        {volumeOpen && !audioUnavailable && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="mb-3 flex items-center gap-3 rounded-2xl border border-[#211D1A]/10 bg-white/92 px-3.5 py-2.5 shadow-warm-float backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setVolume((v) => (v === 0 ? DEFAULT_VOLUME : 0))}
              aria-label={volume === 0 ? 'Unmute flute audio' : 'Mute flute audio'}
              className="text-[#EB603D] transition-colors hover:text-[#211D1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43] rounded"
            >
              {volume === 0 ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              aria-label="Indian flute audio volume"
              className="h-1.5 w-24 cursor-pointer accent-[#F36C43]"
            />

            <span className="w-8 text-right text-[11px] font-semibold text-[#211D1A]">
              {Math.round(volume * 100)}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notice if playback fails */}
      <AnimatePresence>
        {playbackNotice && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-2 max-w-[220px] rounded-xl border border-[#F36C43]/25 bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#211D1A] shadow-warm-card"
          >
            {playbackNotice}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Floating Coral & Cream Flute Pill */}
      <div className="flex items-center gap-2.5 rounded-full border border-[#211D1A]/10 bg-white/90 p-1.5 pr-3 shadow-warm-float backdrop-blur-xl transition-all duration-300 hover:border-[#F36C43]/35">
        <button
          type="button"
          onClick={togglePlayback}
          disabled={audioUnavailable}
          aria-pressed={isPlaying}
          aria-label={
            audioUnavailable
              ? 'Flute audio unavailable'
              : isPlaying
              ? 'Pause Indian flute music'
              : 'Play calm Indian flute music'
          }
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F36C43] text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-[#EB603D] active:scale-95 disabled:cursor-not-allowed disabled:bg-[#817A73]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43]"
        >
          {audioUnavailable ? (
            <Music2 className="h-3.5 w-3.5" />
          ) : isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
          )}
        </button>

        <div className="hidden sm:flex flex-col pr-0.5">
          <span className="font-display text-[11px] font-bold text-[#211D1A]">
            Indian Flute
          </span>
          <span className="text-[10px] font-medium text-[#817A73]">
            {audioUnavailable ? 'Unavailable' : isPlaying ? 'Playing' : 'Click to play'}
          </span>
        </div>

        <SoundWaveBars isPlaying={isPlaying} />

        {!audioUnavailable && (
          <button
            type="button"
            onClick={() => setVolumeOpen((prev) => !prev)}
            aria-expanded={volumeOpen}
            aria-label="Adjust flute music volume"
            className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#FBE8E1] text-[#EB603D] transition-colors hover:bg-[#F36C43] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36C43]"
          >
            {volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
