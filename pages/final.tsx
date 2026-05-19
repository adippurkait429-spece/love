import { motion } from "framer-motion";
import HeartOfStars from "../components/HeartOfStars";
import FloatingHearts from "../components/FloatingHearts";
import MusicPlayer from "../components/MusicPlayer";
import { finalMessage, endingLines } from "../data/messages";
import { useEffect, useState } from "react";

export default function FinalPage() {
  const [showEnd, setShowEnd] = useState(false);
  useEffect(() => { const t = setTimeout(()=>setShowEnd(true), 9000); return ()=>clearTimeout(t); }, []);

  return (
    <main className="min-h-screen relative overflow-hidden">
      <HeartOfStars />
      <FloatingHearts count={28} />
      <MusicPlayer />

      <div className="relative min-h-screen flex items-center justify-center px-4 py-8 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2 }}
          className="glass rounded-2xl sm:rounded-3xl max-w-2xl w-full p-6 sm:p-8 md:p-12 text-center
            shadow-[0_0_80px_rgba(255,95,162,0.6)]">
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 2 }}
            className="text-sm sm:text-base md:text-xl leading-relaxed text-glow whitespace-pre-line text-pink-50">
            {finalMessage}
          </motion.p>

          {showEnd && (
            <motion.div
              initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
              transition={{ duration: 2 }}
              className="mt-6 sm:mt-8 space-y-2">
              {endingLines.map((line, i) => (
                <motion.h2 key={i}
                  initial={{ opacity:0 }} animate={{ opacity:1 }}
                  transition={{ delay: i*1.2, duration: 1.5 }}
                  className="text-xl sm:text-2xl md:text-3xl font-bold text-glow">
                  {line}
                </motion.h2>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
