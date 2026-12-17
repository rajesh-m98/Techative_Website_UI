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

/**
 * Architectural 3D isometric subdivided wireframe cube lattice (Image 11 aesthetic).
 * Renders crisp intersecting structural lines, glowing vertex cross-nodes, and floating dust.
 */
export function startWireframeCube(canvas: HTMLCanvasElement): () => void {
  const small =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 720px)").matches;
  const sub = small ? 2 : 3;

  // Build unit cube lattice vertices & axis-aligned interior/exterior struts
  const verts: [number, number, number][] = [];
  const edges: [number, number][] = [];
  const idx = (ix: number, iy: number, iz: number) =>
    ix * (sub + 1) * (sub + 1) + iy * (sub + 1) + iz;

  for (let x = 0; x <= sub; x++) {
    for (let y = 0; y <= sub; y++) {
      for (let z = 0; z <= sub; z++) {
        verts.push([
          (x / sub - 0.5) * 2,
          (y / sub - 0.5) * 2,
          (z / sub - 0.5) * 2,
        ]);
        const isShell =
          x === 0 || x === sub || y === 0 || y === sub || z === 0 || z === sub;
        if (!isShell) continue;
        if (x < sub && (y === 0 || y === sub || z === 0 || z === sub)) {
          edges.push([idx(x, y, z), idx(x + 1, y, z)]);
        }
        if (y < sub && (x === 0 || x === sub || z === 0 || z === sub)) {
          edges.push([idx(x, y, z), idx(x, y + 1, z)]);
        }
        if (z < sub && (x === 0 || x === sub || y === 0 || y === sub)) {
          edges.push([idx(x, y, z), idx(x, y, z + 1)]);
        }
      }
    }
  }

  let motes: { x: number; y: number; r: number; a: number; sp: number }[] = [];

  return startCanvasLoop(
    canvas,
    (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h);

      // Ambient micro-dust motes
      for (const m of motes) {
        const pulse = 0.4 + 0.6 * Math.sin(t * m.sp + m.x);
        ctx.fillStyle = `rgba(186, 230, 253, ${m.a * pulse})`;
        ctx.fillRect(m.x, m.y, m.r, m.r);
      }

      const cx = w * 0.5;
      const cy = h * 0.52;
      const scale = Math.min(w, h) * (small ? 0.3 : 0.27);
      const ax = 0.58 + Math.sin(t * 0.32) * 0.14;
      const ay = t * 0.35;
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);

      const proj: { x: number; y: number; z: number }[] = verts.map(
        ([vx, vy, vz]) => {
          const x1 = vx * cosY - vz * sinY;
          const z1 = vx * sinY + vz * cosY;
          const y2 = vy * cosX - z1 * sinX;
          const z2 = vy * sinX + z1 * cosX;
          const p = 3.8 / (3.8 - z2);
          return { x: cx + x1 * scale * p, y: cy + y2 * scale * p, z: z2 };
        },
      );

      // Precision wireframe segments weighted by z-depth
      ctx.lineWidth = 1;
      for (const [i, j] of edges) {
        const a = proj[i];
        const b = proj[j];
        const depth = Math.max(0.05, Math.min(0.42, (a.z + b.z + 2.4) * 0.085));
        ctx.strokeStyle = `rgba(186, 230, 253, ${depth})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Luminous specular glints at forward cube corners
      for (let k = 0; k < verts.length; k++) {
        const [vx, vy, vz] = verts[k];
        const corner =
          Math.abs(vx) === 1 && Math.abs(vy) === 1 && Math.abs(vz) === 1;
        if (!corner) continue;
        const p = proj[k];
        if (p.z < -0.1) continue;
        const glow = Math.min(0.85, 0.25 + (p.z + 0.3) * 0.35);
        const rad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 12);
        rad.addColorStop(0, `rgba(224, 242, 254, ${glow})`);
        rad.addColorStop(0.4, `rgba(56, 189, 248, ${glow * 0.45})`);
        rad.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    (w, h) => {
      motes = Array.from({ length: small ? 28 : 65 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.6,
        a: Math.random() * 0.35 + 0.08,
        sp: Math.random() * 1.6 + 0.4,
      }));
    },
  );
}
