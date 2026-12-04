import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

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
              ? 'bg-gradient-to-t from-[#8656DB] to-[#4350EA]'
              : 'bg-[#77798A]/45'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Floating calm ambient instrumental music controller.
 * OFF by default, never autoplays, positioned cleanly beside MIMI in bottom-right corner.
 */
export default function AmbientMusicPlayer() {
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
    <div className="fixed bottom-5 right-[150px] sm:bottom-7 sm:right-[172px] z-40 flex flex-col items-end">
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
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mb-3 flex items-center gap-3 rounded-2xl border border-white/95 bg-white/92 px-3.5 py-2.5 shadow-lavender-float backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setVolume((v) => (v === 0 ? DEFAULT_VOLUME : 0))}
              aria-label={volume === 0 ? 'Unmute ambient music' : 'Mute ambient music'}
              className="text-[#4350EA] transition-colors hover:text-[#8656DB]"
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
              className="h-1.5 w-24 cursor-pointer accent-[#8656DB]"
            />

            <span className="w-8 text-right font-body text-[11px] font-bold text-[#11111D]">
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
            className="mb-2 max-w-[200px] rounded-xl border border-[#8656DB]/25 bg-white/95 px-3 py-1.5 font-body text-[11px] font-medium text-[#11111D] shadow-sm"
          >
            {playbackError}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Floating Minimal Music Pill */}
      <div className="flex items-center gap-2 rounded-full border border-white/95 bg-white/90 p-1.5 pr-3 shadow-lavender-float backdrop-blur-xl transition-all duration-300 hover:border-[#8656DB]/45">
        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause ambient music' : 'Play calm ambient music'}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#8656DB] via-[#A45BF0] to-[#4350EA] text-white shadow-sm transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
          )}
        </button>

        <div className="hidden md:flex flex-col pr-1">
          <span className="font-heading text-[10px] font-bold tracking-[0.12em] text-[#11111D]">
            AMBIENT
          </span>
          <span className="font-body text-[10px] font-semibold text-[#77798A]">
            {isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>

        <SoundWaveBars isPlaying={isPlaying} />

        <button
          type="button"
          onClick={() => setVolumeOpen((prev) => !prev)}
          aria-expanded={volumeOpen}
          aria-label="Adjust ambient music volume"
          className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#F0ECFF] text-[#4350EA] transition-colors hover:bg-[#8656DB] hover:text-white"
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
