import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Highly optimized for smartphones - renders beautiful dark glassy heart bubbles!
export default function FloatingHearts({ count = 20, emojis = [] as string[] }) {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    // Determine screen size purely on client
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    
    // Scale count based on device capability for perfect 60fps on any phone
    const actualCount = isMobile ? Math.min(count, 12) : count;

    setItems(
      Array.from({ length: actualCount }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 8,
        // Medium size for the bubbles
        size: isMobile ? 35 + Math.random() * 20 : 45 + Math.random() * 35,
      }))
    );
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {items.map(h => (
        <motion.div key={h.id}
          initial={{ y: "110vh", opacity: 0, x: 0 }}
          animate={{ y: "-15vh", opacity: [0, 0.9, 0.9, 0], x: [0, 30, -30, 0] }}
          transition={{
            y: { duration: h.duration, delay: h.delay, repeat: Infinity, ease: "linear" },
            x: { duration: h.duration / 1.5, delay: h.delay, repeat: Infinity, ease: "easeInOut", repeatType: "mirror" },
            opacity: { duration: h.duration, delay: h.delay, repeat: Infinity, ease: "linear" }
          }}
          // willChange optimizes GPU rendering perfectly for smartphones
          style={{ 
            left: `${h.left}%`, 
            width: h.size, 
            height: h.size, 
            position: "absolute",
            willChange: "transform, opacity"
          }}>
          {/* Exact dark glossy heart bubble matching the image */}
          <svg viewBox="0 0 32 32" className="w-full h-full">
            <path d="M16 28C16 28 4 18 4 10C4 6 7 4 10 4C13 4 16 7 16 7C16 7 19 4 22 4C25 4 28 6 28 10C28 18 16 28 16 28Z" 
                  fill="url(#bubble-gradient)" stroke="rgba(255, 255, 255, 0.7)" strokeWidth="1.5"/>
            <path d="M10 8.5C12.5 7.5 15 8.5 15 8.5" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <defs>
              <radialGradient id="bubble-gradient" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.3)" />
                <stop offset="40%" stopColor="rgba(255, 255, 255, 0.1)" />
                <stop offset="80%" stopColor="rgba(30, 10, 30, 0.7)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.5)" />
              </radialGradient>
            </defs>
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
