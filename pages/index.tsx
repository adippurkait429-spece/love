import { useState } from "react";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import GlassCard from "../components/GlassCard";
import GlowButton from "../components/GlowButton";
import ParticlesBackground from "../components/ParticlesBackground";
import FloatingHearts from "../components/FloatingHearts";
import { CONFIG } from "../data/config";

export default function PasswordPage() {
  const [pwd, setPwd] = useState("");
  const [shake, setShake] = useState(false);
  const router = useRouter();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pwd.trim().toLowerCase() === CONFIG.password.toLowerCase()) {
      router.push("/home");
    } else {
      setShake(true); setTimeout(()=>setShake(false), 500);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8 heart-bg">
      <ParticlesBackground />
      <FloatingHearts count={20} />
      <motion.div animate={shake ? { x: [-10,10,-10,10,0] } : {}} transition={{ duration: 0.4 }}
        className="w-full max-w-md">
        <GlassCard className="w-full text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-glow mb-2">A Surprise Awaits 💝</h1>
          <p className="text-pink-200 mb-5 sm:mb-6 text-sm sm:text-base">Enter the secret password</p>
          <form onSubmit={submit} className="space-y-4 sm:space-y-5">
            <input value={pwd} onChange={e=>setPwd(e.target.value)} type="password"
              placeholder="Whisper the magic word..."
              className="w-full px-4 sm:px-5 py-3 rounded-full bg-white/10 border border-pink-300/40
                text-white text-center text-sm sm:text-base placeholder-pink-200/60 outline-none
                focus:ring-4 focus:ring-pink-400/60 transition" />
            <GlowButton type="submit">Enter 💖</GlowButton>
          </form>
          <p className="text-xs text-pink-200/60 mt-5 sm:mt-6">Hint: it's how I feel about you 😉</p>
        </GlassCard>
      </motion.div>
    </main>
  );
}
