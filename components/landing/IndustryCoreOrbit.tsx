"use client";

import { useEffect, useRef } from "react";
import { startCanvasLoop } from "./LandingCanvasHelpers";

type IndustryCoreOrbitProps = {
  scrollProgress: number;
};

/**
 * Unified atmospheric cobalt canvas for #industries (Image 9 aesthetic).
 * Strips near-black backdrop pixels from the studio hand into true alpha transparency with a
 * feathered wrist base (zero rectangular box seam), animates an anatomical wrist-cradle arc
 * synced to scroll + idle loop, and rolls a 3D geodesic sphere + orbital rings above the palm.
 */
export default function IndustryCoreOrbit({
  scrollProgress,
}: IndustryCoreOrbitProps) {
  const orbCanvasRef = useRef<HTMLCanvasElement>(null);
  const targetScrollRef = useRef(scrollProgress);
  const smoothScrollRef = useRef(scrollProgress);

  useEffect(() => {
    targetScrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = orbCanvasRef.current;
    if (!canvas) return;

    // Pre-process studio hand photograph once into a transparent alpha canvas
    let keyedHandCanvas: HTMLCanvasElement | null = null;
    const handImg = new Image();
    handImg.onload = () => {
      try {
        const off = document.createElement("canvas");
        off.width = handImg.naturalWidth || handImg.width;
        off.height = handImg.naturalHeight || handImg.height;
        const octx = off.getContext("2d", { willReadFrequently: true });
        if (!octx || !off.width || !off.height) return;

        octx.drawImage(handImg, 0, 0);
        const imgData = octx.getImageData(0, 0, off.width, off.height);
        const data = imgData.data;
        const w = off.width;
        const h = off.height;

        for (let y = 0; y < h; y++) {
          const yn = y / h;
          // Feather lower wrist seamlessly so no straight bottom edge ever shows
          const wristFade =
            yn > 0.76 ? Math.max(0, 1 - (yn - 0.76) / 0.24) : 1;

          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const maxC = Math.max(r, g, b);

            // Soft luminance-to-alpha ramp: black corners <= 14 become pure alpha 0
            const lumaAlpha = Math.max(0, Math.min(1, (maxC - 14) / 36));
            // Subtle side edge feather to guarantee zero vertical margin seam
            const xn = Math.abs(x / w - 0.5) * 2;
            const sideFade = xn > 0.82 ? Math.max(0, 1 - (xn - 0.82) / 0.18) : 1;

            data[idx + 3] = Math.round(
              lumaAlpha * wristFade * sideFade * 255,
            );
          }
        }
        octx.putImageData(imgData, 0, 0);
        keyedHandCanvas = off;
      } catch {
        keyedHandCanvas = null;
      }
    };
    handImg.src = "/landing/media/sapphire-hand.webp";

    const totalPts = 260;
    const pts: [number, number, number][] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalPts; i++) {
      const y = 1 - (i / (totalPts - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      pts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
    }

    return startCanvasLoop(canvas, (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h);

      // Smoothly interpolate scroll progress for fluid motion
      smoothScrollRef.current +=
        (targetScrollRef.current - smoothScrollRef.current) * 0.085;
      const sp = smoothScrollRef.current;

      const small = w < 768;
      // Organic bowling/wrist-cradle angle (-0.16..+0.16 rad) anchored off-screen below wrist
      const cradleAngle = (-0.15 + sp * 0.3) + Math.sin(t * 0.85) * 0.045;
      const palmTurnScaleX = 0.88 + 0.12 * Math.cos(cradleAngle * 2.2);
      const liftY = Math.sin(sp * Math.PI) * -10 + Math.sin(t * 1.1) * -4;

      const baseX = small ? w * 0.5 : w * 0.39;
      const sphereX = baseX + Math.sin(cradleAngle) * (small ? 18 : 24);
      const sphereY = (small ? h * 0.34 : h * 0.43) + liftY * 0.45;
      const radius = Math.min(w, h) * (small ? 0.18 : 0.175);

      // 1. Deep atmospheric sapphire halo illuminating both palm & sphere
      const halo = ctx.createRadialGradient(
        sphereX,
        sphereY + radius * 0.25,
        radius * 0.15,
        sphereX,
        sphereY + radius * 0.25,
        radius * 3.1,
      );
      halo.addColorStop(0, "rgba(56, 189, 248, 0.38)");
      halo.addColorStop(0.42, "rgba(2, 132, 199, 0.16)");
      halo.addColorStop(1, "rgba(2, 10, 31, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // 2. Render seamless alpha-keyed photorealistic human hand pivoting cleanly from lower wrist
      if (keyedHandCanvas) {
        const handH = Math.min(h * 0.94, small ? 420 : 610);
        const handW = handH * (keyedHandCanvas.width / keyedHandCanvas.height);
        const pivotX = baseX;
        const pivotY = h * 1.04 + liftY;

        ctx.save();
        ctx.translate(pivotX, pivotY);
        ctx.rotate(cradleAngle);
        ctx.scale(palmTurnScaleX, 1);
        ctx.globalAlpha = small ? 0.65 : 0.88;
        ctx.drawImage(
          keyedHandCanvas,
          -handW * 0.5,
          -handH * 0.92,
          handW,
          handH,
        );
        ctx.restore();
      }

      // 3. Core dark sapphire sphere hovering cleanly above the cupped fingers
      const coreGrad = ctx.createRadialGradient(
        sphereX - radius * 0.25,
        sphereY - radius * 0.28,
        radius * 0.06,
        sphereX,
        sphereY,
        radius,
      );
      coreGrad.addColorStop(0, "rgba(103, 232, 249, 0.36)");
      coreGrad.addColorStop(0.55, "rgba(7, 47, 108, 0.66)");
      coreGrad.addColorStop(1, "rgba(2, 10, 30, 0.9)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(sphereX, sphereY, radius, 0, Math.PI * 2);
      ctx.fill();

      // Continuous multi-axis bowling-like sphere roll
      const ay = t * 0.78 + sp * 2.4;
      const ax = 0.28 + Math.sin(t * 0.58) * 0.38;
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);

      // Geodesic latitude rings rolling continuously
      ctx.strokeStyle = "rgba(103, 232, 249, 0.24)";
      ctx.lineWidth = 1;
      for (let lat = -2; lat <= 2; lat++) {
        const y0 = lat * 0.34;
        const rLat = Math.sqrt(Math.max(0.05, 1 - y0 * y0));
        ctx.beginPath();
        for (let s = 0; s <= 44; s++) {
          const ang = (s / 44) * Math.PI * 2;
          const vx = Math.cos(ang) * rLat;
          const vz = Math.sin(ang) * rLat;
          const x1 = vx * cosY - vz * sinY;
          const z1 = vx * sinY + vz * cosY;
          const y2 = y0 * cosX - z1 * sinX;
          const z2 = y0 * sinX + z1 * cosX;
          const sx = sphereX + x1 * radius;
          const sy = sphereY + y2 * radius;
          if (s === 0) ctx.moveTo(sx, sy);
          else if (z2 > -0.22) ctx.lineTo(sx, sy);
          else ctx.moveTo(sx, sy);
        }
        ctx.stroke();
      }

      // Rolling Fibonacci surface nodes
      for (let i = 0; i < pts.length; i++) {
        const [vx, vy, vz] = pts[i];
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        if (z2 < -0.18) continue;
        const alpha = 0.25 + ((z2 + 0.18) / 1.18) * 0.72;
        const size = 1 + ((z2 + 0.18) / 1.18) * 1.65;
        ctx.fillStyle = `rgba(186, 230, 253, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sphereX + x1 * radius, sphereY + y2 * radius, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Two tilted continuous circling satellite orbital loops around the sphere
      const orbits = [
        { rx: radius * 1.48, ry: radius * 0.48, tilt: -0.34, speed: 1.0, count: 3 },
        { rx: radius * 1.72, ry: radius * 0.56, tilt: 0.42, speed: -0.76, count: 2 },
      ];
      for (const orb of orbits) {
        ctx.save();
        ctx.translate(sphereX, sphereY);
        ctx.rotate(orb.tilt + Math.sin(t * 0.3) * 0.08);

        ctx.strokeStyle = "rgba(125, 211, 252, 0.22)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, orb.rx, orb.ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        for (let k = 0; k < orb.count; k++) {
          const theta = t * orb.speed + (k * Math.PI * 2) / orb.count;
          const sx = Math.cos(theta) * orb.rx;
          const sy = Math.sin(theta) * orb.ry;
          const front = Math.sin(theta) >= 0;
          const dotR = front ? 4.4 : 2.6;
          const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, dotR * 3.5);
          g.addColorStop(
            0,
            front ? "rgba(224,242,254,0.95)" : "rgba(125,211,252,0.5)",
          );
          g.addColorStop(0.4, "rgba(56,189,248,0.4)");
          g.addColorStop(1, "rgba(56,189,248,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(sx, sy, dotR * 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    });
  }, []);

  return (
    <div className="lp-ind-bg" aria-hidden="true">
      <canvas ref={orbCanvasRef} className="lp-ind-bg-canvas" />
    </div>
  );
}
