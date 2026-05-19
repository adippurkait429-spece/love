import { useEffect, useRef } from "react";

export default function HeartOfStars() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    const resize = () => { c.width = innerWidth; c.height = innerHeight; };
    resize(); window.addEventListener("resize", resize);

    // Fewer points on mobile for performance
    const isMobile = innerWidth < 640;
    const N = isMobile ? 140 : 260;

    const points = Array.from({ length: N }, (_, i) => {
      const t = (i / N) * Math.PI * 2;
      // Heart parametric equation
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t));
      return { baseX: x, baseY: y, phase: Math.random()*Math.PI*2, r: 1.2+Math.random()*1.6 };
    });

    let id: number; let frame = 0;
    const draw = () => {
      frame++;
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0,0,c.width,c.height);
      const cx = c.width/2, cy = c.height/2;
      const scale = Math.min(c.width, c.height) / 45;
      const beat = 1 + Math.sin(frame*0.05)*0.06;

      points.forEach(p => {
        const wob = Math.sin(frame*0.02 + p.phase)*0.4;
        const x = cx + (p.baseX + wob) * scale * beat;
        const y = cy + (p.baseY + wob) * scale * beat;

        // Skip radial gradients on mobile for performance
        if (!isMobile) {
          const grad = ctx.createRadialGradient(x,y,0,x,y,8);
          grad.addColorStop(0, "rgba(255,150,200,1)");
          grad.addColorStop(1, "rgba(255,80,160,0)");
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.arc(x,y,p.r*2.5,0,Math.PI*2); ctx.fill();
        } else {
          ctx.fillStyle = "rgba(255,150,200,0.4)";
          ctx.beginPath(); ctx.arc(x,y,p.r*2,0,Math.PI*2); ctx.fill();
        }

        ctx.fillStyle = "white";
        ctx.beginPath(); ctx.arc(x,y,p.r,0,Math.PI*2); ctx.fill();
      });
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="fixed inset-0" style={{ zIndex: -10 }} />;
}
