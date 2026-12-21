"use client";

import React, { useRef, useState } from "react";

type TiltGlassCardProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "light" | "obsidian";
  maxTilt?: number;
};

/**
 * Tactile 3D tilt + specular cursor-gleam card wrapper shared across About,
 * Services, Industries, and Careers modules to match Home glassmorphism depth.
 */
export default function TiltGlassCard({
  children,
  className = "",
  variant = "light",
  maxTilt = 7,
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / (rect.width || 1);
    const py = (e.clientY - rect.top) / (rect.height || 1);
    const rx = ((0.5 - py) * maxTilt * 2).toFixed(2);
    const ry = ((px - 0.5) * maxTilt * 2).toFixed(2);
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerEnter = () => setHovering(true);

  const handlePointerLeave = () => {
    setHovering(false);
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const baseSurface =
    variant === "obsidian"
      ? "border border-white/15 bg-[#091126]/80 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_26px_60px_-28px_rgba(14,165,233,0.4)] hover:border-sky-400/55 hover:shadow-[inset_0_1px_0_rgba(125,211,252,0.32),0_32px_70px_-24px_rgba(14,165,233,0.55)]"
      : "border border-blue-200/80 bg-white/90 backdrop-blur-md shadow-[0_14px_34px_-16px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-brand-cobalt/60 hover:shadow-[0_28px_56px_-20px_rgba(29,78,216,0.32)]";

  const gleamColor =
    variant === "obsidian"
      ? "rgba(103, 232, 249, 0.18)"
      : "rgba(37, 99, 235, 0.11)";

  const ringColor =
    variant === "obsidian"
      ? "rgba(56, 189, 248, 0.25)"
      : "rgba(59, 130, 246, 0.16)";

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={
        {
          transform: hovering
            ? "perspective(960px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-6px) scale3d(1.015,1.015,1.015)"
            : "perspective(960px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1,1,1)",
          transformStyle: "preserve-3d",
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        } as React.CSSProperties
      }
      className={`relative overflow-hidden transition-[transform,border-color,box-shadow] duration-300 will-change-transform ${baseSurface} ${className}`}
    >
      <div
        aria-hidden="true"
        style={{
          opacity: hovering ? 1 : 0,
          background: `radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), ${gleamColor}, transparent 65%), radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), ${ringColor}, transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
