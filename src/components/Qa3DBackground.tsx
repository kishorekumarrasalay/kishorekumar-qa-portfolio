"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const FLOATING_QA_NODES = [
  {
    id: "pass",
    badge: "✓ PASS",
    sub: "E2E Suite",
    tone: "emerald",
    posClass: "top-[16%] left-[6%] sm:left-[9%]",
    tilt: "rotateY(18deg) rotateX(10deg)",
    delay: "0s",
    duration: "9s",
  },
  {
    id: "api",
    badge: "200 OK",
    sub: "REST API",
    tone: "cyan",
    posClass: "top-[24%] right-[7%] sm:right-[10%]",
    tilt: "rotateY(-20deg) rotateX(12deg)",
    delay: "1.4s",
    duration: "10.5s",
  },
  {
    id: "pom",
    badge: "POM.ts",
    sub: "Playwright",
    tone: "violet",
    posClass: "bottom-[26%] left-[7%] sm:left-[12%]",
    tilt: "rotateY(22deg) rotateX(-8deg)",
    delay: "2.2s",
    duration: "11.5s",
  },
  {
    id: "trace",
    badge: "0 Defects",
    sub: "Verified",
    tone: "blue",
    posClass: "bottom-[18%] right-[8%] sm:right-[12%]",
    tilt: "rotateY(-18deg) rotateX(-10deg)",
    delay: "0.8s",
    duration: "10s",
  },
] as const;

const TONE_CLASSES: Record<
  (typeof FLOATING_QA_NODES)[number]["tone"],
  string
> = {
  emerald:
    "border-emerald-400/30 bg-emerald-500/[0.06] text-emerald-500 dark:text-emerald-300 shadow-[0_12px_32px_rgba(16,185,129,0.12)]",
  cyan: "border-cyan-400/30 bg-cyan-500/[0.06] text-cyan-600 dark:text-cyan-300 shadow-[0_12px_32px_rgba(6,182,212,0.12)]",
  violet:
    "border-violet-400/30 bg-violet-500/[0.06] text-violet-600 dark:text-violet-300 shadow-[0_12px_32px_rgba(139,92,246,0.12)]",
  blue: "border-blue-400/30 bg-blue-500/[0.06] text-blue-600 dark:text-blue-300 shadow-[0_12px_32px_rgba(59,130,246,0.12)]",
};

/**
 * Fixed 3D QA-themed ambient background with perspective grid floor,
 * rotating wireframe QA cubes, floating status nodes, and cursor parallax.
 */
export default function Qa3DBackground() {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (spotlightRef.current) {
        const px = (e.clientX / window.innerWidth) * 100;
        const py = (e.clientY / window.innerHeight) * 100;
        spotlightRef.current.style.background = `radial-gradient(520px circle at ${px}% ${py}%, rgba(59,130,246,0.13), rgba(6,182,212,0.06) 40%, transparent 70%)`;
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(1200px) rotateX(${(-currentY * 3.5).toFixed(2)}deg) rotateY(${(currentX * 4.5).toFixed(2)}deg)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(raf);
    };
  }, [reduceMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden
    >
      {/* Ambient gradient glow orbs */}
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-primary/15 blur-3xl dark:bg-primary/20" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl dark:bg-accent/15" />

      {/* Cursor spotlight */}
      {!reduceMotion && (
        <div
          ref={spotlightRef}
          className="absolute inset-0 transition-[background] duration-75"
        />
      )}

      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        className="absolute inset-0 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* 3D Horizon Wireframe Grid */}
        <div
          className="absolute inset-x-[-20%] bottom-[-18%] h-[58vh] opacity-[0.22] dark:opacity-[0.3]"
          style={{
            transform: "perspective(800px) rotateX(68deg)",
            transformOrigin: "center bottom",
            backgroundImage:
              "linear-gradient(to right, rgba(6,182,212,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.28) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 75% 75% at 50% 60%, black 20%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 75% at 50% 60%, black 20%, transparent 80%)",
          }}
        />

        {/* Rotating 3D QA Cube — Top Right */}
        <div
          className="qa-3d-cube-wrap absolute top-[13%] right-[14%] hidden lg:block opacity-50 dark:opacity-65"
          style={{ perspective: "700px" }}
        >
          <div
            className={`qa-3d-cube ${reduceMotion ? "" : "qa-3d-spin"}`}
          >
            <div className="qa-3d-face qa-3d-front">✓ PASS</div>
            <div className="qa-3d-face qa-3d-back">QA</div>
            <div className="qa-3d-face qa-3d-right">200 OK</div>
            <div className="qa-3d-face qa-3d-left">POM</div>
            <div className="qa-3d-face qa-3d-top">E2E</div>
            <div className="qa-3d-face qa-3d-bottom">SDET</div>
          </div>
        </div>

        {/* Rotating 3D Wireframe Prism — Bottom Left */}
        <div
          className="qa-3d-cube-wrap-sm absolute bottom-[15%] left-[14%] hidden lg:block opacity-40 dark:opacity-55"
          style={{ perspective: "700px" }}
        >
          <div
            className={`qa-3d-cube-sm ${reduceMotion ? "" : "qa-3d-spin-reverse"}`}
          >
            <div className="qa-3d-face-sm qa-3d-front-sm">API</div>
            <div className="qa-3d-face-sm qa-3d-back-sm">SQL</div>
            <div className="qa-3d-face-sm qa-3d-right-sm">UI</div>
            <div className="qa-3d-face-sm qa-3d-left-sm">UAT</div>
            <div className="qa-3d-face-sm qa-3d-top-sm">JIRA</div>
            <div className="qa-3d-face-sm qa-3d-bottom-sm">AI</div>
          </div>
        </div>

        {/* Floating 3D QA Glass Cards */}
        {FLOATING_QA_NODES.map((node) => (
          <div
            key={node.id}
            className={`absolute hidden md:block ${node.posClass} opacity-55 dark:opacity-70`}
            style={{ perspective: "700px" }}
          >
            <div
              className={`rounded-xl border px-3 py-2 backdrop-blur-md ${TONE_CLASSES[node.tone]} ${
                reduceMotion ? "" : "qa-3d-float"
              }`}
              style={{
                transform: node.tilt,
                animationDelay: node.delay,
                animationDuration: node.duration,
              }}
            >
              <div className="font-mono text-[11px] font-bold leading-tight">
                {node.badge}
              </div>
              <div className="mt-0.5 text-[9px] font-medium tracking-wider uppercase opacity-75">
                {node.sub}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle center vignette to preserve foreground text readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 30%, color-mix(in srgb, var(--background) 65%, transparent) 100%)",
        }}
      />

      <style jsx>{`
        .qa-3d-cube {
          width: 84px;
          height: 84px;
          position: relative;
          transform-style: preserve-3d;
          transform: rotateX(-18deg) rotateY(28deg);
        }
        .qa-3d-face {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          border: 1px solid rgba(6, 182, 212, 0.35);
          background: linear-gradient(
            135deg,
            rgba(59, 130, 246, 0.1),
            rgba(139, 92, 246, 0.08)
          );
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: rgba(6, 182, 212, 0.85);
          box-shadow: inset 0 0 18px rgba(59, 130, 246, 0.12);
          backface-visibility: visible;
        }
        .qa-3d-front {
          transform: rotateY(0deg) translateZ(42px);
        }
        .qa-3d-back {
          transform: rotateY(180deg) translateZ(42px);
        }
        .qa-3d-right {
          transform: rotateY(90deg) translateZ(42px);
        }
        .qa-3d-left {
          transform: rotateY(-90deg) translateZ(42px);
        }
        .qa-3d-top {
          transform: rotateX(90deg) translateZ(42px);
        }
        .qa-3d-bottom {
          transform: rotateX(-90deg) translateZ(42px);
        }

        .qa-3d-cube-sm {
          width: 60px;
          height: 60px;
          position: relative;
          transform-style: preserve-3d;
          transform: rotateX(22deg) rotateY(-32deg);
        }
        .qa-3d-face-sm {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          border: 1px solid rgba(139, 92, 246, 0.32);
          background: rgba(139, 92, 246, 0.07);
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          font-weight: 700;
          color: rgba(139, 92, 246, 0.85);
          backface-visibility: visible;
        }
        .qa-3d-front-sm {
          transform: rotateY(0deg) translateZ(30px);
        }
        .qa-3d-back-sm {
          transform: rotateY(180deg) translateZ(30px);
        }
        .qa-3d-right-sm {
          transform: rotateY(90deg) translateZ(30px);
        }
        .qa-3d-left-sm {
          transform: rotateY(-90deg) translateZ(30px);
        }
        .qa-3d-top-sm {
          transform: rotateX(90deg) translateZ(30px);
        }
        .qa-3d-bottom-sm {
          transform: rotateX(-90deg) translateZ(30px);
        }

        .qa-3d-spin {
          animation: qa-spin 26s linear infinite;
        }
        .qa-3d-spin-reverse {
          animation: qa-spin-rev 32s linear infinite;
        }
        .qa-3d-float {
          animation: qa-float-3d ease-in-out infinite;
        }

        @keyframes qa-spin {
          0% {
            transform: rotateX(-18deg) rotateY(0deg);
          }
          50% {
            transform: rotateX(16deg) rotateY(180deg);
          }
          100% {
            transform: rotateX(-18deg) rotateY(360deg);
          }
        }
        @keyframes qa-spin-rev {
          0% {
            transform: rotateX(22deg) rotateY(360deg);
          }
          50% {
            transform: rotateX(-14deg) rotateY(180deg);
          }
          100% {
            transform: rotateX(22deg) rotateY(0deg);
          }
        }
        @keyframes qa-float-3d {
          0%,
          100% {
            translate: 0 0;
          }
          50% {
            translate: 0 -10px;
          }
        }
      `}</style>
    </div>
  );
}
