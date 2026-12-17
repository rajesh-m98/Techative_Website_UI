/**
 * Lightweight animated canvas loops for hero/contact starfields and wave meshes.
 */
export function startCanvasLoop(
  canvas: HTMLCanvasElement,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void,
  init?: (w: number, h: number) => void,
): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let w = 0;
  let h = 0;
  let visible = false;
  let raf = 0;
  let t = 0;

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (init) init(w, h);
  };

  const loop = () => {
    t += 0.012;
    draw(ctx, w, h, t);
    raf = visible ? requestAnimationFrame(loop) : 0;
  };

  size();
  draw(ctx, w, h, 0);

  const onResize = () => {
    size();
    draw(ctx, w, h, t);
  };
  window.addEventListener("resize", onResize);

  if (reduce) {
    return () => window.removeEventListener("resize", onResize);
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  });
  io.observe(canvas);

  return () => {
    io.disconnect();
    window.removeEventListener("resize", onResize);
    if (raf) cancelAnimationFrame(raf);
  };
}

export function startStarfield(canvas: HTMLCanvasElement): () => void {
  const small =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 720px)").matches;
  let stars: {
    x: number;
    y: number;
    r: number;
    a: number;
    sp: number;
    ph: number;
    v: number;
  }[] = [];

  return startCanvasLoop(
    canvas,
    (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = s.a * (0.55 + 0.45 * Math.sin(t * s.sp + s.ph));
        let y = (s.y - t * s.v * 18) % h;
        if (y < 0) y += h;
        ctx.fillStyle = `rgba(203,225,255,${a})`;
        ctx.fillRect(s.x, y, s.r, s.r);
      }
    },
    (w, h) => {
      stars = Array.from({ length: small ? 60 : 140 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.4,
        a: Math.random() * 0.6 + 0.15,
        sp: Math.random() * 2 + 0.5,
        ph: Math.random() * 6,
        v: Math.random() * 0.5 + 0.1,
      }));
    },
  );
}

export function startWave(
  canvas: HTMLCanvasElement,
  amp: number,
  alpha: number,
): () => void {
  const small =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 720px)").matches;
  const cols = small ? 44 : 96;
  const rows = small ? 14 : 26;

  return startCanvasLoop(canvas, (ctx, w, h, t) => {
    ctx.clearRect(0, 0, w, h);
    for (let j = 0; j < rows; j++) {
      const z = j / (rows - 1);
      const ps = 0.35 + z * 0.9;
      for (let i = 0; i < cols; i++) {
        const x0 = i / (cols - 1) - 0.5;
        const y =
          Math.sin(x0 * 6 + t * 0.6 + j * 0.35) * 0.5 +
          Math.sin(x0 * 11 - t * 0.4 + j * 0.2) * 0.25 +
          Math.cos(j * 0.5 + t * 0.3) * 0.3;
        const a = (0.08 + z * 0.5) * (1 - Math.abs(x0) * 1.2);
        if (a <= 0) continue;
        ctx.fillStyle = `rgba(${
          z > 0.6 ? "103,232,249" : "14,165,233"
        },${a * alpha})`;
        const s = 1.2 + z * 1.4;
        ctx.fillRect(
          w / 2 + x0 * w * 1.25 * ps,
          h * (0.25 + z * 0.7) - y * amp * ps,
          s,
          s,
        );
      }
    }
  });
}
