import React, { useEffect, useRef } from "react";

interface TechTextProps {
  text?: string;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const TechText: React.FC<TechTextProps> = ({
  text = "ARDLI KAFI",
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: -9999, y: -9999, isDown: false });
  const particlesRef = useRef<Particle[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.max(90, Math.min(130, Math.floor(width * 0.16)));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      initParticles();
    };

    const initParticles = () => {
      if (!ctx || width === 0 || height === 0) return;

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      offCtx.clearRect(0, 0, width, height);

      // Clean bold architectural vector wordmark in #111111 ink
      const fontSize = Math.max(28, Math.min(64, Math.floor(width / (text.length * 0.72))));
      offCtx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.fillStyle = "#111111";

      offCtx.fillText(text, width / 2, height / 2);

      const imgData = offCtx.getImageData(0, 0, width, height);
      const data = imgData.data;
      const step = width < 640 ? 4 : 3;
      const particles: Particle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          const alpha = data[index + 3];

          if (alpha > 90) {
            particles.push({
              x: x + (Math.random() - 0.5) * 0.6,
              y: y + (Math.random() - 0.5) * 0.6,
              originX: x,
              originY: y,
              vx: 0,
              vy: 0,
              size: 1.3,
              alpha: alpha / 255,
            });
          }
        }
      }

      particlesRef.current = particles;
    };

    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const particles = particlesRef.current;
      const ripples = ripplesRef.current;

      // Ripples in #EA580C orange
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.radius += 3.2;
        ripple.alpha *= 0.93;

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(234, 88, 12, ${ripple.alpha * 0.75})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius * 0.5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(17, 17, 17, ${ripple.alpha * 0.35})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        if (ripple.alpha < 0.02) {
          ripples.splice(i, 1);
        }
      }

      const proximityRadius = 75;
      const proximityRadiusSq = proximityRadius * proximityRadius;
      const pLen = particles.length;

      for (let i = 0; i < pLen; i++) {
        const p = particles[i];

        const dxOrigin = p.originX - p.x;
        const dyOrigin = p.originY - p.y;
        const springTension = 0.09;
        const friction = 0.8;

        let fx = dxOrigin * springTension;
        let fy = dyOrigin * springTension;

        const dxMouse = p.x - mouse.x;
        const dyMouse = p.y - mouse.y;
        const distSq = dxMouse * dxMouse + dyMouse * dyMouse;

        let inProximity = false;
        if (distSq < proximityRadiusSq && distSq > 0) {
          inProximity = true;
          const dist = Math.sqrt(distSq);
          const force = ((proximityRadius - dist) / proximityRadius) * (mouse.isDown ? 11 : 4.8);
          fx += (dxMouse / dist) * force;
          fy += (dyMouse / dist) * force;
        }

        // Ripple force
        for (const ripple of ripples) {
          const dxR = p.x - ripple.x;
          const dyR = p.y - ripple.y;
          const distR = Math.sqrt(dxR * dxR + dyR * dyR);
          if (Math.abs(distR - ripple.radius) < 18) {
            const push = (1 - Math.abs(distR - ripple.radius) / 18) * ripple.alpha * 5;
            fx += (dxR / (distR || 1)) * push;
            fy += (dyR / (distR || 1)) * push;
          }
        }

        p.vx = (p.vx + fx) * friction;
        p.vy = (p.vy + fy) * friction;
        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        if (inProximity) {
          // Wireframe blueprint effect
          ctx.rect(p.x - 1, p.y - 1, 2, 2);
          ctx.fillStyle = "#EA580C";
          ctx.fill();

          if (i % 3 === 0 && i + 1 < pLen) {
            const nextP = particles[i + 1];
            if (Math.abs(nextP.originX - p.originX) <= 6 && Math.abs(nextP.originY - p.originY) <= 6) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(nextP.x, nextP.y);
              ctx.strokeStyle = "rgba(234, 88, 12, 0.4)";
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        } else {
          // Crisp #111111 ink dots
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(17, 17, 17, ${p.alpha * 0.95})`;
          ctx.fill();
        }
      }

      ctx.restore();
      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [text]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current.x = e.clientX - rect.left;
    mouseRef.current.y = e.clientY - rect.top;
  };

  const handleMouseLeave = () => {
    mouseRef.current.x = -9999;
    mouseRef.current.y = -9999;
    mouseRef.current.isDown = false;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseRef.current.isDown = true;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    ripplesRef.current.push({
      x: clickX,
      y: clickY,
      radius: 4,
      maxRadius: 140,
      alpha: 1,
    });
  };

  const handleMouseUp = () => {
    mouseRef.current.isDown = false;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      className={`relative w-full max-w-md mx-auto cursor-pointer select-none overflow-hidden bg-transparent ${className}`}
      title="Interactive Kinetic Wordmark — Hover to displace, click to emit ripple"
    >
      <canvas ref={canvasRef} className="block w-full" />
    </div>
  );
};
