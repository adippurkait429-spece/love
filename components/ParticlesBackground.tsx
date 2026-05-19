import { useEffect, useRef } from "react";

export default function ParticlesBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    const resize = () => { c.width = innerWidth; c.height = innerHeight; };
    resize(); window.addEventListener("resize", resize);

    // Fewer particles on mobile for performance
    const isMobile = innerWidth < 640;
    const particleCount = isMobile ? 60 : 120;

    const stars = Array.from({ length: particleCount }, () => ({
      x: Math.random()*c.width, y: Math.random()*c.height,
      r: Math.random()*1.6+0.4, s: Math.random()*0.4+0.1, a: Math.random(),
    }));
    let id: number;
    const draw = () => {
      ctx.clearRect(0,0,c.width,c.height);
      stars.forEach(p => {
        p.y -= p.s; if (p.y < 0) { p.y = c.height; p.x = Math.random()*c.width; }
        p.a += 0.02; const alpha = 0.4 + Math.sin(p.a)*0.4;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,200,230,${alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
      });
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="fixed inset-0 pointer-events-none" style={{ zIndex: -10 }} />;
}
