import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className={`glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 animate-floaty animate-pulseGlow ${className}`}>
      {children}
    </motion.div>
  );
}
