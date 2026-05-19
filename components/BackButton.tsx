import { useRouter } from "next/router";
import { motion } from "framer-motion";

export default function BackButton() {
  const router = useRouter();
  
  // Don't show the back button on the first (password) page
  if (router.pathname === "/") return null;

  return (
    <motion.button 
      onClick={() => router.back()}
      whileHover={{ scale: 1.15 }} 
      whileTap={{ scale: 0.9 }}
      className="fixed top-4 right-4 z-[100] w-11 h-11 sm:w-12 sm:h-12 rounded-full glass flex items-center justify-center text-lg sm:text-xl shadow-[0_0_15px_rgba(255,95,162,0.5)] bg-black/20"
      title="Go Back"
      aria-label="Go Back"
    >
      ⬅️
    </motion.button>
  );
}
