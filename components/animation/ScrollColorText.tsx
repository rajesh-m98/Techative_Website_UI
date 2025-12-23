"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface ScrollColorTextProps {
  text: string;
  className?: string;
  fromColor?: string;
  toColor?: string;
}

export default function ScrollColorText({
  text,
  className = "",
  fromColor = "#64748b", // slate-500
  toColor = "#ffffff",
}: ScrollColorTextProps) {
  const textRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!textRef.current) return;

    // Split text into characters
    const split = new SplitType(textRef.current, { types: "chars" });

    // Initial color
    gsap.set(split.chars, { color: fromColor });

    // Scroll-based timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%",
        end: "bottom 30%",
        scrub: true,
      },
    });

    // LEFT → RIGHT color fill
    tl.to(split.chars, {
      color: toColor,
      stagger: {
        each: 0.04,
        from: "start", // ✅ LEFT → RIGHT
      },
      ease: "none",
    });

    return () => {
      tl.kill();
      split.revert();
    };
  }, [fromColor, toColor]);

  return (
    <h1 ref={textRef} className={className}>
      {text}
    </h1>
  );
}
