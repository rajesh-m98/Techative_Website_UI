"use client";

let threeLoader: Promise<any> | null = null;

export function ensureThree(): Promise<any> {
  if (typeof window === "undefined") return Promise.resolve(null);
  const w = window as any;
  if (w.THREE) return Promise.resolve(w.THREE);
  if (threeLoader) return threeLoader;

  threeLoader = new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="/assets/three.min.js"]',
    );
    if (existing) {
      if (w.THREE) {
        resolve(w.THREE);
        return;
      }
      let settled = false;
      const done = (val: any) => {
        if (settled) return;
        settled = true;
        window.clearInterval(poll);
        resolve(val);
      };
      // Handle Next.js <Script> whose load event may fire before or right around mount
      const poll = window.setInterval(() => {
        if (w.THREE) done(w.THREE);
      }, 60);
      window.setTimeout(() => done(w.THREE || null), 5000);
      existing.addEventListener("load", () => done(w.THREE || null), { once: true });
      existing.addEventListener("error", () => done(null), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "/assets/three.min.js";
    script.async = true;
    script.onload = () => resolve(w.THREE);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });
  return threeLoader;
}

export function mountFilmStage(
  filmEl: HTMLElement,
  THREE: any,
): () => void {
  const host = filmEl.querySelector<HTMLElement>("#scene");
  const screen = filmEl.querySelector<HTMLElement>(".screen");
  const open = filmEl.querySelector<HTMLElement>(".opening");
  const end = filmEl.querySelector<HTMLElement>(".explain");
  const cinWrap = filmEl.querySelector<HTMLElement>(".cin-wrap");
  const guideEl = filmEl.querySelector<HTMLElement>("#guide");
  const watch = filmEl.querySelector<HTMLButtonElement>("#watch");
  const barFill = filmEl.querySelector<HTMLElement>(".cin-bar i");

  if (
    !host ||
    !screen ||
    !open ||
    !end ||
    !cinWrap ||
    !guideEl ||
    !watch ||
    !barFill ||
    !THREE
  ) {
    filmEl.classList.add("still");
    if (end) (end as any).inert = false;
    return () => {};
  }

  let disposed = false;
  let rafId = 0;

  let renderer: any;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    filmEl.classList.add("still");
    (end as any).inert = false;
    return () => {};
  }

  host.replaceChildren(renderer.domElement);

  const T = THREE;
  const scene = new T.Scene();
  const cam = new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 100);
  const root = new T.Group();
  cam.position.z = 22;
  scene.add(root);

  const clamp = (x: number) => Math.max(0, Math.min(1, x));
  const smooth = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));
  const mix = (a: number, b: number, f: number) => a + (b - a) * f;

  function shape(points: [number, number][], r: number) {
    const s = new T.Shape();
    points.forEach(([x, y], i) => {
      const to = (j: number): [number, number] => {
        const [u, v] = points[(i + j + points.length) % points.length];
        const k = r / Math.hypot(u - x, v - y);
        return [x + k * (u - x), y + k * (v - y)];
      };
      const [sx, sy] = to(-1);
      if (i) s.lineTo(sx, sy);
      else s.moveTo(sx, sy);
      const [ex, ey] = to(1);
      s.quadraticCurveTo(x, y, ex, ey);
    });
    s.closePath();
    return s;
  }

  const extrude = (s: any, d: number, b: number) =>
    new T.ExtrudeGeometry(s, {
      depth: d,
      bevelThickness: b,
      bevelSize: b,
      bevelSegments: 3,
      curveSegments: 5,
    });

  const mat = (c: number, m = 0.42, r = 0.29) =>
    new T.MeshStandardMaterial({ color: c, metalness: m, roughness: r });

  function mesh(
    g: any,
    m: any,
    parent: any = root,
    x = 0,
    y = 0,
    z = 0,
  ) {
    const o = new T.Mesh(g, m);
    parent.add(o);
    o.position.set(x, y, z);
    return o;
  }

  function light(c: number, p: number, x: number, y: number, z: number) {
    const l = new T.DirectionalLight(c, p);
    scene.add(l);
    l.position.set(x, y, z);
    return l;
  }

  light(0xdcedff, 2.15, -4, 6, 6);
  light(0x629fff, 1.7, 4, -4, 1);
  light(0xffd8bf, 0.8, -2, 1, 4);
  scene.add(new T.HemisphereLight(0xeaf4ff, 0x778bbb, 0.7));
  const lamp = new T.PointLight(0xc0e9ff, 22, 8);
  scene.add(lamp);

  function tex(n: number, fn: (c: CanvasRenderingContext2D, n: number) => void) {
    const c = document.createElement("canvas");
    c.width = c.height = n;
    const ctx = c.getContext("2d");
    if (ctx) fn(ctx, n);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  }

  const env = tex(256, (c) => {
    c.fillStyle = "#212a40";
    c.fillRect(0, 0, 256, 256);
    const bands: [number, number, number, number, string][] = [
      [0, 10, 256, 45, "#637696"],
      [0, 58, 256, 10, "white"],
      [10, 78, 58, 61, "#c1d9ff"],
      [98, 50, 12, 160, "white"],
      [170, 64, 62, 35, "#fff"],
      [0, 155, 256, 15, "#336ec9"],
    ];
    for (const [x, y, w, h, col] of bands) {
      c.fillStyle = col;
      c.fillRect(x, y, w, h);
    }
  });
  env.mapping = T.EquirectangularReflectionMapping;
  scene.environment = env;

  const parts: { group: any; x: number; y: number; id: number | undefined }[] = [];
  const paths = [
    "M-19 17V-7L0 -18 19 -7V17H-19 M-11 17V-3H11V17 M-10 4H10M-10 11H10",
    "M-19 -17H-13L-6 9H13L19 -9H-10 M-5 16h1 M11 16h1",
    "M-17 17V3H-11V17Z M-3 17V-6H3V17Z M11 17V-17H17V17Z",
    "M-18 -12H5V11H-18Z M5 -6H13L20 3V11H5 M-8 14a4 4 0 1 0 0 .1 M12 14a4 4 0 1 0 0 .1",
    "M-12 -14H12Q19 -14 19 -7V5Q19 12 12 12H-3L-13 19V12Q-19 12 -19 5V-7Q-19 -14 -12 -14Z M-8 -1h.2M0 -1h.2M8 -1h.2",
    "M-17 5V0A17 17 0 0 1 17 0V9Q17 18 5 18H1M-17 0H-10V11H-17ZM17 0H10V11H17Z",
  ];

  function icon(i: number, p: any, z: number, size = 0.87) {
    const t = tex(256, (c) => {
      c.translate(128, 128);
      c.scale(4.5, -4.5);
      c.scale(1, -1);
      c.lineJoin = c.lineCap = "round";
      c.lineWidth = 3.6;
      c.strokeStyle = i === 1 ? "#101c30" : "#f4fbff";
      c.shadowColor = "#011435";
      c.shadowOffsetY = 6;
      c.shadowBlur = 6;
      c.stroke(new Path2D(paths[i]));
    });
    mesh(
      new T.PlaneGeometry(size, size),
      new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }),
      p,
      0,
      0,
      z,
    );
  }

  const idMap: Record<string, number> = {
    "0,0": 1,
    "0,-2": 4,
    "-1,0": 0,
    "1,-1": 2,
    "1,1": 3,
    "0,2": 5,
  };

  const geom = extrude(
    shape(
      [
        [1.32, 0],
        [-0.66, 1.143],
        [-0.66, -1.143],
      ],
      0.19,
    ),
    0.32,
    0.069,
  );
  const materials = [
    mat(0x253755),
    mat(0x314565),
    mat(0x192b48),
    mat(0xff690e, 0.14, 0.23),
    mat(0x087def, 0.23, 0.24),
  ];

  for (let j = -6; j <= 6; j++) {
    for (let i = -3; i <= 3; i++) {
      const flip = (i + j) % 2 !== 0;
      const x = i * 2.25 + (flip ? 0.75 : 0);
      const y = j * 1.299;
      const id = idMap[`${i},${j}`];
      const group = new T.Group();
      root.add(group);
      group.position.set(x, y, 0);
      const tile = mesh(
        geom,
        materials[
          id === 1 ? 3 : id === 4 ? 4 : Math.abs(i * 3 + j + 2) % 3
        ],
        group,
      );
      if (flip) tile.rotation.z = Math.PI;
      if (id != null) icon(id, group, 0.4);
      parts.push({ group, x, y, id });
    }
  }

  let sx = 0;
  let sy = 0;
  let width = host.clientWidth || 1;
  let height = host.clientHeight || 1;
  let px = 0;
  let py = 0;
  let hover = false;
  let small = false;
  let time = 0;
  let prev = performance.now();
  const paused = matchMedia("(prefers-reduced-motion:reduce)").matches;

  function resize() {
    width = Math.max(1, host!.clientWidth);
    height = Math.max(1, host!.clientHeight);
    small = window.innerWidth <= 800;
    const h = small
      ? Math.max(height < 751 ? 17 : 14, (7.5 * height) / width)
      : Math.max(8.1, (12 * height) / width);
    cam.top = h / 2;
    cam.bottom = -h / 2;
    cam.right = (h * width) / height / 2;
    cam.left = -cam.right;
    cam.updateProjectionMatrix();
    renderer.setPixelRatio(small ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
  }

  const pointer = new T.Vector2();
  const ray = new T.Raycaster();
  const plane = new T.Plane();
  const hit = new T.Vector3();
  const normal = new T.Vector3();
  const articles = Array.from(end.querySelectorAll<HTMLElement>("article"));
  const buttons = Array.from(end.querySelectorAll<HTMLButtonElement>("button"));

  let pos = 0;
  let run = 0;
  let distance = 0;
  let active = true;
  let current = -1;
  let span = cinWrap.clientWidth || width;

  const world = new T.Scene();
  world.add(new T.HemisphereLight(0xeaf4ff, 0x587297, 1.35));
  for (const [color, power, x, y, z] of [
    [0xffffff, 2.5, -5, 7, 6],
    [0x65bfff, 3, 5, 4, -4],
    [0xffaa76, 1.2, 4, -2, 3],
  ] as [number, number, number, number, number][]) {
    const l = new T.DirectionalLight(color, power);
    l.position.set(x, y, z);
    world.add(l);
  }

  function industry(indScene: any, idx: number) {
    const camera = new T.OrthographicCamera(-5, 5, 3.4, -3.4, 0.01, 90);
    camera.position.z = 22;
    const indRoot = new T.Group();
    indScene.add(indRoot);
    const PI = Math.PI;
    const TAU = 2 * PI;
    const ease = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));
    const loops: ((t: number, st: number) => void)[] = [];
    let tilt = 0.24;
    let yaw = -0.36;
    let phase = 0;
    let stage = 0;

    function add(g: any, parent: any, x = 0, y = 0, z = 0) {
      parent.add(g);
      g.position.set(x, y, z);
      return g;
    }
    const group = (p: any = indRoot, x = 0, y = 0, z = 0) =>
      add(new T.Group(), p, x, y, z);
    const material = (c: number, m = 0.36, r = 0.28) =>
      new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });

    const ink = material(0x122744);
    const steel = material(0x49749f, 0.68);
    const white = material(0xd4e9ff);
    const azure = material(0x1976dd);
    const orange = material(0xff7121, 0.14);
    const dark = material(0x071528);
    const ice = new T.MeshBasicMaterial({ color: 0x9beaff });
    const hot = new T.MeshBasicMaterial({ color: 0xffae5b });
    const indMesh = (p: any, geo: any, m: any, x = 0, y = 0, z = 0) =>
      add(new T.Mesh(geo, m), p, x, y, z);
    const geos = new Map<string, any>();

    function slab(
      p: any,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      m: any,
      r = 0.055,
    ) {
      r = Math.min(r, w * 0.21, h * 0.21, d * 0.38);
      const key = [w, h, d, r].join();
      if (!geos.has(key)) {
        const a = w / 2 - r;
        const b = h / 2 - r;
        const k = r * 0.85;
        const s = new T.Shape();
        s.moveTo(-a + k, -b);
        s.lineTo(a - k, -b);
        s.quadraticCurveTo(a, -b, a, -b + k);
        s.lineTo(a, b - k);
        s.quadraticCurveTo(a, b, a - k, b);
        s.lineTo(-a + k, b);
        s.quadraticCurveTo(-a, b, -a, b - k);
        s.lineTo(-a, -b + k);
        s.quadraticCurveTo(-a, -b, -a + k, -b);
        geos.set(
          key,
          new T.ExtrudeGeometry(s, {
            depth: d - 2 * r,
            bevelThickness: r,
            bevelSize: r,
            bevelSegments: 3,
            curveSegments: 4,
          }).center(),
        );
      }
      return indMesh(p, geos.get(key), m, x, y, z);
    }

    function tube(p: any, points: [number, number, number][], m: any, r = 0.025) {
      const curve = new T.CatmullRomCurve3(
        points.map((a) => new T.Vector3(...a)),
        false,
        "catmullrom",
        0.08,
      );
      return indMesh(
        p,
        new T.TubeGeometry(curve, Math.max(points.length * 4, 20), r, 8, false),
        m,
      );
    }

    const rod = (p: any, x: number, y: number, z: number, r: number, h: number, m: any) =>
      indMesh(p, new T.CylinderGeometry(r, r, h, 36), m, x, y, z);
    const dot = (p: any, x: number, y: number, z: number, r: number, m: any) =>
      indMesh(p, new T.SphereGeometry(r, 20, 14), m, x, y, z);
    const ring = (p: any, x: number, y: number, z: number, r: number, m: any, w = 0.035) =>
      indMesh(p, new T.TorusGeometry(r, w, 10, 64), m, x, y, z);

    function print(
      p: any,
      str: string,
      x: number,
      y: number,
      z: number,
      w: number,
      color = "#d9f4ff",
      bg = "",
    ) {
      const c = document.createElement("canvas");
      c.width = 768;
      c.height = 128;
      const ctx = c.getContext("2d")!;
      if (bg) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 768, 128);
      }
      ctx.fillStyle = color;
      ctx.font = "600 85px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const strW = Math.max(ctx.measureText(str).width, 100);
      ctx.fillText(str, 384, 66, 746);
      const t = new T.CanvasTexture(c);
      t.colorSpace = T.SRGBColorSpace;
      t.anisotropy = 4;
      const ratio = Math.min(strW, 746) / 768;
      return indMesh(
        p,
        new T.PlaneGeometry(w / ratio, w / (ratio * 6)),
        new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }),
        x,
        y,
        z,
      );
    }

    function ground(w = 6.5, d = 3.2) {
      slab(indRoot, 0, -1.69, 0, w, 0.38, d, ink, 0.15);
      slab(indRoot, 0, -1.5, 0, w - 0.13, 0.038, d - 0.13, steel);
      slab(indRoot, 0, -1.64, d / 2, w * 0.74, 0.024, 0.018, ice);
    }

    function parcel(p: any, x: number, y: number, z: number, s = 1, m = orange) {
      const g = group(p, x, y, z);
      g.scale.setScalar(s);
      slab(g, 0, 0, 0, 1, 0.88, 0.97, m);
      slab(g, 0, 0.443, 0, 0.19, 0.013, 0.95, white);
      slab(g, 0, 0.27, 0.49, 0.19, 0.32, 0.01, white);
      slab(g, -0.24, -0.14, 0.49, 0.32, 0.19, 0.014, white);
      for (let j = 0; j < 6; j++)
        slab(g, -0.36 + j * 0.046, -0.14, 0.504, j % 2 ? 0.014 : 0.024, 0.13, 0.012, ink);
      return g;
    }

    function check(p: any, x: number, y: number, z: number, s = 1) {
      const g = group(p, x, y, z);
      g.scale.setScalar(s);
      rod(g, 0, 0, 0, 0.39, 0.1, azure).rotation.x = PI / 2;
      tube(g, [[-0.19, 0, 0.08], [-0.05, -0.13, 0.08], [0.2, 0.14, 0.08]], ice, 0.043);
      return g;
    }

    function till(p: any, x: number, y: number, z: number, txt = "₹ 1,200") {
      const g = group(p, x, y, z);
      slab(g, 0, 0.11, 0, 2, 0.22, 1.17, ink);
      slab(g, 0, 0.7, 0, 0.36, 1.2, 0.3, steel);
      const f = group(g, 0, 1.72, 0);
      f.rotation.x = -0.14;
      slab(f, 0, 0, 0, 2.72, 1.94, 0.25, steel, 0.12);
      slab(f, 0, 0, 0.13, 2.55, 1.78, 0.04, dark);
      print(f, txt, 0, 0.21, 0.17, 1.78);
      for (let j = 0; j < 3; j++)
        slab(f, j * 0.73 - 0.73, -0.45, 0.17, 0.58, 0.22, 0.06, j === 2 ? orange : azure);
      return g;
    }

    function slip(p: any, x: number, y: number, z: number, title = "INVOICE") {
      const g = group(p, x, y, z);
      slab(g, 0, 0, 0, 1.66, 2.52, 0.075, white);
      print(g, title, 0, 0.9, 0.05, 1.16, "#15314e");
      for (let j = 0; j < 5; j++)
        slab(g, j % 2 ? -0.15 : 0, 0.52 - j * 0.19, 0.05, j % 2 ? 0.97 : 1.27, 0.052, 0.025, steel);
      for (let j = 0; j < 23; j++)
        slab(g, -0.54 + j * 0.048, -0.87, 0.05, 0.012 + (j % 3) * 0.011, 0.29, 0.02, dark);
      return g;
    }

    const alloy = material(0x9bb7d9, 0.51, 0.27);
    const rubber = material(0x07132a, 0.13, 0.56);
    const jade = new T.MeshBasicMaterial({ color: 0x69ffce });

    function deck() {
      ground(6.65, 3.45);
      for (const x of [-3, 3]) {
        slab(indRoot, x, -1.62, 1.735, 0.34, 0.07, 0.03, hot);
        for (let j = 0; j < 4; j++)
          slab(indRoot, x * 0.88 + j * 0.12 - 0.18, -1.46, 1.4, 0.05, 0.02, 0.28, orange).rotation.y = 0.38;
      }
      slab(indRoot, 0, -1.92, 0, 5.96, 0.12, 3.08, dark);
      slab(indRoot, 0, -1.845, 0, 6.12, 0.05, 3.11, azure);
    }

    function factory() {
      deck();
      const rollers = group(indRoot, 0, -0.76, 0.65);
      for (const z of [-0.74, 0.74]) {
        slab(rollers, 0, -0.23, z, 6.26, 0.47, 0.14, steel);
        slab(rollers, 0, -0.16, z + 0.08, 6.16, 0.055, 0.025, ice);
        for (const x of [-2.61, 2.61]) slab(rollers, x, -0.52, z, 0.3, 0.47, 0.18, ink);
      }
      for (let j = -9; j <= 9; j++)
        rod(rollers, j * 0.33, 0, 0, 0.143, 1.44, alloy).rotation.x = PI / 2;

      const arm = group(indRoot, -2.22, 0, 0.65);
      rod(arm, 0, -0.54, -1.46, 0.48, 1.89, ink);
      slab(arm, 0, 0.45, -0.72, 0.56, 0.35, 1.54, steel);
      rod(arm, 0, 0.33, -1.46, 0.51, 0.13, orange);
      rod(arm, 0, -1.31, -1.46, 0.63, 0.28, steel);

      const upper = group(arm, 0, 0.55, 0);
      const fore = group(upper, 1.89, 0, 0);
      const tool = group(fore, 1.74, 0, 0);

      for (const [link, length] of [
        [upper, 1.89],
        [fore, 1.74],
      ] as [any, number][]) {
        slab(link, length / 2, 0, 0, length, 0.46, 0.46, orange, 0.1);
        slab(link, length / 2, 0, 0.24, length * 0.62, 0.14, 0.04, ink);
        rod(link, 0, 0, 0, 0.35, 0.62, ink).rotation.x = PI / 2;
        rod(link, 0, 0, 0.32, 0.24, 0.09, alloy).rotation.x = PI / 2;
        rod(link, 0, 0, 0.37, 0.11, 0.04, azure).rotation.x = PI / 2;
        tube(
          link,
          [[0, 0.3, 0], [0.35, 0.44, 0], [length - 0.36, 0.4, 0], [length, 0.19, 0]],
          rubber,
          0.055,
        );
      }

      rod(tool, 0, 0, 0, 0.26, 0.56, steel).rotation.x = PI / 2;
      rod(tool, 0, -0.25, 0, 0.16, 0.56, ink);
      rod(tool, 0, -0.59, 0, 0.084, 0.25, hot);
      const weld = add(new T.PointLight(0x74eaff, 2, 2), tool, 0, -0.69, 0.15);
      const sparks = Array.from({ length: 16 }, (_, j) =>
        slab(tool, 0, 0, 0, 0.026, 0.13, 0.025, j % 3 ? hot : ice),
      );
      const pieces = [-1, 0, 1, 2].map(() => {
        const g = group(indRoot);
        rod(g, 0, 0, 0, 0.56, 0.22, steel);
        rod(g, 0, 0.21, 0, 0.39, 0.21, alloy);
        rod(g, 0, 0.32, 0, 0.21, 0.025, dark);
        for (let j = 0; j < 8; j++)
          rod(g, 0.46 * Math.sin((j * PI) / 4), 0.114, 0.46 * Math.cos((j * PI) / 4), 0.049, 0.046, ink);
        return g;
      });
      for (const x of [1.9, 2.36]) slab(indRoot, x, -0.06, -0.46, 0.09, 2.6, 0.18, steel);
      slab(indRoot, 2.12, 1.35, -0.4, 1.42, 0.94, 0.2, ink);
      const lights = Array.from({ length: 5 }, (_, j) =>
        slab(indRoot, 1.68 + j * 0.22, 1.35, -0.28, 0.135, 0.43, 0.04, j === 4 ? jade : azure),
      );

      loops.push((t) => {
        const q = (t * 0.31) % 1;
        const advance = ease(q / 0.35);
        pieces.forEach((g, j) => {
          const x = (j - 2 + advance) * 1.98;
          g.position.set(x, -0.49, 0.65);
          g.scale.setScalar(0.001 + ease((3.11 - Math.abs(x)) / 0.91));
        });
        const work = ease((q - 0.28) / 0.14) - ease((q - 0.79) / 0.17);
        const dx = 1.94 + 0.51 * work + 0.15 * Math.sin(q * 12) * work;
        const dy = 1.14 - 1.13 * work;
        const b = -Math.acos((dx * dx + dy * dy - 1.89 ** 2 - 1.74 ** 2) / (2 * 1.89 * 1.74));
        const a = Math.atan2(dy, dx) - Math.atan2(1.74 * Math.sin(b), 1.89 + 1.74 * Math.cos(b));
        upper.rotation.z = a;
        fore.rotation.z = b;
        tool.rotation.z = -a - b;
        weld.intensity = work > 0.98 ? 1.8 + 0.8 * Math.sin(t * 35) : 0;
        sparks.forEach((s, j) => {
          const r = (t * 2.7 + j * 0.39) % 1;
          const theta = j * 2.4;
          s.visible = work > 0.98;
          s.position.set(Math.cos(theta) * r * 0.76, -0.7 + 0.75 * r - 1.1 * r * r, Math.sin(theta) * r * 0.6);
          s.rotation.z = -Math.cos(theta);
          s.scale.y = 1 - r;
        });
        lights.forEach((l, j) => (l.scale.y = 0.28 + 0.19 * j + 0.13 * Math.sin(t * 3 + j)));
      });
    }

    function studio() {
      yaw = -0.18;
      tilt = 0.1;
      rod(indRoot, 0, 2.16, -0.48, 0.065, 6.02, alloy).rotation.z = PI / 2;
      for (const x of [-3, 3]) dot(indRoot, x, 2.16, -0.48, 0.12, orange);
      const tops = [white, orange, azure].map((fabric, j) => {
        const g = group(indRoot);
        tube(g, [[0, 1.57, 0], [0, 1.93, 0], [0.15, 2.14, 0], [0, 2.31, 0], [-0.15, 2.16, 0]], alloy, 0.038);
        tube(g, [[-1.36, 1.05, 0], [0, 1.66, 0], [1.36, 1.05, 0]], alloy, 0.073);
        const s = new T.Shape();
        s.moveTo(-0.5, 1.47);
        s.bezierCurveTo(-0.4, 0.88, 0.4, 0.88, 0.5, 1.47);
        for (const [x, y] of [
          [1.25, 1.21], [2.02, 0.24], [1.35, -0.19], [1.04, 0.23],
          [1.12, -1.87], [-1.12, -1.87], [-1.04, 0.23], [-1.35, -0.19],
          [-2.02, 0.24], [-1.25, 1.21],
        ]) {
          s.lineTo(x, y);
        }
        s.closePath();
        indMesh(g, new T.ExtrudeGeometry(s, { depth: 0.16, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4 }), fabric);
        tube(g, [[-0.54, 1.5, 0.25], [-0.38, 1.13, 0.25], [0, 0.99, 0.25], [0.38, 1.13, 0.25], [0.54, 1.5, 0.25]], j === 0 ? azure : white, 0.065);
        for (const sign of [-1, 1]) tube(g, [[1.34 * sign, -0.09, 0.25], [1.94 * sign, 0.29, 0.25]], alloy, 0.025);
        slab(g, 0.54, 0.32, 0.25, 0.64, 0.66, 0.04, j === 2 ? ink : steel);
        slab(g, 0.54, 0.55, 0.28, 0.61, 0.045, 0.02, white);
        return g;
      });
      const front = tops[2];
      const hem = Array.from({ length: 18 }, (_, j) => slab(front, j * 0.117 - 1, -1.72, 0.25, 0.074, 0.022, 0.02, white));
      const needle = group(front);
      rod(needle, 0, 0.43, 0, 0.021, 0.86, white);
      slab(needle, 0, 0.9, 0, 0.13, 0.32, 0.12, orange);
      const tag = group(front, -0.55, 1.51, 0.33);
      tube(tag, [[0, 0, 0], [0, -0.65, 0.07]], white, 0.018);
      slab(tag, 0, -1.05, 0.08, 0.64, 0.92, 0.06, white);
      print(tag, "M", 0, -0.92, 0.12, 0.24, "#163662");
      for (let j = -5; j <= 5; j++) slab(tag, j * 0.043, -1.28, 0.12, j % 2 ? 0.016 : 0.031, 0.14, 0.012, rubber);

      loops.push((t) => {
        const fan = 0.33 + 0.67 * ease(phase * 0.94);
        tops.forEach((g, j) => {
          const dir = [-1, 1, 0][j];
          g.position.set(dir * 1.16 * fan, -0.06, -0.88 + 0.52 * j);
          g.rotation.set(0.02 * Math.cos(t + j), -dir * 0.38 * fan + 0.055 * Math.sin(t + j), 0.045 * Math.sin(t * 1.35 + j));
        });
        tag.rotation.z = -0.26 + 0.15 * Math.cos(2 * t);
        const q = (t * 0.23) % 1;
        needle.position.set(-1 + 2 * clamp(q * 1.4), -1.72 + 0.07 * Math.cos(t * 32), 0.32);
        needle.visible = q < 0.73;
        hem.forEach((s, j) => (s.visible = j < q * 25));
      });
    }

    function freight() {
      deck();
      yaw = -0.44;
      tilt = 0.27;
      const truck = group(indRoot, 0, 0, 0.45);
      slab(truck, 0, -0.82, 0, 5.87, 0.29, 1.52, ink);
      slab(truck, -0.72, -0.63, 0, 4.44, 0.13, 1.65, alloy);
      for (const side of [-1, 1]) {
        for (const x of [-2.32, -1.34, 2.15]) {
          rod(truck, x, -1.09, 0.73 * side, 0.39, 0.26, rubber).rotation.x = PI / 2;
          rod(truck, x, -1.09, 0.88 * side, 0.21, 0.065, alloy).rotation.x = PI / 2;
          rod(truck, x, -1.09, 0.92 * side, 0.085, 0.02, ink).rotation.x = PI / 2;
        }
        for (let k = 0; k < 7; k++) slab(truck, k * 0.6 - 2.6, -0.77, 0.78 * side, 0.32, 0.07, 0.02, k % 2 ? hot : white);
      }
      slab(truck, 2.2, 0.17, 0, 1.38, 1.68, 1.52, azure, 0.16);
      slab(truck, 2.2, 0.43, 0, 1.43, 0.73, 1.55, dark, 0.13);
      slab(truck, 2.2, 0.93, 0, 1.5, 0.19, 1.64, white);
      slab(truck, 2.92, -0.43, 0, 0.08, 0.46, 1.36, ink);
      for (const z of [-0.58, 0.58]) slab(truck, 2.99, -0.51, z, 0.055, 0.16, 0.24, ice);
      for (const x of [-2.77, 1.04]) slab(indRoot, x, 0.17, -1.37, 0.18, 3.32, 0.25, steel);
      slab(indRoot, -0.86, 1.91, -1.37, 4.21, 0.26, 0.28, orange);

      function coil(x: number) {
        const g = group(truck, x, 0.064, 0);
        const ringShape = new T.Shape();
        ringShape.absarc(0, 0, 0.62, 0, TAU, false);
        const hole = new T.Path();
        hole.absarc(0, 0, 0.29, 0, TAU, true);
        ringShape.holes.push(hole);
        indMesh(g, new T.ExtrudeGeometry(ringShape, { depth: 1.14, bevelEnabled: false, curveSegments: 28 }), alloy, 0, 0, -0.57);
        for (let j = 0; j < 6; j++) ring(g, 0, 0, 0.575, 0.31 + j * 0.055, steel, 0.014);
        for (const z of [-0.33, 0.33]) ring(g, 0, 0, z, 0.62, azure, 0.042);
        return g;
      }

      coil(-2.18);
      coil(-0.85);
      const load = coil(0.48);
      const hoist = group(indRoot, 0.48, 1.89, 0);
      slab(hoist, 0, 0, -0.54, 0.36, 0.31, 1.9, ink);
      const cable = rod(hoist, 0, 0, 0.39, 0.033, 1, alloy);
      const magnet = slab(hoist, 0, 0, 0.39, 0.69, 0.16, 0.59, orange);

      loops.push((t) => {
        const q = (t * 0.16) % 1;
        const f = ease(q * 2.5) - ease((q - 0.85) / 0.15);
        const drive = ease((q - 0.61) / 0.14) - ease((q - 0.75) / 0.13);
        load.position.y = 0.064 + 0.98 * (1 - f);
        magnet.position.y = -0.15 - (1.89 - load.position.y - 0.85) * (1 - ease((q - 0.45) / 0.14) + ease((q - 0.88) / 0.1));
        cable.position.y = magnet.position.y / 2;
        cable.scale.y = -magnet.position.y;
        truck.position.x = 0.69 * drive;
      });
    }

    function storeFront() {
      ground(6.6, 3.5);
      slab(indRoot, 0, 0.26, -1.49, 5.88, 3.56, 0.18, ink);
      for (let j = -5; j <= 5; j++) {
        const x = j * 0.55;
        const m = j % 2 ? azure : white;
        slab(indRoot, x, 1.91, -0.94, 0.55, 0.15, 1.46, m).rotation.x = 0.23;
        rod(indRoot, x, 1.72, -0.24, 0.273, 0.15, m).rotation.x = PI / 2;
      }
      for (let j = 0; j < 3; j++) {
        slab(indRoot, 0, j * 0.73 - 0.58, -1.12, 5.64, 0.07, 0.51, steel);
        for (let k = -5; k <= 5; k++)
          slab(indRoot, k * 0.48, j * 0.73 - 0.29, -1.12, 0.34, 0.48, 0.32, [azure, alloy, orange, white][(j + k + 8) % 4]);
      }
      slab(indRoot, 0, -0.98, 0.58, 6, 1.01, 1.81, steel);
      slab(indRoot, 0, -0.46, 0.58, 6.18, 0.14, 1.95, ink);
      slab(indRoot, 0, -0.78, 1.49, 5.8, 0.049, 0.019, ice);
      const posObj = till(indRoot, -1.48, -0.4, 0.25, "₹ 1,200");
      posObj.scale.setScalar(0.66);
      const printer = group(indRoot, 1.94, -0.16, 0.63);
      slab(printer, 0, 0, 0, 1.28, 0.51, 0.88, ink);
      slab(printer, 0, 0.263, 0, 1.07, 0.02, 0.12, steel);
      const bill = slip(printer, 0, 0.3, 0, "PAID");
      const item = parcel(indRoot, 0, -0.024, 1.1, 0.78);
      const laser = slab(indRoot, 0, 0, 1.51, 0.88, 0.019, 0.02, hot);
      const done = check(posObj, 1.17, 2.47, 0.4);

      loops.push((t) => {
        const q = (t * 0.23) % 1;
        item.position.x = -2.1 + 2.1 * ease(q * 4) + 0.94 * ease((q - 0.55) * 4);
        item.scale.setScalar(0.001 + 0.77 * ease(q * 10) * (1 - ease((q - 0.86) * 8)));
        laser.visible = q > 0.2 && q < 0.57;
        laser.position.y = 0.28 - 0.58 * clamp((q - 0.2) * 2.8);
        const f = ease((q - 0.5) * 4) * (1 - ease((q - 0.89) * 10));
        bill.scale.set(0.55, 0.001 + 0.56 * f, 0.55);
        bill.position.y = 0.27 + 0.64 * f;
        done.scale.setScalar(0.01 + 0.89 * f);
      });
    }

    [factory, studio, freight, storeFront][idx]();

    let clock = 0;
    let previous = 0;
    return (u: number, t: number, w: number, h: number, show: number, offset: number) => {
      indRoot.visible = show > 0;
      if (!indRoot.visible) return;
      phase = u * 3;
      stage = Math.round(phase);
      const size = Math.min(small ? w * 0.11 : span * 0.066, h * (small ? 0.045 : 0.094));
      indRoot.position.set((small ? 0 : span * 0.249) + offset * size * 4.1, small ? -h * 0.088 : h * 0.025, 0);
      indRoot.rotation.set(tilt + 0.06 * Math.cos(u * 3) + sy * 0.07, yaw - 0.16 + 0.42 * u + sx * 0.16 + (1 - show) * 0.8, 0);
      indRoot.scale.setScalar(size * show);
      clock += Math.min(0.06, t - previous);
      previous = t;
      loops.forEach((fn) => fn(clock + u * 2.28, stage));
    };
  }

  const camera2 = new T.OrthographicCamera(-1, 1, 1, -1, 1, 6000);
  camera2.position.z = 3000;
  const models: (null | ((u: number, t: number, w: number, h: number, show: number, offset: number) => void))[] =
    articles.map(() => null);

  function layout() {
    if (disposed) return;
    resize();
    span = cinWrap!.clientWidth || width;
    Object.assign(camera2, {
      left: -width / 2,
      right: width / 2,
      top: height / 2,
      bottom: -height / 2,
    });
    camera2.updateProjectionMatrix();
    distance = filmEl.offsetHeight - screen!.offsetHeight;
    guideEl!.style.top = distance * 0.325 + 76 + "px";
  }

  buttons.forEach((b, i) => {
    b.onclick = () => {
      run = 0;
      window.scrollTo({
        top: filmEl.getBoundingClientRect().top + window.scrollY + distance * (0.325 + i * 0.195),
        behavior: "smooth",
      });
    };
  });

  function draw(t: number, p: number, dt: number) {
    const phaseFn = (a: number, b: number) => smooth((p - a) / (b - a));
    const fly = phaseFn(0.025, 0.225);
    const first = 1 - phaseFn(0.095, 0.178);
    open!.style.clipPath = "inset(-50px -60px " + 100 * (1 - first) + "% -60px)";
    open!.style.opacity = String(Math.sqrt(first));
    open!.style.translate = "0 " + -44 * (1 - first) + "px";
    (open as any).inert = first < 0.5;
    end!.style.opacity = String(Math.sqrt(phaseFn(0.17, 0.215)));
    (end as any).inert = p < 0.194;
    barFill!.style.transform = "scaleX(" + p + ")";
    screen!.style.setProperty("--veil", String(first));

    sx = mix(sx, hover ? px : 0.35 * Math.sin(t * 0.6), Math.min(1, dt * 4));
    sy = mix(sy, hover ? py : 0.4 * Math.cos(t * 0.75), Math.min(1, dt * 4));

    if (p < 0.25) {
      const x = small ? 0 : cam.right * 0.465;
      const y = small ? -cam.top * ((height < 751 ? 0.56 : 0.46) - 0.28 * fly) : 0;
      lamp.position.set(x + sx * 3.8, y + sy * 3, 3.6);
      root.position.set(x, y, 0);
      root.rotation.set((-0.43 + sy * 0.08) * (1 - fly), (0.21 + sx * 0.11) * (1 - fly), -0.15 + 0.6 * fly);
      root.updateMatrixWorld();
      normal.set(0, 0, 1).applyQuaternion(root.quaternion);
      plane.setFromNormalAndCoplanarPoint(normal, root.position);
      pointer.set(sx, sy);
      ray.setFromCamera(pointer, cam);
      ray.ray.intersectPlane(plane, hit);
      root.worldToLocal(hit);

      for (const { group: g, x: a, y: b, id } of parts) {
        const d = Math.hypot(a - hit.x, b - hit.y);
        const k = phaseFn(0.025, 0.249 - 0.011 * Math.min(8, Math.hypot(a, b)));
        g.position.set(
          a * (1 - k),
          b * (1 - k),
          (id === 1 ? 0.23 : 0.03) + 0.08 * Math.cos(1.7 * t - a - b) + (hover ? 0.8 : 0.32) * Math.exp(-0.62 * d * d),
        );
        g.rotation.y = k * 1.45;
        g.scale.setScalar(Math.max(0.001, 1 - k));
      }
      renderer.render(scene, cam);
    }

    if (p > 0.145) {
      const f = (p - 0.23) / 0.195;
      const i = Math.max(0, Math.min(3, Math.floor(f)));
      const u = clamp(f - i);
      if (current !== i) {
        current = i;
        articles.forEach((a, j) => {
          (a as any).inert = i !== j;
          buttons[j].setAttribute("aria-pressed", String(i === j));
        });
      }
      buttons[i].style.setProperty("--amount", String(u));
      models.forEach((render, j) => {
        const local = f - j;
        const enter = j ? smooth((local + 0.16) / 0.32) : phaseFn(0.126, 0.246);
        const exit = j === 3 ? 0 : smooth((local - 0.84) / 0.32);
        if (!render && enter > exit) render = models[j] = industry(world, j);
        if (render) render(clamp(local), t, width, height, enter - exit, j === 0 ? -exit : 1 - enter - exit);
      });
      renderer.autoClear = p >= 0.25;
      renderer.clearDepth();
      renderer.render(world, camera2);
      renderer.autoClear = true;
    }
  }

  const travel = () => Math.max(0, -filmEl.getBoundingClientRect().top);
  const stop = () => {
    run = 0;
  };

  let lastDraw = 0;
  const schedule = () => {
    if (!disposed && !rafId && !paused && active && !document.hidden) {
      prev = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  watch.onclick = () => {
    if (run) {
      stop();
      return;
    }
    if (pos > 0.975) {
      window.scrollTo({ top: 0, behavior: "instant" });
      pos = 0;
    }
    run = performance.now() - pos * 26500;
    schedule();
  };

  const stopEvents = ["wheel", "touchstart", "keydown"] as const;
  stopEvents.forEach((name) => window.addEventListener(name, stop, { passive: true }));

  let leaveTicks = 0;
  const onPointerMove = (e: PointerEvent) => {
    const r = screen.getBoundingClientRect();
    px = ((e.clientX - r.left) / width) * 2 - 1;
    py = 1 - ((e.clientY - r.top) / height) * 2;
    hover = true;
    leaveTicks = 0;
    schedule();
  };
  const onPointerLeave = () => {
    hover = false;
    leaveTicks = 28;
    schedule();
  };
  screen.addEventListener("pointermove", onPointerMove);
  screen.addEventListener("pointerleave", onPointerLeave);

  function tick(now: number) {
    rafId = 0;
    if (disposed || document.hidden || !active) return;

    const dt = Math.min(0.07, Math.max(0.001, (now - prev) / 1000));
    prev = now;

    if (run) {
      const f = clamp((now - run) / 26500);
      window.scrollTo({ top: distance * f, behavior: "instant" });
      if (f === 1) stop();
    }

    const target = clamp(travel() / Math.max(distance, 1));
    const settling = Math.abs(target - pos) > 0.0008;
    const easingBack = !hover && leaveTicks > 0;
    if (easingBack) leaveTicks -= 1;
    pos = settling ? mix(pos, target, 1 - Math.exp(-dt * 7.8)) : target;

    const label = run
      ? "Pause　Ⅱ"
      : pos > 0.975
        ? "Replay　↻"
        : pos > 0.02
          ? "Continue　▷"
          : "Play the journey　▷";
    if (watch!.textContent !== label) watch!.textContent = label;

    const idleDesktop = !run && !settling && !hover && !easingBack && !small && pos < 0.25;
    if (!idleDesktop || now - lastDraw >= 40) {
      time += dt;
      draw(time, pos, dt);
      lastDraw = now;
    }

    if (run || settling || hover || easingBack) {
      schedule();
    }
  }

  let ioActive: IntersectionObserver | null = null;
  const onScroll = () => schedule();
  const onVisibility = () => {
    if (!document.hidden) schedule();
  };
  if (paused) {
    filmEl.classList.add("still");
    (end as any).inert = false;
  } else {
    layout();
    document.fonts?.ready.then(() => {
      if (disposed) return;
      layout();
      draw(time, pos, 0.016);
    });
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    ioActive = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      if (active) schedule();
    });
    ioActive.observe(filmEl);
    pos = clamp(travel() / Math.max(distance, 1));
    draw(0, pos, 1);
    if (filmEl.dataset.autoplay === "1") {
      delete filmEl.dataset.autoplay;
      run = performance.now() - pos * 26500;
      schedule();
    }
  }

  const ioInFilm = new IntersectionObserver(([e]) => {
    document.body.classList.toggle("in-film", e.isIntersecting);
  });
  ioInFilm.observe(filmEl);

  return () => {
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    ioActive?.disconnect();
    ioInFilm.disconnect();
    document.body.classList.remove("in-film");
    stopEvents.forEach((name) => window.removeEventListener(name, stop));
    window.removeEventListener("resize", layout);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", onVisibility);
    screen.removeEventListener("pointermove", onPointerMove);
    screen.removeEventListener("pointerleave", onPointerLeave);
    buttons.forEach((b) => (b.onclick = null));
    watch.onclick = null;
    try {
      renderer.dispose();
    } catch {
      // ignore disposal errors
    }
    host.replaceChildren();
  };
}
