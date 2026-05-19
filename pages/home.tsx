import { useRouter } from "next/router";
import { useState } from "react";
import GlassCard from "../components/GlassCard";
import GlowButton from "../components/GlowButton";
import ParticlesBackground from "../components/ParticlesBackground";
import FloatingHearts from "../components/FloatingHearts";
import MusicPlayer from "../components/MusicPlayer";
import TypingText from "../components/TypingText";
import EmojiBomb from "../components/EmojiBomb";
import { CONFIG } from "../data/config";

export default function Home() {
  const router = useRouter();
  const [bomb, setBomb] = useState(false);

  const handleClick = () => {
    setBomb(true);
    setTimeout(() => router.push("/message"), 1400);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8 heart-bg">
      <ParticlesBackground />
      <FloatingHearts count={22} />
      <MusicPlayer />
      <EmojiBomb trigger={bomb} />
      <GlassCard className="max-w-2xl w-full text-center">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-glow mb-3 sm:mb-4 leading-tight">
          <TypingText text={`Happy Birthday ${CONFIG.girlName} (${CONFIG.nickName}) 🎉❤️`} />
        </h1>
        <p className="text-base sm:text-lg md:text-2xl text-pink-200 mb-6 sm:mb-8 text-glow">
          Many many happy returns of the day 💖
        </p>
        <GlowButton onClick={handleClick}>
          Message for You 💌
        </GlowButton>
      </GlassCard>
    </main>
  );
}
