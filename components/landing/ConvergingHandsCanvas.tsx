"use client";

import { useEffect, useRef } from "react";
import { startCanvasLoop } from "./LandingCanvasHelpers";

type ConvergingHandsCanvasProps = {
  className?: string;
  opacity?: number;
};

/**
 * Scroll-driven double human fingertip touch/separation visual ("Let's Connect").
 * Removes all wireframe/vector shapes cleanly and keys near-black studio backdrops
 * of left and right photorealistic reaching human hands to true alpha transparency.
 *
 * Scroll behavior (bidirectional: top->bottom and bottom->top):
 * - Entering centered view smoothly brings both human index fingertips together until they touch.
 * - Continuing to scroll down past the section (or up away from it) smoothly separates them.
 */
export default function ConvergingHandsCanvas({
  className = "",
  opacity = 1,
}: ConvergingHandsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(max-width: 767px)").matches) return;

    // Key near-black background to true alpha transparency with smooth outer wrist feather
    const processHand = (
      src: string,
      fadeSide: "left" | "right",
      onReady: (off: HTMLCanvasElement) => void,
    ) => {
      const img = new Image();
      img.onload = () => {
        try {
          const off = document.createElement("canvas");
          off.width = img.naturalWidth || img.width;
          off.height = img.naturalHeight || img.height;
          const octx = off.getContext("2d", { willReadFrequently: true });
          if (!octx || !off.width || !off.height) return;

          octx.drawImage(img, 0, 0);
          const imgData = octx.getImageData(0, 0, off.width, off.height);
          const data = imgData.data;
          const w = off.width;
          const h = off.height;

          for (let y = 0; y < h; y++) {
            const yn = Math.abs(y / h - 0.5) * 2;
            const yFade = yn > 0.8 ? Math.max(0, 1 - (yn - 0.8) / 0.2) : 1;

            for (let x = 0; x < w; x++) {
              const idx = (y * w + x) * 4;
              const maxC = Math.max(data[idx], data[idx + 1], data[idx + 2]);
              const lumaAlpha = Math.max(0, Math.min(1, (maxC - 14) / 34));

              const xn = x / w;
              const sideFade =
                fadeSide === "left"
                  ? xn < 0.16
                    ? Math.max(0, xn / 0.16)
                    : 1
                  : xn > 0.84
                    ? Math.max(0, (1 - xn) / 0.16)
                    : 1;

              data[idx + 3] = Math.round(lumaAlpha * sideFade * yFade * 255);
            }
          }
          octx.putImageData(imgData, 0, 0);
          onReady(off);
        } catch {
          // Skip cleanly if canvas tainted
        }
      };
      img.src = src;
    };

    let leftCanvas: HTMLCanvasElement | null = null;
    let rightCanvas: HTMLCanvasElement | null = null;
    processHand("/landing/media/connect-hand-left.webp", "left", (c) => {
      leftCanvas = c;
    });
    processHand("/landing/media/connect-hand-right.webp", "right", (c) => {
      rightCanvas = c;
    });

    // Normalized fingertip coordinates inside each studio photograph
    const LEFT_TIP = { x: 0.662, y: 0.376 };
    const RIGHT_TIP = { x: 0.268, y: 0.366 };

    let targetSeparation = 0;
    let smoothSeparation = 0.35;

    const updateScrollSeparation = () => {
      const targetEl = canvas.closest("section") || canvas.parentElement;
      if (!targetEl) return;
      const rect = targetEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Signed distance of target center from comfortable viewport sweet spot
      const centerY = rect.top + rect.height * 0.42;
      const rawDist = (centerY - vh * 0.54) / (vh * 0.58);
      // Inside centered zone [-0.22..+0.22] -> fingers touch smoothly (separation = 0);
      // scrolling down past it (rawDist < -0.22) or above it separates them smoothly
      const absD = Math.abs(rawDist);
      targetSeparation = Math.max(0, Math.min(1, (absD - 0.18) / 0.65));
    };

    updateScrollSeparation();
    window.addEventListener("scroll", updateScrollSeparation, { passive: true });
    window.addEventListener("resize", updateScrollSeparation);

    const stop = startCanvasLoop(canvas, (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.globalAlpha = opacity;

      smoothSeparation += (targetSeparation - smoothSeparation) * 0.11;
      const sep = smoothSeparation;

      const cx = w * 0.5;
      const cy = h * 0.48;
      const maxSpread = Math.min(w * 0.24, 175);
      const halfGap = sep * maxSpread;

      // Scale hands cleanly to fit container height with natural wrist proportions
      const targetHandH = Math.max(150, Math.min(h * 1.15, w * 0.38));

      // Subtle atmospheric connection glow strongest when fingertips touch (sep -> 0)
      const touchIntensity = Math.max(0, 1 - sep * 1.6);
      if (touchIntensity > 0.02) {
        const pulse = 0.85 + 0.15 * Math.sin(t * 2.8);
        const rGlow = (46 + 10 * Math.sin(t * 2.2)) * touchIntensity;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rGlow);
        g.addColorStop(
          0,
          `rgba(224, 242, 254, ${(0.9 * touchIntensity * pulse).toFixed(2)})`,
        );
        g.addColorStop(
          0.35,
          `rgba(56, 189, 248, ${(0.45 * touchIntensity * pulse).toFixed(2)})`,
        );
        g.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rGlow, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gentle vertical poise + subtle retreat tilt while separating
      const driftY = sep * 8 + Math.sin(t * 1.2) * 2.5 * sep;

      if (leftCanvas) {
        const drawH = targetHandH;
        const drawW = drawH * (leftCanvas.width / leftCanvas.height);
        const tipX = cx - halfGap;
        const tipY = cy + driftY;
        ctx.save();
        ctx.translate(tipX, tipY);
        ctx.rotate(-sep * 0.05);
        ctx.drawImage(
          leftCanvas,
          -LEFT_TIP.x * drawW,
          -LEFT_TIP.y * drawH,
          drawW,
          drawH,
        );
        ctx.restore();
      }

      if (rightCanvas) {
        const drawH = targetHandH;
        const drawW = drawH * (rightCanvas.width / rightCanvas.height);
        const tipX = cx + halfGap;
        const tipY = cy + driftY;
        ctx.save();
        ctx.translate(tipX, tipY);
        ctx.rotate(sep * 0.05);
        ctx.drawImage(
          rightCanvas,
          -RIGHT_TIP.x * drawW,
          -RIGHT_TIP.y * drawH,
          drawW,
          drawH,
        );
        ctx.restore();
      }

      ctx.restore();
    });

    return () => {
      stop();
      window.removeEventListener("scroll", updateScrollSeparation);
      window.removeEventListener("resize", updateScrollSeparation);
    };
  }, [opacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ pointerEvents: "none" }}
    />
  );
}
