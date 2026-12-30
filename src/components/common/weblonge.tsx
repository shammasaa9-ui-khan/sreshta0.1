"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type LaunchStage = "celebration" | "done";

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  radius: number;
  color: string;
  rotation: number;
  vRot: number;
  gravity: number;
  drag: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  maxAlpha: number;
}

const LAUNCH_BG_ICONS = [
  "/images/launch-bg/icon-1.png",
  "/images/launch-bg/icon-2.png",
  "/images/launch-bg/icon-3.png",
  "/images/launch-bg/icon-4.png",
  "/images/launch-bg/icon-5.png",
  "/images/launch-bg/icon-6.png",
  "/images/launch-bg/icon-7.png",
  "/images/launch-bg/icon-8.png",
];

const CONFETTI_COLORS = [
  "#7CE0C3", // Mint green
  "#B8B8F3", // Soft lavender
  "#F5A9C4", // Pastel pink
  "#FAD390", // Warm gold/peach
  "#9DD1FA", // Sky blue
  "#F08A8A", // Soft coral
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function CrackerCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    const pieces: ConfettiPiece[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnBurst = (
      cx: number,
      cy: number,
      count: number,
      speedMin: number,
      speedMax: number,
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        const isRect = Math.random() > 0.45;
        const base = 7 + Math.random() * 11;
        const width = isRect ? base * (1.5 + Math.random() * 0.7) : base;
        const height = isRect ? base * (0.65 + Math.random() * 0.25) : base;
        const maxAlpha = 0.45 + Math.random() * 0.5;

        pieces.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          width,
          height,
          radius: 3,
          color:
            CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.03,
          gravity: 0.025 + Math.random() * 0.02,
          drag: 0.985,
          swayAmp: 0.15 + Math.random() * 0.25,
          swayFreq: 0.015 + Math.random() * 0.02,
          phase: Math.random() * Math.PI * 2,
          alpha: maxAlpha,
          maxAlpha,
        });
      }
    };

    const w = canvas.width;
    const h = canvas.height;

    // Gentle initial burst from center & sides
    spawnBurst(w * 0.5, h * 0.45, 55, 1.5, 5.2);
    spawnBurst(w * 0.2, h * 0.35, 30, 1.2, 4.0);
    spawnBurst(w * 0.8, h * 0.35, 30, 1.2, 4.0);

    // Additional slow floating bursts over the 5 seconds
    const t1 = setTimeout(() => {
      spawnBurst(w * 0.35, h * 0.25, 35, 1.0, 3.8);
      spawnBurst(w * 0.65, h * 0.25, 35, 1.0, 3.8);
    }, 1200);

    const t2 = setTimeout(() => {
      spawnBurst(w * 0.5, h * 0.35, 40, 1.2, 4.2);
    }, 2500);

    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = pieces.length - 1; i >= 0; i--) {
        const p = pieces[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > canvas.height * 0.85) {
          p.alpha -= 0.01;
        }

        if (p.alpha <= 0 || p.y > canvas.height + 40) {
          pieces.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        drawRoundedRect(ctx, -p.width / 2, -p.height / 2, p.width, p.height, p.radius);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}

export default function WebLonge() {
  const [stage, setStage] = useState<LaunchStage>("celebration");

  useEffect(() => {
    if (stage !== "celebration") return;

    const autoCloseTimer = setTimeout(() => {
      setStage("done");
    }, 5000);

    return () => {
      clearTimeout(autoCloseTimer);
    };
  }, [stage]);

  if (stage === "done") return null;

  return (
    <AnimatePresence mode="wait">
      {stage === "celebration" && (
        <motion.div
          key="launch-celebration-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#FBF9F4] px-6 overflow-hidden"
        >
          {/* Repeated Blended Ayurvedic Line-Art Watermark Pattern */}
          <div className="pointer-events-none fixed inset-0 z-0 grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3 sm:gap-5 p-2 overflow-hidden select-none content-between">
            {Array.from({ length: 80 }).map((_, idx) => {
              const src = LAUNCH_BG_ICONS[idx % LAUNCH_BG_ICONS.length];
              const rotations = ["-rotate-12", "rotate-6", "-rotate-6", "rotate-12"];
              const rot = rotations[idx % rotations.length];
              return (
                <div
                  key={idx}
                  className={`flex items-center justify-center ${rot}`}
                >
                  <img
                    src={src}
                    alt=""
                    aria-hidden="true"
                    className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 object-contain mix-blend-multiply opacity-[0.085]"
                  />
                </div>
              );
            })}
          </div>

          {/* Slow Floating Rounded Confetti Crackers */}
          <CrackerCanvas />

          {/* Centered Large Sreshta Logo (exact page center) */}
          <motion.div
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 180,
              damping: 14,
              duration: 0.8,
            }}
            className="relative z-20 flex items-center justify-center"
          >
            <Image
              src="/images/sreshta-logo-color.webp"
              alt="Sreshta - Ayurvedic Way of Advanced Care"
              width={520}
              height={170}
              priority
              className="h-28 w-auto sm:h-40 md:h-48 object-contain drop-shadow-md"
            />
          </motion.div>

          {/* Launch Heading above bottom aligned directly under Sreshta text */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute bottom-16 sm:bottom-20 md:bottom-24 inset-x-0 z-20 flex justify-center px-4 pl-20 sm:pl-32 md:pl-44"
          >
            <h1 className="w-full max-w-[340px] sm:max-w-[500px] md:max-w-[600px] text-center whitespace-nowrap rounded-full border-2 border-[#C9A86A] bg-white px-4 py-2.5 sm:px-7 sm:py-3.5 text-sm sm:text-xl md:text-2xl font-extrabold uppercase tracking-wide text-[#1F3D35] shadow-[0_10px_35px_rgba(31,61,53,0.16)]">
              Our Website Officially Launched
            </h1>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
