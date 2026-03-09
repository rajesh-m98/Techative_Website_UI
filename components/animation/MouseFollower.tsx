"use client";

import { useEffect, useRef } from "react";

export default function MouseFollower() {
  const containerRef = useRef<HTMLDivElement>(null);
  const smallRef = useRef<HTMLDivElement>(null);
  const bigRef = useRef<HTMLDivElement>(null);

  let mouseX = 0;
  let mouseY = 0;
  let bigX = 0;
  let bigY = 0;
  let hasMoved = false;

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        if (containerRef.current) {
          containerRef.current.style.opacity = "1";
        }
        // Initialize bigX/Y so it doesn't drift from 0,0
        bigX = mouseX;
        bigY = mouseY;
      }

      if (smallRef.current) {
        smallRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const animate = () => {
      bigX += (mouseX - bigX) * 0.15;
      bigY += (mouseY - bigY) * 0.15;

      if (bigRef.current) {
        bigRef.current.style.transform = `translate3d(${bigX}px, ${bigY}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", move);
    const animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ opacity: 0, transition: "opacity 0.3s ease" }}
      className="pointer-events-none fixed inset-0 z-[9999]"
    >
      {/* BIG DOT (slow) */}
      <div
        ref={bigRef}
        className="
          absolute top-0 left-0
          w-8 h-8
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-blue-500/30
          border border-blue-500/50
        "
      />

      {/* SMALL DOT (fast) */}
      <div
        ref={smallRef}
        className="
          absolute top-0 left-0
          w-2 h-2
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-blue-50
        "
      />
    </div>
  );
}
