"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

type Particle = {
  baseX: number;
  baseY: number;
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  size: number;
  opacity: number;
};

// Depth layers, far to near. Nearer layers get bigger/brighter dots and move
// more under parallax.
const LAYERS = [
  { count: 35, size: [1, 1.6] as const, opacity: [0.12, 0.22] as const, orbit: [4, 10] as const, parallax: 6 },
  { count: 28, size: [1.6, 2.4] as const, opacity: [0.22, 0.36] as const, orbit: [6, 14] as const, parallax: 14 },
  { count: 17, size: [2.4, 3.4] as const, opacity: [0.36, 0.55] as const, orbit: [8, 18] as const, parallax: 24 },
];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function makeParticles(count: number, size: readonly [number, number], opacity: readonly [number, number], orbit: readonly [number, number], width: number, height: number): Particle[] {
  return Array.from({ length: count }, () => ({
    baseX: rand(0, width),
    baseY: rand(0, height),
    orbitRadius: rand(orbit[0], orbit[1]),
    orbitAngle: rand(0, Math.PI * 2),
    orbitSpeed: rand(0.05, 0.15) * (Math.random() < 0.5 ? 1 : -1),
    size: rand(size[0], size[1]),
    opacity: rand(opacity[0], opacity[1]),
  }));
}

export default function HeroParticles() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<Array<HTMLCanvasElement | null>>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Derived from our own ref rather than a parent-passed ref: a
        // child's layout effect can run before the parent's ref is attached,
        // but this component's own DOM (and its parent element) is always
        // ready by the time its own effect fires.
        const hero = wrapRef.current?.parentElement ?? null;
        const canvases = canvasRefs.current.filter((c): c is HTMLCanvasElement => c !== null);
        if (!hero || canvases.length !== LAYERS.length) return;

        const ctxs = canvases.map((c) => c.getContext("2d")!);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let width = 0;
        let height = 0;
        let particlesByLayer: Particle[][] = [];

        const resize = () => {
          const rect = hero.getBoundingClientRect();
          width = rect.width;
          height = rect.height;
          canvases.forEach((canvas, i) => {
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctxs[i].setTransform(dpr, 0, 0, dpr, 0, 0);
          });
          particlesByLayer = LAYERS.map((cfg) =>
            makeParticles(cfg.count, cfg.size, cfg.opacity, cfg.orbit, width, height)
          );
        };
        resize();

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(hero);

        // One quickTo pair per layer (not per particle) driving each canvas's
        // own CSS transform for the parallax shift.
        const xTos = canvases.map((canvas) => gsap.quickTo(canvas, "x", { duration: 0.6, ease: "power3" }));
        const yTos = canvases.map((canvas) => gsap.quickTo(canvas, "y", { duration: 0.6, ease: "power3" }));

        const isTouch = window.matchMedia("(pointer: coarse)").matches;

        const handleMove = (e: MouseEvent) => {
          const rect = hero.getBoundingClientRect();
          const relX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
          const relY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
          LAYERS.forEach((cfg, i) => {
            xTos[i](relX * cfg.parallax);
            yTos[i](relY * cfg.parallax);
          });
        };
        const handleLeave = () => {
          LAYERS.forEach((_, i) => {
            xTos[i](0);
            yTos[i](0);
          });
        };

        if (!isTouch) {
          hero.addEventListener("mousemove", handleMove);
          hero.addEventListener("mouseleave", handleLeave);
        }

        let rafId: number | null = null;
        let lastTime = 0;

        const draw = (time: number) => {
          const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
          lastTime = time;

          particlesByLayer.forEach((particles, i) => {
            const ctx = ctxs[i];
            ctx.clearRect(0, 0, width, height);
            for (const p of particles) {
              p.orbitAngle += p.orbitSpeed * dt;
              const x = p.baseX + Math.cos(p.orbitAngle) * p.orbitRadius;
              const y = p.baseY + Math.sin(p.orbitAngle) * p.orbitRadius;
              ctx.beginPath();
              ctx.arc(x, y, p.size, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
              ctx.fill();
            }
          });

          rafId = requestAnimationFrame(draw);
        };

        const startLoop = () => {
          if (rafId === null) {
            lastTime = 0;
            rafId = requestAnimationFrame(draw);
          }
        };
        const stopLoop = () => {
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        };

        const io = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              canvases.forEach((c) => (c.style.willChange = "transform"));
              startLoop();
            } else {
              stopLoop();
              canvases.forEach((c) => (c.style.willChange = "auto"));
            }
          },
          { threshold: 0 }
        );
        io.observe(hero);

        return () => {
          stopLoop();
          io.disconnect();
          resizeObserver.disconnect();
          if (!isTouch) {
            hero.removeEventListener("mousemove", handleMove);
            hero.removeEventListener("mouseleave", handleLeave);
          }
        };
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {LAYERS.map((_, i) => (
        <canvas
          key={i}
          ref={(el) => {
            canvasRefs.current[i] = el;
          }}
          className="absolute inset-0"
        />
      ))}
    </div>
  );
}
