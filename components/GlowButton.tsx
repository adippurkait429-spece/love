import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function GlowButton({ children, onClick, type="button" }:
  { children: ReactNode; onClick?: () => void; type?: "button"|"submit" }) {
  return (
    <motion.button type={type} onClick={onClick}
      whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}
      className="relative px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-white text-sm sm:text-base
        bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600
        shadow-[0_0_25px_rgba(255,95,162,0.7)] hover:shadow-[0_0_45px_rgba(255,95,162,1)]
        active:shadow-[0_0_35px_rgba(255,95,162,0.9)]
        transition-all duration-300">
      {children}
    </motion.button>
  );
}
