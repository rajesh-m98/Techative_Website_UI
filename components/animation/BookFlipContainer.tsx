"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import React from "react";

type BookFlipContainerProps = {
  pageKey: string | number;
  direction: 1 | -1;
  children: React.ReactNode;
};

const bookVariants = {
  enter: (direction: 1 | -1) => ({
    opacity: 0,
    rotateY: direction > 0 ? 18 : -18,
    scale: 0.98,
    transformOrigin: direction > 0 ? "left center" : "right center",
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    scale: 1,
  },
  exit: (direction: 1 | -1) => ({
    opacity: 0,
    rotateY: direction > 0 ? -18 : 18,
    scale: 0.98,
    transformOrigin: direction > 0 ? "left center" : "right center",
  }),
};

/**
 * Lightweight GPU-composited 3D book page-turn transition for paginated grids.
 * Only animates transform and opacity to keep layout/paint overhead at zero.
 */
export default function BookFlipContainer({
  pageKey,
  direction,
  children,
}: BookFlipContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div>{children}</div>;
  }

  return (
    <div style={{ perspective: 1400 }}>
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.div
          key={pageKey}
          custom={direction}
          variants={bookVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            willChange: "transform, opacity",
            backfaceVisibility: "hidden",
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
