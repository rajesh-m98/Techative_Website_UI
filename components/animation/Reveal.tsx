"use client";

import { motion, useReducedMotion } from "framer-motion";
import React, { useEffect, useState } from "react";

type RevealVariant = "fade-up" | "card-pop" | "slide-left" | "slide-right";

type RevealProps = {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
};

export default function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 0.52,
  className = "",
  immediate = false,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
  }, []);

  if (prefersReducedMotion || isMobile) {
    return <div className={className}>{children}</div>;
  }

  const initialByVariant: Record<
    RevealVariant,
    { opacity: number; x?: number; y?: number; scale?: number }
  > = {
    "fade-up": { opacity: 0, y: 24 },
    "card-pop": { opacity: 0, y: 28, scale: 0.96 },
    "slide-left": { opacity: 0, x: -28 },
    "slide-right": { opacity: 0, x: 28 },
  };

  const target = { opacity: 1, x: 0, y: 0, scale: 1 };

  if (immediate) {
    return (
      <motion.div
        initial={initialByVariant[variant]}
        animate={target}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`sp-reveal-wrap ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialByVariant[variant]}
      whileInView={target}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`sp-reveal-wrap ${className}`}
    >
      {children}
    </motion.div>
  );
}
