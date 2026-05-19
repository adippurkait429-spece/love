import { useEffect, useState } from "react";

export default function TypingText({ text, speed = 55, className = "" }:
  { text: string; speed?: number; className?: string }) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    let i = 0; setShown("");
    const id = setInterval(() => {
      i++; setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return <span className={className}>{shown}<span className="animate-pulse">|</span></span>;
}
