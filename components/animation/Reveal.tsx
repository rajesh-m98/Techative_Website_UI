"use client";

import { motion, useReducedMotion } from "framer-motion";
import React from "react";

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
  duration = 0.45,
  className = "",
  immediate = false,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialByVariant: Record<
    RevealVariant,
    { opacity: number; x?: number; y?: number; scale?: number }
  > = {
    "fade-up": { opacity: 0, y: 20 },
    "card-pop": { opacity: 0, y: 22, scale: 0.97 },
    "slide-left": { opacity: 0, x: -24 },
    "slide-right": { opacity: 0, x: 24 },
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
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialByVariant[variant]}
      whileInView={target}
      viewport={{ once: true, margin: "0px 240px -40px 240px" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
