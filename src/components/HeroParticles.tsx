"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

type Particle = {
  angle: number;
  distance: number;
  maxDistance: number;
  speed: number;
  baseSize: number;
  brightness: number;
};

const PARTICLE_COUNT = 220;
const REPULSION_RADIUS = 90;
const REPULSION_STRENGTH = 36;
const PARALLAX_RANGE = 34;

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function spawnParticle(width: number, height: number, seedInField: boolean): Particle {
  const maxDistance = Math.hypot(width, height) / 2 + 40;
  return {
    angle: rand(0, Math.PI * 2),
    distance: seedInField ? rand(0, maxDistance) : 0,
    maxDistance,
    speed: rand(14, 42),
    baseSize: rand(1, 2.2),
    brightness: rand(0.35, 0.85),
  };
}

export default function HeroParticles() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = wrapRef.current?.parentElement ?? null;
        const canvas = canvasRef.current;
        if (!hero || !canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let width = 0;
        let height = 0;
        let particles: Particle[] = [];

        const resize = (seedInField: boolean) => {
          const rect = hero.getBoundingClientRect();
          width = rect.width;
          height = rect.height;
          canvas.width = Math.round(width * dpr);
          canvas.height = Math.round(height * dpr);
          canvas.style.width = `${width}px`;
          canvas.style.height = `${height}px`;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          particles = Array.from({ length: PARTICLE_COUNT }, () => spawnParticle(width, height, seedInField));
        };
        resize(true);

        const resizeObserver = new ResizeObserver(() => resize(true));
        resizeObserver.observe(hero);

        // Smoothed parallax origin offset (plain object — quickTo targets its
        // numeric props directly, read back inside the render loop).
        const parallax = { x: 0, y: 0 };
        const parallaxXTo = gsap.quickTo(parallax, "x", { duration: 0.6, ease: "power3" });
        const parallaxYTo = gsap.quickTo(parallax, "y", { duration: 0.6, ease: "power3" });

        const isTouch = window.matchMedia("(pointer: coarse)").matches;

        // Mouse handler only records the raw point — cheap, no layout reads,
        // no per-particle work. All the actual math happens once per tick.
        let rawMouseX = -9999;
        let rawMouseY = -9999;
        let hasMouse = false;
        const handleMove = (e: MouseEvent) => {
          rawMouseX = e.clientX;
          rawMouseY = e.clientY;
          hasMouse = true;
        };
        const handleLeave = () => {
          hasMouse = false;
          parallaxXTo(0);
          parallaxYTo(0);
        };

        if (!isTouch) {
          hero.addEventListener("mousemove", handleMove);
          hero.addEventListener("mouseleave", handleLeave);
        }

        let isVisible = true;

        const tick = (_time: number, deltaMS: number) => {
          if (!isVisible) return;
          const dt = Math.min(deltaMS / 1000, 0.05);

          // Resolve this frame's mouse-derived values once (rect read is
          // isolated here, not inside the mousemove event handler).
          let mouseCanvasX = -9999;
          let mouseCanvasY = -9999;
          if (hasMouse) {
            const rect = hero.getBoundingClientRect();
            const relX = (rawMouseX - rect.left - rect.width / 2) / (rect.width / 2);
            const relY = (rawMouseY - rect.top - rect.height / 2) / (rect.height / 2);
            // mouse moves left -> origin shifts right, so invert sign
            parallaxXTo(-relX * PARALLAX_RANGE);
            parallaxYTo(-relY * PARALLAX_RANGE);
            mouseCanvasX = rawMouseX - rect.left;
            mouseCanvasY = rawMouseY - rect.top;
          }

          const originX = width / 2 + parallax.x;
          const originY = height / 2 + parallax.y;

          ctx.clearRect(0, 0, width, height);

          for (const p of particles) {
            p.distance += p.speed * dt;
            if (p.distance >= p.maxDistance) {
              Object.assign(p, spawnParticle(width, height, false));
              continue;
            }

            const t = p.distance / p.maxDistance;
            let opacity: number;
            if (t < 0.08) opacity = t / 0.08;
            else if (t > 0.75) opacity = 1 - (t - 0.75) / 0.25;
            else opacity = 1;
            opacity *= p.brightness;

            const size = p.baseSize * (0.6 + 0.9 * t);

            let x = originX + Math.cos(p.angle) * p.distance;
            let y = originY + Math.sin(p.angle) * p.distance;

            const dx = x - mouseCanvasX;
            const dy = y - mouseCanvasY;
            const distToMouse = Math.hypot(dx, dy);
            if (distToMouse < REPULSION_RADIUS && distToMouse > 0.01) {
              const push = (1 - distToMouse / REPULSION_RADIUS) * REPULSION_STRENGTH;
              x += (dx / distToMouse) * push;
              y += (dy / distToMouse) * push;
            }

            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(127, 185, 248, ${opacity})`;
            ctx.fill();
          }
        };

        const io = new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting;
            canvas.style.willChange = isVisible ? "transform" : "auto";
            if (isVisible) {
              gsap.ticker.add(tick);
            } else {
              gsap.ticker.remove(tick);
            }
          },
          { threshold: 0 }
        );
        io.observe(hero);

        return () => {
          gsap.ticker.remove(tick);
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
    <div ref={wrapRef} aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 top-0 left-0 size-full" />
    </div>
  );
}
