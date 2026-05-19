import { motion, AnimatePresence } from "framer-motion";

export default function Lightbox({ src, caption, onClose }:
  { src: string|null; caption?: string; onClose: () => void }) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{opacity:0}}
          animate={{opacity:1}}
          exit={{opacity:0}}
          className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
        >
          {/* Close / Back button — always visible at top-right */}
          <motion.button
            onClick={onClose}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ delay: 0.2 }}
            className="absolute top-4 right-4 z-[210] w-11 h-11 sm:w-12 sm:h-12 rounded-full
              bg-white/10 backdrop-blur-lg border border-pink-300/40
              flex items-center justify-center text-xl sm:text-2xl text-white
              shadow-[0_0_20px_rgba(255,95,162,0.5)]
              hover:bg-white/20 active:scale-90 transition-all duration-200"
            aria-label="Close photo"
          >
            ✕
          </motion.button>

          {/* Also allow tapping the dark background to close */}
          <div className="absolute inset-0" onClick={onClose} />

          {/* Photo — full view, no cropping */}
          <motion.img
            src={src}
            alt={caption || ""}
            initial={{scale:0.5, opacity:0}}
            animate={{scale:1, opacity:1}}
            exit={{scale:0.5, opacity:0}}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="relative z-[205] max-h-[78vh] max-w-[92vw] sm:max-w-[85vw] rounded-2xl
              shadow-[0_0_60px_rgba(255,95,162,0.7)] object-contain"
          />

          {/* Caption */}
          {caption && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.3 }}
              className="relative z-[205] mt-4 text-pink-200 text-center text-sm sm:text-lg px-4 max-w-md"
            >
              {caption}
            </motion.p>
          )}

          {/* "Tap to close" hint on mobile */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1 }}
            className="relative z-[205] mt-3 text-white/40 text-xs sm:hidden"
          >
            Tap ✕ or background to close
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
