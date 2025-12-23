"use client";

import { useEffect, useRef } from "react";

export default function MouseFollower() {
  const smallRef = useRef<HTMLDivElement>(null);
  const bigRef = useRef<HTMLDivElement>(null);

  let mouseX = 0;
  let mouseY = 0;
  let bigX = 0;
  let bigY = 0;

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (smallRef.current) {
        smallRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const animate = () => {
      // Smooth follow (lower = slower)
      bigX += (mouseX - bigX) * 0.08;
      bigY += (mouseY - bigY) * 0.08;

      if (bigRef.current) {
        bigRef.current.style.transform = `translate3d(${bigX}px, ${bigY}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", move);
    animate();

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* BIG DOT (slow) */}
      <div
        ref={bigRef}
        className="
          pointer-events-none
          fixed top-0 left-0 z-[9998]
          w-8 h-8
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-blue-500/50
          border border-blue-500
        "
      />

      {/* SMALL DOT (fast) */}
      <div
        ref={smallRef}
        className="
          pointer-events-none
          fixed top-0 left-0 z-[9999]
          w-2 h-2
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-blue-500
        "
      />
    </>
  );
}
