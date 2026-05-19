import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const EMOJIS = ["❤️", "💖", "💗", "💕", "💘", "💝", "🥰", "✨", "💫", "🌸", "💞", "❣️"];

interface Particle {
  id: number;
  emoji: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  size: number;
  rotation: number;
  delay: number;
}

export default function EmojiBomb({ trigger }: { trigger: boolean }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!trigger) return;

    // Fewer particles on mobile for performance
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    const count = isMobile ? 30 : 60;

    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      startX: Math.random() * 100,
      startY: Math.random() * 100,
      endX: (Math.random() - 0.5) * 200,
      endY: -(Math.random() * 300 + 50),
      size: isMobile ? 16 + Math.random() * 24 : 20 + Math.random() * 36,
      rotation: (Math.random() - 0.5) * 720,
      delay: Math.random() * 0.4,
    }));

    setParticles(newParticles);

    const timer = setTimeout(() => setParticles([]), 2500);
    return () => clearTimeout(timer);
  }, [trigger]);

  return (
    <AnimatePresence>
      {particles.length > 0 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 pointer-events-none overflow-hidden"
          style={{ zIndex: 9999 }}
        >
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{
                opacity: 0,
                scale: 0,
                rotate: 0,
                x: 0,
                y: 0,
              }}
              animate={{
                opacity: [0, 1, 1, 0.8, 0],
                scale: [0, 1.6, 1.2, 0.8, 0],
                rotate: p.rotation,
                x: p.endX,
                y: p.endY,
              }}
              transition={{
                duration: 1.8,
                delay: p.delay,
                ease: "easeOut",
              }}
              style={{
                position: "absolute",
                left: `${p.startX}%`,
                top: `${p.startY}%`,
                fontSize: p.size,
                pointerEvents: "none",
              }}
            >
              {p.emoji}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
