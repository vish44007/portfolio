"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  type: "sparkle" | "dot";
  lifespan: number;
  age: number;
  rotation: number;
  rotSpeed: number;
  phase: number;
}

export default function CelestialCursorTrail() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Only run in dark mode
    if (theme !== "dark") return;

    // Check pointer capabilities (disable on touch devices)
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const MAX_PARTICLES = 75;

    // Colors: white, blue (#7FA8FF), and soft violet (#C8B0EC, #BBA2F8)
    const colors = ["#FFFFFF", "#7FA8FF", "#C8B0EC", "#BBA2F8", "#9EBEFF"];

    // Resize canvas with devicePixelRatio
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    let lastX = -1;
    let lastY = -1;

    const addParticles = (x: number, y: number) => {
      // Spawn 2 to 3 particles per movement
      const count = Math.floor(Math.random() * 2) + 1;

      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) {
          particles.shift(); // Remove oldest to prevent memory overhead
        }

        const isSparkle = Math.random() < 0.42; // ~42% four-point sparkles, 58% tiny dots
        const color = colors[Math.floor(Math.random() * colors.length)];
        const spreadAngle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.9 + 0.2;

        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(spreadAngle) * speed * 0.6,
          vy: Math.sin(spreadAngle) * speed * 0.6 - 0.25, // Slight upward celestial float
          size: isSparkle ? Math.random() * 6 + 4 : Math.random() * 1.5 + 1.0,
          color,
          type: isSparkle ? "sparkle" : "dot",
          lifespan: Math.floor(Math.random() * 20) + 45, // ~50 to 65 frames (~1s)
          age: 0,
          rotation: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.04,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      if (lastX === -1 || lastY === -1) {
        lastX = x;
        lastY = y;
        addParticles(x, y);
        return;
      }

      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 3) {
        addParticles(x, y);
        lastX = x;
        lastY = y;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age++;

        if (p.age >= p.lifespan) {
          particles.splice(i, 1);
          continue;
        }

        // Physics: position update with subtle drag
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.rotation += p.rotSpeed;

        // Twinkle and fade calculation (fade out in ~1 second)
        const progress = p.age / p.lifespan;
        const baseFade = Math.sin((1 - progress) * (Math.PI / 2));
        const twinkle = 0.75 + 0.25 * Math.sin(p.age * 0.35 + p.phase);
        const alpha = Math.max(0, Math.min(1, baseFade * twinkle));

        ctx.save();
        ctx.globalAlpha = alpha;

        // Gentle blue glow as requested
        ctx.shadowColor = "rgba(127, 168, 255, 0.85)";
        ctx.shadowBlur = p.type === "sparkle" ? 9 : 5;

        if (p.type === "sparkle") {
          // Draw four-point sparkle star
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          const r = p.size;
          const inner = r * 0.2;

          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.quadraticCurveTo(0, -inner, inner, 0);
          ctx.quadraticCurveTo(0, inner, 0, r);
          ctx.quadraticCurveTo(0, inner, -inner, 0);
          ctx.quadraticCurveTo(0, -inner, 0, -r);
          ctx.closePath();
          ctx.fill();

          // Bright center dot
          ctx.beginPath();
          ctx.arc(0, 0, inner * 0.9, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
        } else {
          // Tiny luminous dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };
  }, [theme]);

  // Turn it off in light mode
  if (theme !== "dark") return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    />
  );
}
