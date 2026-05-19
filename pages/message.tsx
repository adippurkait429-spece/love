import { useRouter } from "next/router";
import { useState } from "react";
import { motion } from "framer-motion";
import GlowButton from "../components/GlowButton";
import ParticlesBackground from "../components/ParticlesBackground";
import FloatingHearts from "../components/FloatingHearts";
import MusicPlayer from "../components/MusicPlayer";
import Lightbox from "../components/Lightbox";
import EmojiBomb from "../components/EmojiBomb";
import { gallery } from "../data/gallery";

export default function MessagePage() {
  const router = useRouter();
  const [open, setOpen] = useState<{src:string;caption:string}|null>(null);
  const [bomb, setBomb] = useState(false);

  const handleClick = () => {
    setBomb(true);
    setTimeout(() => router.push("/surprise"), 1400);
  };

  return (
    <main className="min-h-screen px-4 py-8 sm:p-6 md:p-12 heart-bg">
      <ParticlesBackground />
      <FloatingHearts count={15} />
      <MusicPlayer />
      <EmojiBomb trigger={bomb} />

      <motion.div initial={{opacity:0, y:-30}} animate={{opacity:1,y:0}}
        transition={{duration:0.9}} className="max-w-3xl mx-auto text-center mb-8 sm:mb-12 pt-10 sm:pt-4">
        <div className="glass inline-block px-5 sm:px-8 py-3 sm:py-5 rounded-2xl animate-pulseGlow">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-glow">My Few Things About You ❤️</h1>
        </div>
      </motion.div>

      {/* Gallery grid — portrait cards to show full face + body */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 max-w-6xl mx-auto">
        {gallery.map((g, i) => (
          <motion.div key={i}
            initial={{opacity:0, y:40}} whileInView={{opacity:1,y:0}}
            viewport={{ once:true }} transition={{ delay: i*0.1, duration: 0.7 }}
            whileHover={{ scale: 1.03 }}
            onClick={()=>setOpen(g)}
            className="gallery-card glass rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer group">
            <div className="overflow-hidden">
              {/* Use object-contain so face + full body are always visible */}
              <img
                src={g.src}
                alt={g.caption}
                loading="lazy"
                className="w-full aspect-[9/14] object-cover group-hover:scale-105 transition duration-700"
                style={{ objectPosition: "center 20%" }}
              />
            </div>
            <p className="px-2 py-2 sm:p-3 text-pink-200 text-center text-[11px] sm:text-sm md:text-base leading-tight">
              {g.caption}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10 sm:mt-14 pb-8">
        <GlowButton onClick={handleClick}>Click for Surprise 🎁</GlowButton>
      </div>

      <Lightbox src={open?.src||null} caption={open?.caption} onClose={()=>setOpen(null)} />
    </main>
  );
}
