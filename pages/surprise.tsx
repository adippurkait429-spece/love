import { useRouter } from "next/router";
import { useState } from "react";
import GlowButton from "../components/GlowButton";
import ParticlesBackground from "../components/ParticlesBackground";
import FloatingHearts from "../components/FloatingHearts";
import MusicPlayer from "../components/MusicPlayer";
import EmojiBomb from "../components/EmojiBomb";
import Lightbox from "../components/Lightbox";
import { motion } from "framer-motion";
import { wishText } from "../data/messages";

export default function SurprisePage() {
  const router = useRouter();
  const [bomb, setBomb] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleClick = () => {
    setBomb(true);
    setTimeout(() => router.push("/final"), 1400);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-8 heart-bg">
      <ParticlesBackground />
      <FloatingHearts count={30} />
      <MusicPlayer />
      <EmojiBomb trigger={bomb} />

      {/* Title */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }} className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-glow">My Wish For You 💖</h1>
      </motion.div>

      {/* ONE single box — photo on top, text below */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
        className="glass rounded-xl sm:rounded-2xl overflow-hidden max-w-md w-full animate-pulseGlow"
      >
        {/* Photo — top of the box */}
        <div className="overflow-hidden cursor-pointer" onClick={() => setLightboxOpen(true)}>
          <img
            src="/images/wish-photo.jpg"
            alt="Us together 💕"
            className="w-full aspect-[16/9] object-cover object-center hover:scale-105 transition duration-700"
          />
        </div>

        {/* Text — below the photo, inside the same box */}
        <div className="p-4 sm:p-6 text-center">
          <p className="text-sm sm:text-base md:text-lg text-pink-100 leading-relaxed text-glow">
            {wishText}
          </p>
        </div>
      </motion.div>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 sm:mt-10"
      >
        <GlowButton onClick={handleClick}>
          Hidden Message for You 💌
        </GlowButton>
      </motion.div>

      {/* Lightbox for full photo view */}
      <Lightbox
        src={lightboxOpen ? "/images/wish-photo.jpg" : null}
        caption="Us together 💕"
        onClose={() => setLightboxOpen(false)}
      />
    </main>
  );
}
