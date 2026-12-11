import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { CINEMATIC_EASE } from '../utils/motion';

/**
 * Audio source configuration.
 * Currently uses the preserved repository file `/audio/lavender-ambient.wav`
 * (an ambient harmonic pad). To switch to a calm flute recording, place a
 * royalty-free `.mp3` or `.wav` flute track in `public/audio/` and update
 * AUDIO_SRC below.
 */
const AUDIO_SRC = '/audio/lavender-ambient.wav';
const DEFAULT_VOLUME = 0.12; // 12% default calm volume
const VOLUME_STORAGE_KEY = 'pv_ambient_volume';

/**
 * Subtle 4-bar animated sound-wave indicator.
 */
function SoundWaveBars({ isPlaying }) {
  const shouldReduceMotion = useReducedMotion();
  const heights = [0.45, 0.9, 0.6, 0.8];

  return (
    <div className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
      {heights.map((target, idx) => (
        <motion.span
          key={idx}
          animate={
            isPlaying && !shouldReduceMotion
              ? {
                  scaleY: [0.3, target, 0.4, 1, 0.3],
                }
              : { scaleY: isPlaying ? target : 0.28 }
          }
          transition={
            isPlaying && !shouldReduceMotion
              ? {
                  duration: 1.1 + idx * 0.18,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : { duration: 0.25 }
          }
          className={`w-[2.5px] h-full origin-bottom rounded-full transition-colors duration-300 ${
            isPlaying
              ? 'bg-gradient-to-t from-[#D6B56D] to-[#FAF0CA]'
              : 'bg-[#8FA8C8]/45'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Floating calm ambient music controller styled for Dark Navy + Champagne Gold.
 * OFF by default, never autoplays, positioned cleanly beside MIMI in bottom-right corner.
 */
export default function AmbientMusicPlayer() {
  const shouldReduceMotion = useReducedMotion();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [playbackError, setPlaybackError] = useState('');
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

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    try {
      sessionStorage.setItem(VOLUME_STORAGE_KEY, String(volume));
    } catch {
      // ignore storage errors
    }
  }, [volume]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setPlaybackError('');

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      audio.volume = volume;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setPlaybackError('Click again to allow audio playback in your browser.');
    }
  };

  const handleVolumeChange = (event) => {
    const nextVol = parseFloat(event.target.value);
    if (!Number.isNaN(nextVol)) {
      setVolume(nextVol);
    }
  };

  return (
    <div className="fixed bottom-5 right-[158px] sm:bottom-7 sm:right-[172px] z-40 flex flex-col items-end">
      {/* Hidden audio element — NEVER autoplays */}
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="metadata"
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {/* Expandable Volume Control Popover */}
      <AnimatePresence>
        {volumeOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
            className="mb-3 flex items-center gap-3 rounded-2xl border border-[#D6B56D]/45 bg-[#0A192F]/95 px-3.5 py-2.5 shadow-card-luxury backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setVolume((v) => (v === 0 ? DEFAULT_VOLUME : 0))}
              aria-label={volume === 0 ? 'Unmute ambient music' : 'Mute ambient music'}
              className="text-[#D6B56D] transition-colors hover:text-[#FAF0CA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D] rounded"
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
              aria-label="Ambient music volume"
              className="h-1.5 w-24 cursor-pointer accent-[#D6B56D]"
            />

            <span className="w-8 text-right text-[11px] font-semibold text-[#F5F0E6]">
              {Math.round(volume * 100)}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Brief autoplay notice if browser blocks playback */}
      <AnimatePresence>
        {playbackError && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-2 max-w-[210px] rounded-xl border border-[#D6B56D]/45 bg-[#0A192F]/95 px-3 py-1.5 text-[11px] font-medium text-[#F5F0E6] shadow-card-luxury"
          >
            {playbackError}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Floating Minimal Music Pill */}
      <div className="flex items-center gap-2 rounded-full border border-[#D6B56D]/55 bg-[#13243A]/92 p-1.5 pr-3 shadow-[0_14px_36px_rgba(3,9,19,0.7)] backdrop-blur-xl transition-all duration-300 hover:border-[#D6B56D] hover:shadow-gold-subtle">
        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause ambient music' : 'Play calm ambient music'}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6B56D]/70 bg-[#D6B56D]/20 text-[#FAF0CA] shadow-sm transition-all duration-200 hover:scale-105 hover:bg-[#D6B56D] hover:text-[#071426] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
          )}
        </button>

        <div className="hidden md:flex flex-col pr-1">
          <span className="font-display text-[9px] tracking-[0.16em] text-[#F5F0E6]">
            AMBIENT
          </span>
          <span className="text-[10px] font-medium text-[#8FA8C8]">
            {isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>

        <SoundWaveBars isPlaying={isPlaying} />

        <button
          type="button"
          onClick={() => setVolumeOpen((prev) => !prev)}
          aria-expanded={volumeOpen}
          aria-label="Adjust ambient music volume"
          className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#283B53] bg-[#071426]/80 text-[#D6B56D] transition-colors hover:border-[#D6B56D] hover:bg-[#D6B56D] hover:text-[#071426] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
        >
          {volume === 0 ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
