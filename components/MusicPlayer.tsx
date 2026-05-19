import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "../data/config";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const hasInteracted = useRef(false);

  // Try autoplay — will fail on mobile/most browsers
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.6;
    a.play()
      .then(() => {
        setPlaying(true);
        setShowPrompt(false);
        hasInteracted.current = true;
      })
      .catch(() => {
        // Autoplay blocked — show the prompt for user interaction
        setPlaying(false);
        setShowPrompt(true);
      });
  }, []);

  // Listen for ANY user interaction on the page to start music
  const handleGlobalInteraction = useCallback(() => {
    if (hasInteracted.current) return;
    const a = audioRef.current;
    if (!a) return;
    a.play()
      .then(() => {
        setPlaying(true);
        setShowPrompt(false);
        hasInteracted.current = true;
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    document.addEventListener("click", handleGlobalInteraction, { once: true });
    document.addEventListener("touchstart", handleGlobalInteraction, { once: true });
    return () => {
      document.removeEventListener("click", handleGlobalInteraction);
      document.removeEventListener("touchstart", handleGlobalInteraction);
    };
  }, [handleGlobalInteraction]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    hasInteracted.current = true;
    setShowPrompt(false);
    if (a.paused) {
      a.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      {/* Use preload="auto" so the browser buffers the file */}
      <audio ref={audioRef} src={CONFIG.musicSrc} loop preload="auto" />

      {/* Floating music button — repositioned to avoid overlap with BackButton */}
      <motion.button
        onClick={toggle}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        className="music-toggle-btn"
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <span className="music-icon">{playing ? "🎵" : "🔇"}</span>
        {playing && <span className="music-pulse-ring" />}
      </motion.button>

      {/* Tap-to-play prompt — shows on mobile when autoplay is blocked */}
      <AnimatePresence>
        {showPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            onClick={toggle}
            className="music-prompt"
          >
            <span>🎶</span>
            <span>Tap to play music</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
