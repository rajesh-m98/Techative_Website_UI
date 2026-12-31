"use client";

export function mountSubpageDepthScene(
  page: string,
  heroEl: HTMLElement,
  THREE: any,
): () => void {
  if (!heroEl || !THREE) return () => {};
  const T = THREE;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const brief = !!document.querySelector("main[data-brief]");

  let renderer: any;
  try {
    renderer = new T.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return () => {};
  }

  let disposed = false;
  let frame = 0;
  let visible = true;
  let paused = reduce;
  let clock = 0;
  let last = performance.now();
  let px = 0;
  let py = 0;
  let rx = 0;
  let ry = 0;
  let drift = 0;

  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-5, 5, 3.4, -3.4, 0.01, 90);
  camera.position.z = 22;
  const root = new T.Group();
  scene.add(root);

  const PI = Math.PI;
  const TAU = 2 * PI;
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  const ease = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));
  const loops: ((t: number, k: number) => void)[] = [];

  let tilt = 0.24;
  let yaw = -0.36;
  let zoom = 1;
  let phase = 0;
  let stage = 0;

  function add(g: any, parent: any, x = 0, y = 0, z = 0) {
    parent.add(g);
    g.position.set(x, y, z);
    return g;
  }
  const group = (p: any = root, x = 0, y = 0, z = 0) =>
    add(new T.Group(), p, x, y, z);
  const material = (c: number, m = 0.36, r = 0.28) =>
    new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });

  const ink = material(0x122744);
  const steel = material(0x49749f, 0.68);
  const white = material(0xd4e9ff);
  const azure = material(0x1976dd);
  const orange = material(0xff7121, 0.14);
  const aqua = material(0x4ed4ff, 0.17);
  const dark = material(0x071528);
  const ice = new T.MeshBasicMaterial({ color: 0x9beaff });
  const hot = new T.MeshBasicMaterial({ color: 0xffae5b });
  const mint = new T.MeshBasicMaterial({ color: 0x58f5c6 });
  const paper = material(0xe3ecff, 0.14, 0.54);
  const mesh = (p: any, geo: any, m: any, x = 0, y = 0, z = 0) =>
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
    return mesh(p, geos.get(key), m, x, y, z);
  }

  function tube(p: any, points: [number, number, number][], m: any, r = 0.025) {
    const curve = new T.CatmullRomCurve3(
      points.map((a) => new T.Vector3(...a)),
      false,
      "catmullrom",
      0.08,
    );
    return mesh(
      p,
      new T.TubeGeometry(curve, Math.max(points.length * 4, 20), r, 8, false),
      m,
    );
  }

  const rod = (p: any, x: number, y: number, z: number, r: number, h: number, m: any) =>
    mesh(p, new T.CylinderGeometry(r, r, h, 36), m, x, y, z);
  const dot = (p: any, x: number, y: number, z: number, r: number, m: any) =>
    mesh(p, new T.SphereGeometry(r, 20, 14), m, x, y, z);
  const ring = (p: any, x: number, y: number, z: number, r: number, m: any, w = 0.035) =>
    mesh(p, new T.TorusGeometry(r, w, 10, 64), m, x, y, z);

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
    const width = Math.max(ctx.measureText(str).width, 100);
    ctx.fillText(str, 384, 66, 746);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    const ratio = Math.min(width, 746) / 768;
    return mesh(
      p,
      new T.PlaneGeometry(w / ratio, w / (ratio * 6)),
      new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }),
      x,
      y,
      z,
    );
  }

  function light(c: number, p: number, x: number, y: number, z: number) {
    add(new T.DirectionalLight(c, p), scene, x, y, z);
  }
  light(0xffffff, 2.6, -5, 7, 6);
  light(0x67baff, 2.9, 5, 4, -4);
  light(0xffbf94, 1.1, 4, -2, 3);
  scene.add(new T.HemisphereLight(0xdceeff, 0x6d92d4, 1.05));
  const luminous = add(new T.PointLight(0x83cdff, 9, 9), scene, 2, 1, 4);

  function ground(w = 6.5, d = 3.2) {
    slab(root, 0, -1.69, 0, w, 0.38, d, ink, 0.15);
    slab(root, 0, -1.5, 0, w - 0.13, 0.038, d - 0.13, steel);
    slab(root, 0, -1.64, d / 2, w * 0.74, 0.024, 0.018, ice);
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

  function scan(p: any, x: number, y: number, z: number, w: number, range: number) {
    const g = slab(p, x, y, z, w, 0.035, 0.03, hot);
    loops.push((t) => (g.position.y = y + range * Math.sin(1.8 * t)));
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

  function coins(p: any, x: number, y: number, z: number) {
    const g = group(p, x, y, z);
    for (let i = 0; i < 6; i++) {
      const c = rod(g, 0, i * 0.144, 0, 0.66, 0.13, orange);
      loops.push((t) => {
        if (i === 5) c.position.y = 0.72 + 0.32 * (1 + Math.sin(t * 1.55));
      });
    }
    const coin = group(g, 0, 1.89, 0);
    rod(coin, 0, 0, 0, 0.64, 0.16, orange).rotation.x = PI / 2;
    ring(coin, 0, 0, 0.084, 0.55, hot, 0.023);
    print(coin, "₹", 0, 0, 0.11, 0.46);
    loops.push((t) => (coin.rotation.y = 0.52 * Math.sin(t * 0.98)));
  }

  function device(p: any, x: number, y: number, z: number, phone = false) {
    const g = group(p, x, y, z);
    const w = phone ? 2.42 : 5;
    const h = phone ? 4.6 : 3.2;
    slab(g, 0, 0, 0, w, h, 0.29, steel, 0.14);
    slab(g, 0, 0, 0.15, w - 0.15, h - 0.15, 0.055, dark);
    if (phone) {
      slab(g, 0, h * 0.44, 0.19, 0.64, 0.12, 0.04, steel);
      slab(g, 0, -2, 0.19, 0.66, 0.045, 0.02, ice);
    } else {
      slab(g, 0, -1.93, 0, 0.65, 1, 0.24, steel);
      slab(g, 0, -2.35, 0, 2.4, 0.16, 1.3, steel);
    }
    return g;
  }

  function shop(p: any, x: number, y: number, z: number, s = 1) {
    const g = group(p, x, y, z);
    g.scale.setScalar(s);
    slab(g, 0, 0.85, 0, 2.2, 1.8, 1.36, white);
    slab(g, 0, 0.66, 0.7, 1.93, 1.28, 0.07, ink);
    for (let i = 0; i < 3; i++) slab(g, -0.62 + i * 0.62, 0.66, 0.76, 0.55, 1.15, 0.04, azure);
    for (let i = 0; i < 7; i++) {
      const awning = slab(g, -1.02 + i * 0.34, 1.58, 0.88, 0.34, 0.52, 0.65, i % 2 ? white : orange);
      awning.rotation.x = 0.37;
    }
    slab(g, 0, 1.98, 0, 2.34, 0.16, 1.54, steel);
    return g;
  }

  function checkout(mode: string) {
    ground();
    const terminal = till(root, -1.2, -1.46, -0.32, mode === "offer" ? "OFFER" : mode === "busy" ? "BILLED" : "₹ 1,200");
    const roll = group(root, 1.37, -0.6, 0.24);
    slab(roll, 0, -0.41, 0, 1.95, 0.88, 1.55, ink, 0.12);
    slab(roll, 0, 0.05, 0, 1.86, 0.09, 0.26, dark);
    const ticket = slip(roll, 0, 1.1, 0, mode === "offer" ? "DISCOUNT" : "RECEIPT");
    if (["sale", "retail"].includes(mode)) {
      const panel = group(terminal, 0, 1.72, 0.39);
      slab(panel, 0, 0, 0, 2.28, 0.72, 0.05, dark);
      const prices = ["1 × SHIRT", "OFFER", "PAID", mode === "sale" ? "SYNCED" : "REORDER"].map((v) =>
        print(panel, v, 0, 0, 0.04, 1.72),
      );
      loops.push((_, k) => {
        prices.forEach((v, i) => (v.visible = i === k));
        panel.rotation.x = -0.14;
      });
    }
    const item = parcel(root, -0.64, -1, 1, 0.88);
    const ok = check(terminal, 1.18, 2.44, 0.32);
    loops.push((t, k) => {
      const f = brief ? 0.045 + 0.21 * ease(phase - 1) : (t * 0.19) % 1;
      ticket.scale.y = 0.03 + 0.97 * (ease(f * 3) - ease((f - 0.87) * 8));
      ticket.position.y = ticket.scale.y * 1.25;
      item.position.x = brief ? -1.8 + 1.54 * ease(phase) : -1.38 + 0.7 * Math.sin(t * 1.2);
      ok.scale.setScalar(0.02 + 0.98 * (k === 2 ? 1 : ease(3 * f)));
    });
    if (mode === "busy" || mode === "festive") {
      for (let n = 0; n < 3; n++) {
        const bag = parcel(root, -2.55 + n * 0.55, -1.18, 1, 0.53, n === 1 ? azure : white);
        loops.push((t) => (bag.position.y = -1.18 + 0.08 * Math.sin(t * 2 + n)));
      }
    }
    if (mode === "offer" || mode === "festive") {
      const tag = group(root, -2.44, 0.96, 0.68);
      slab(tag, 0, 0, 0, 1.05, 1.18, 0.12, orange);
      print(tag, "%", 0, 0, 0.08, 0.52);
      loops.push((t) => {
        tag.rotation.z = 0.24 + 0.13 * Math.sin(t);
        tag.scale.setScalar(0.4 + 0.8 * ease(phase) - 0.52 * ease(phase - 1));
      });
    }
    if (mode === "retail") scan(root, -1.42, -0.98, 1.5, 1.99, 0.28);
  }

  function rack(mode: string) {
    tilt = 0.34;
    ground(6.8, 3.7);
    const bin = group(root, 0, 0, -0.7);
    for (let j = 0; j < 4; j++) slab(bin, j * 2 - 3, 0.14, 0, 0.105, 3.3, 0.92, ink);
    for (let j = 0; j < 4; j++) slab(bin, 0, -1.4 + j * 1.06, 0, 6.15, 0.09, 1.15, steel);
    for (let j = 0; j < 9; j++) {
      if ([0, 4, 8].includes(j)) continue;
      parcel(bin, (j % 3) * 2 - 2, -0.9 + Math.floor(j / 3) * 1.06, 0, 0.93, j % 2 ? white : azure);
    }
    const carton = parcel(bin, 0, 0.13, 0, 0.95);
    const lift = slab(root, 0, -0.38, 1.13, 1.6, 0.14, 1.23, orange);
    const post = slab(root, 0.79, 0, 1.13, 0.09, 3.2, 0.13, steel);
    if (mode === "scan") scan(root, 0, 0, 1.77, 1.4, 0.46);
    if (mode === "reorder" || mode === "purchase") {
      const label = slip(root, 2, 0.6, 1.05, mode === "purchase" ? "PO 104" : "REORDER");
      loops.push(() => label.scale.setScalar(0.001 + 0.85 * ease(phase - 1)));
    }
    loops.push((t) => {
      const q = brief ? phase / 2 : (1 - Math.cos(t * 1.04)) * 0.5;
      carton.position.z = 1.82 * ease(2 * q);
      carton.position.y = 0.13 - 1.02 * ease(2 * q - 1);
      lift.position.y = carton.position.y - 0.495;
      if (mode === "wms") {
        carton.rotation.y = phase * 0.15;
        carton.position.x = ease(phase - 2) * 1.72;
        lift.position.x = carton.position.x;
        post.position.x = carton.position.x + 0.79;
      }
    });
  }

  function belt(mode: string) {
    tilt = 0.31;
    ground(7, 3.5);
    slab(root, 0, -0.83, 0, 6.6, 0.53, 1.62, ink);
    for (let i = 0; i < 16; i++) rod(root, i * 0.4 - 3, -0.54, 0, 0.175, 1.6, steel).rotation.x = PI / 2;
    slab(root, 0, 0.27, -1.03, 0.64, 3.52, 0.41, azure);
    slab(root, 0, -1.22, 0, 6.38, 0.5, 1.4, steel);
    slab(root, 0, 2.04, 0, 0.77, 0.5, 2.56, ink);
    const press = group(root, 0, 1.2, 0);
    rod(press, 0, 0.37, 0, 0.19, 1.16, steel);
    slab(press, 0, -0.15, 0, 1.32, 0.29, 1.46, orange);
    if (mode === "parts") {
      const inspector = check(root, 2.4, 0.89, 0.45);
      loops.push(() => inspector.scale.setScalar(0.001 + 1.48 * ease(phase - 2)));
    }
    for (let j = 0; j < 3; j++) {
      const g = group(root);
      if (mode === "sink") {
        slab(g, 0, -0.27, 0, 1.59, 0.15, 1.19, steel);
        for (const m of [-1, 1]) {
          slab(g, 0.74 * m, -0.07, 0, 0.11, 0.45, 1.18, white);
          slab(g, 0, -0.07, m * 0.54, 1.4, 0.45, 0.11, white);
        }
        rod(g, 0, -0.18, 0, 0.11, 0.03, dark);
      } else {
        rod(g, 0, -0.12, 0, 0.57, 0.45, steel);
        rod(g, 0, 0.18, 0, 0.34, 0.24, white);
        rod(g, 0, 0.31, 0, 0.16, 0.02, ink);
      }
      loops.push((t) => {
        if (brief) {
          g.position.x = (phase - 1) * 2.35;
          g.visible = j === 0;
          g.scale.y = 0.25 + 0.75 * ease(phase);
          return;
        }
        const q = (t * 0.5) % 1;
        g.position.x = (((j + Math.floor(t * 0.5) + ease(q * 1.9) + 1) % 3) - 1) * 2.35;
        g.scale.setScalar(clamp((3.5 - Math.abs(g.position.x)) * 1.15));
      });
    }
    loops.push((t) => {
      press.position.y = brief ? 1.23 - 0.69 * Math.sin((PI * phase) / 2) : 1.23 - 0.64 * Math.sin(PI * clamp(((t * 0.5) % 1 - 0.53) * 2.12));
    });
  }

  function garment(mode: string) {
    const g = group(root);
    const shape = new T.Shape();
    shape.moveTo(-0.57, 1.86);
    shape.bezierCurveTo(-0.5, 1.18, 0.5, 1.18, 0.57, 1.86);
    for (const [x, y] of [
      [1.37, 1.61], [2.31, 0.38], [1.45, -0.17], [1.18, 0.24], [1.28, -1.84],
      [-1.28, -1.84], [-1.18, 0.24], [-1.45, -0.17], [-2.31, 0.38], [-1.37, 1.61],
    ]) {
      shape.lineTo(x, y);
    }
    shape.closePath();
    const cloth = mesh(g, new T.ExtrudeGeometry(shape, { depth: 0.18, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 6 }), azure);
    const geo = cloth.geometry;
    const attr = geo.attributes.position;
    for (let j = 0; j < attr.count; j++) attr.setZ(j, attr.getZ(j) + 0.11 * Math.sin(attr.getX(j) * 6 + attr.getY(j) * 0.35));
    geo.computeVertexNormals();
    tube(g, [[-0.67, 1.85, 0.34], [-0.46, 1.43, 0.34], [0, 1.3, 0.34], [0.46, 1.43, 0.34], [0.67, 1.85, 0.34]], ice, 0.045);
    slab(g, 0.65, 0.37, 0.37, 0.66, 0.67, 0.055, steel);
    for (let i = 0; i < 15; i++) slab(g, i * 0.16 - 1.1, -1.68, 0.37, 0.09, 0.022, 0.02, ice);
    const thread = group(root, -2.38, -0.96, 0.4);
    for (const i of [-0.68, 0.68]) rod(thread, 0, i, 0, 0.5, 0.09, white);
    for (let i = 0; i < 22; i++) rod(thread, 0, -0.61 + i * 0.058, 0, 0.41, 0.058, orange);
    tube(root, [[-2.04, -1.42, 0.59], [-1.93, -1.93, 0.84], [-1.46, -2, 0.82], [-1.04, -1.68, 0.43]], hot, 0.023);
    const tag = group(g, 1.34, 0.26, 0.69);
    slab(tag, 0, 0, 0, 0.75, 1, 0.08, orange);
    print(tag, mode === "line" ? "QC" : "M", 0, 0, 0.06, 0.37);
    const needle = rod(g, 0, -1.2, 0.46, 0.026, 0.96, white);
    const carton = parcel(root, 1.3, -0.83, 0.94, 1.6);
    loops.push((t, k) => {
      tag.rotation.z = 0.29 + 0.13 * Math.sin(1.6 * t);
      needle.position.x = 0.92 * Math.sin(0.96 * t);
      needle.position.y = -1.21 + 0.13 * Math.sin(t * 11);
      needle.visible = brief ? k === 1 : k === 2;
      if (brief) tag.scale.setScalar(0.001 + ease(phase - 1));
      carton.scale.setScalar(0.001 + 1.48 * ease((phase - 2.1) / 0.9));
      g.position.y = 0.13 * Math.sin(t) + 0.88 * ease(phase - 2.1);
      g.scale.setScalar(0.97 - 0.48 * ease(phase - 2.1));
    });
  }

  function conversation(mode: string) {
    yaw = -0.26;
    tilt = 0.1;
    const phone = mode !== "ai";
    const g = device(root, 0, 0, 0, phone);
    if (!phone) g.position.y = 0.31;
    if (mode === "mobile") {
      for (let j = 0; j < 29; j++) slab(g, -0.83 + 0.058 * j, 0.5, 0.21, 0.015 + 0.012 * (j % 3), 0.91, 0.03, white);
      scan(g, 0, 0.5, 0.27, 2, 0.52);
      const labels = ["SCAN ITEM", "PRICE", "SIZE", "STOCK"].map((a) => print(g, a, 0, 1.49, 0.2, 1.48));
      loops.push((_, k) => labels.forEach((el, i) => (el.visible = k === i)));
      const item = parcel(root, 1.45, -0.98, 1, 1.8);
      const ok = check(root, 2.07, -0.32, 1.95);
      loops.push((t) => {
        item.rotation.y = 0.44 + 0.18 * Math.sin(t);
        ok.scale.setScalar(0.88 + 0.18 * Math.sin(t * 2));
      });
      return;
    }
    const texts = mode === "support" ? ["New ticket", "Assigned", "Resolved"] : mode === "bot" ? ["Order 104", "In transit", "Track order"] : ["Stock check", "Chennai", "24 available"];
    for (let i = 0; i < 3; i++) {
      const row = group(g, i === 1 ? 0.88 : -0.68, 0.98 - i * 0.94, 0.49 + i * 0.11);
      slab(row, 0, 0, 0, 3.28, 0.79, 0.23, i === 0 ? azure : ink, 0.1);
      dot(row, -1.32, 0, 0.13, 0.085, i === 2 ? hot : ice);
      print(row, texts[i], 0.05, 0, 0.13, Math.min(2.28, texts[i].length * 0.19));
      loops.push((t, k) => {
        const f = ease(((t % 8) - i * 1.1) * 1.3);
        row.visible = mode === "support" || i <= k;
        row.position.x = (i === 1 ? 0.88 : -0.68) * (1 + 0.6 * (1 - f));
        row.scale.setScalar(0.66 + 0.34 * f);
        row.position.z = 0.41 + 0.22 * Math.cos(t * 0.93 - i) + 0.25 * (k === i ? 1 : 0);
      });
    }
    const verified = check(g, 1, -1.54, 0.82);
    loops.push((_, k) => (verified.visible = mode === "support" || k === 3));
  }

  function chart(mode: string) {
    const scr = device(root, -0.2, 0.34, -0.34);
    print(scr, mode === "bi" ? "NEXATIV BI" : mode === "budget" ? "BUDGET" : mode === "steel" ? "MARGIN" : "SALES", -1.44, 1.12, 0.2, 1.16);
    for (let i = 0; i < 4; i++) slab(scr, 0, i * 0.52 - 1.15, 0.19, 4.27, 0.014, 0.01, steel);
    if (mode === "bi") {
      const views: [string, number[]][] = [
        ["SALES", [0.32, 0.47, 0.36, 0.69, 0.52, 0.83, 0.94]],
        ["MARGIN", [0.87, 0.76, 0.86, 0.55, 0.6, 0.41, 0.33]],
        ["STOCK", [0.46, 0.77, 0.51, 0.93, 0.43, 0.64, 0.31]],
        ["CASH", [0.25, 0.33, 0.62, 0.43, 0.78, 0.71, 0.95]],
      ];
      const tabs = views.map(([label]) => print(scr, label, 1.54, 1.12, 0.2, 0.82));
      const marks = views[0][1].map((_, i) => {
        const x = -1.8 + i * 0.6;
        return {
          bar: slab(scr, x, 0, 0.27, 0.37, 1, 0.16, azure),
          point: dot(scr, x, 0, 0.43, 0.067, i === 6 ? orange : aqua),
          line: i ? slab(scr, x, 0, 0.41, 1, 0.045, 0.045, aqua) : null,
        };
      });
      loops.push((time, k) => {
        tabs.forEach((el, i) => (el.visible = i === k));
        const lo = Math.floor(phase);
        const hi = Math.min(3, lo + 1);
        let previous = 0;
        marks.forEach(({ bar, point, line: ln }, i) => {
          const reveal = reduce ? 1 : ease((time - i * 0.102) / 0.8);
          const h = 1.95 * reveal * (views[lo][1][i] + (views[hi][1][i] - views[lo][1][i]) * (phase - lo));
          bar.scale.y = Math.max(0.001, h);
          bar.position.y = -1.15 + h / 2;
          const y = (point.position.y = -1.15 + h);
          point.scale.setScalar(reveal);
          if (ln) {
            ln.position.set(point.position.x - 0.3, (previous + y) / 2, 0.41);
            ln.rotation.z = Math.atan2(y - previous, 0.6);
            ln.scale.x = Math.hypot(0.6, y - previous);
            ln.visible = reveal > 0;
          }
          previous = y;
        });
      });
      return;
    }
    if (mode === "steel") {
      const bands: [number, any, string][] = [[1.08, azure, "COST"], [0.31, orange, "FREIGHT"], [0.53, ice, "MARGIN"]];
      let base = -1.13;
      bands.forEach(([height, matVal, label], i) => {
        const y = base;
        const band = slab(scr, -0.93, y + height / 2, 0.4, 1.67, height, 0.22, matVal);
        const key = print(scr, label, 1.04, y + height / 2, 0.27, 1.3);
        loops.push(() => {
          const amount = i === 0 ? 1 : ease(phase - i + 1);
          band.scale.y = 0.001 + amount;
          band.position.y = y + (amount * height) / 2;
          key.visible = amount > 0.55;
        });
        base += height + 0.036;
      });
    } else {
      for (let j = 0; j < 7; j++) {
        const bar = slab(scr, -1.78 + j * 0.575, 0, 0.44, 0.37, 1, 0.48, j === 6 ? orange : azure);
        loops.push((t) => {
          const h = brief ? 0.08 + (0.34 + 0.21 * j) * ease(3 + phase * 2 - j * 0.88) : 0.42 + 0.21 * j + 0.35 * Math.sin(t * 1.2 + j * 1.45 + phase);
          bar.scale.y = h;
          bar.position.y = -1.16 + h / 2;
        });
      }
    }
    if (mode === "budget") slab(scr, 0, 0.19, 0.77, 4.32, 0.038, 0.045, hot);
    if (mode === "steel") {
      for (let n = 0; n < 3; n++) {
        const bar = group(root, 1.68, -1.72 + n * 0.34, 1.08);
        bar.rotation.y = 0.48;
        slab(bar, 0, 0, 0, 2.52, 0.24, 0.1, steel);
        for (const y of [-0.14, 0.14]) slab(bar, 0, y, 0, 2.52, 0.075, 0.45, white);
      }
    }
    if (mode === "incentive" || mode === "budget") coins(root, 2, -1.83, 1.1);
  }

  function documents(mode: string) {
    const flags: Record<string, string[]> = {
      rebate: ["SCHEME", "PURCHASE", "REBATE"],
      supplier: ["REQUEST", "QUOTE", "APPROVED"],
      cases: ["RETAIL", "FACTORY", "TRADE"],
      careers: ["SKILLS", "PROJECTS", "PROFILE"],
    };
    const items = flags[mode];
    items.forEach((name, i) => {
      const g = slip(root, (i - 1) * 1.73, 0, i === 1 ? 0.52 : 0, name);
      g.rotation.z = (1 - i) * 0.14;
      loops.push((t) => {
        const focus = 1 - ease(Math.abs(phase - i));
        g.position.y = brief ? -0.28 + 0.62 * focus : 0.26 * Math.cos(t * 1.2 - i * 1.3);
        if (brief) {
          g.scale.setScalar(0.8 + 0.36 * focus);
          g.position.z = 0.72 * focus;
        }
        g.rotation.y = 0.14 * Math.sin(t + i);
      });
    });
    if (mode === "rebate") coins(root, 1.6, -1.85, 1.23);
    else {
      const ok = check(root, 1.99, -0.89, 1.22, 1.45);
      loops.push((t) => ok.scale.setScalar((brief ? ease(phase - 1) : 1) * (1.42 + 0.17 * Math.sin(t * 2))));
    }
  }

  function clientSites() {
    tilt = 0.27;
    yaw = -0.19;
    ground(7.1, 3.4);
    const sites = [shop(root, -2.31, -1.42, 0, 0.84), group(root, 0, -1.42, 0), group(root, 2.31, -1.42, 0)];
    const atelierNode = sites[1];
    const factoryNode = sites[2];
    for (const side of [-1, 1]) rod(atelierNode, side * 0.95, 1.2, 0, 0.052, 2.4, steel);
    slab(atelierNode, 0, 2.43, 0, 2.05, 0.11, 0.13, ice);
    for (let i = 0; i < 3; i++) {
      const tee = group(atelierNode, (i - 1) * 0.36, 0, 0.27 - i * 0.27);
      const m = [azure, white, orange][i];
      tube(tee, [[0, 2.42, 0], [0, 2.14, 0], [-0.45, 1.89, 0]], steel, 0.034);
      slab(tee, 0, 1.21, 0, 0.93, 1.41, 0.14, m);
      for (const side of [-1, 1]) slab(tee, side * 0.52, 1.68, 0, 0.39, 0.57, 0.14, m).rotation.z = side * 0.69;
    }
    slab(factoryNode, 0, 0.78, 0, 1.98, 1.56, 1.42, steel);
    for (let i = 0; i < 3; i++) {
      slab(factoryNode, i * 0.62 - 0.62, 1.65, 0, 0.69, 0.32, 1.44, white).rotation.z = 0.33;
      slab(factoryNode, i * 0.62 - 0.62, 0.84, 0.73, 0.42, 0.86, 0.04, azure);
    }
    for (const x of [-0.54, 0.07]) {
      rod(factoryNode, x, 2, -0.42, 0.18, 1.16, steel);
      rod(factoryNode, x, 2.53, -0.42, 0.19, 0.13, orange);
    }
    sites.forEach((site, i) => {
      const led = slab(root, (i - 1) * 2.31, -1.37, 1.28, 1.78, 0.06, 0.13, azure);
      loops.push(() => {
        const focus = 1 - ease(Math.abs(phase - i));
        site.scale.setScalar((i === 0 ? 0.9 : 1) * (0.75 + 0.25 * focus));
        site.position.z = focus * 0.62;
        led.material = focus > 0.5 ? hot : steel;
      });
    });
  }

  function network(mode: string) {
    tilt = 0.38;
    yaw = -0.21;
    ground(7, 4);
    const base = group(root, 0, -1.43, -0.83);
    if (mode === "clients") shop(base, 0, 0, 0, 1.26);
    else {
      for (let i = 0; i < 3; i++) {
        rod(base, 0, 0.36 + i * 0.65, 0, 1.13, 0.6, azure);
        rod(base, 0, 0.69 + i * 0.65, 0, 1.12, 0.034, ice);
        dot(base, 0.14, 0.34 + i * 0.65, 1.13, 0.072, hot);
      }
      print(base, "SAP", 0, 2.38, 0.05, 1.29);
    }
    for (const i of [-1, 1]) {
      if (i < 0) shop(root, -2.27, -1.46, 0.74, 0.75);
      else if (mode === "products") device(root, 2.3, -0.26, 0.8, true).scale.setScalar(0.55);
      else parcel(root, 2.21, -0.8, 0.76, 1.46, white);
      const pathPts: [number, number, number][] = [[i * 2.15, 0.26, 0.7], [i * 2.12, 1.9, 0.63], [i * 0.52, 1.9, -0.6], [i * 0.52, 1.31, -0.6]];
      const curve = tube(root, pathPts, steel, 0.036).geometry.parameters.path;
      const pulse = dot(root, 0, 0, 0, 0.118, hot);
      loops.push((t) => pulse.position.copy(curve.getPointAt((t * 0.24 + (i > 0 ? 0.5 : 0)) % 1)));
    }
    if (mode === "products") {
      till(root, 0.13, -1.45, 1.18, "POS").scale.setScalar(0.58);
      print(root, "24", 2.3, -0.26, 0.92, 0.49);
    }
    if (mode === "sap") {
      const labels = ["ORDER", "STOCK", "DELIVERY", "INVOICE"].map((a) => print(base, a, 1.34, 2.56, 1.25, 1.21));
      loops.push((_, k) => labels.forEach((el, i) => (el.visible = k === i)));
    }
  }

  function locationScene(mode: string) {
    if (mode === "contact") {
      const g = group(root);
      slab(g, 0, -0.38, 0, 4.45, 2.5, 0.42, azure, 0.17);
      tube(g, [[-2.13, 0.76, 0.23], [0, -0.63, 0.28], [2.13, 0.76, 0.23]], ice, 0.047);
      const mail = slip(root, 0, 0.7, -0.32, "DEMO");
      mail.scale.setScalar(1.4);
      const sent = check(g, 1.88, -1.26, 0.37, 1.36);
      loops.push((t) => {
        mail.position.y = 0.83 - 1.12 * ease(phase);
        g.rotation.z = -0.12 * ease(phase - 1);
        sent.scale.setScalar(1.36 * ease(phase - 1));
        sent.position.y = -1.22 + 0.09 * Math.sin(t);
      });
    } else {
      ground(6.6, 3.4);
      for (let j = 0; j < 6; j++) {
        const x = -2.65 + j * 1.06;
        const h = [1.4, 2.3, 1.06, 1.68, 2.12, 1.23][j];
        const tower = group(root, x, -1.42, -0.41);
        slab(tower, 0, h / 2, 0, 0.92, h, 1.16, steel);
        loops.push(() => (tower.scale.y = 0.48 + 0.52 * ease(0.8 + phase - j * 0.22)));
        for (let i = 0; i < h - 0.38; i += 0.43) slab(tower, 0, i + 0.25, 0.595, 0.56, 0.105, 0.04, ice);
      }
      const pin = group(root, 0, 1.24, 0.83);
      ring(pin, 0, 0, 0, 0.61, orange, 0.21);
      mesh(pin, new T.ConeGeometry(0.44, 1, 32), orange, 0, -0.88, 0).rotation.x = PI;
      loops.push((t) => {
        pin.position.x = (phase - 1) * 2.12;
        pin.position.y = 1.28 + 0.34 * Math.sin(phase * PI) + 0.09 * Math.sin(1.4 * t);
      });
      for (let i = 0; i < 3; i++) {
        const desk = slab(root, (i - 1) * 2.12, -1.37, 1.14, 1.86, 0.09, 0.55, azure);
        loops.push(() => (desk.material = Math.abs(i - phase) < 0.5 ? orange : azure));
      }
    }
  }

  const stepFn = (n: number) => ease(phase - n + 1);
  const line = (x: number, y: number, z: number, w: number, m = ice) => slab(root, x, y, z, w, 0.025, 0.025, m);
  function monitor(x: number, y: number, z: number, w: number, lines: string[]) {
    const g = group(root, x, y, z);
    slab(g, 0, 0, 0, w, 0.66, 0.12, ink, 0.08);
    const labels = lines.map((s, j) =>
      print(g, s, 0, 0, 0.076, Math.min(w - 0.32, s.length * 0.172), j === 3 ? "#7cffe1" : "#e2f6ff"),
    );
    loops.push((_, k) => labels.forEach((l, i) => (l.visible = i === k)));
    return g;
  }
  const stripe = (g: any, x: number, y: number, z: number, count = 23) => {
    for (let i = 0; i < count; i++)
      slab(g, x + (i - count / 2) * 0.052, y, z, i % 3 ? 0.023 : 0.046, 0.42, 0.014, dark);
  };
  const wheel = (g: any, x: number, y: number, z: number, r = 0.3) => {
    rod(g, x, y, z, r, 0.19, dark).rotation.x = PI / 2;
    rod(g, x, y, z + 0.1, r * 0.56, 0.04, steel).rotation.x = PI / 2;
  };
  const alloyMetal = () => material(0xa1b9d4, 0.54, 0.25);

  function machine() {
    tilt = 0.3;
    yaw = -0.32;
    ground(5.8, 4.15);
    const base = group(root, 0, -1.32, 0);
    slab(base, 0, 0, 0, 3.4, 0.26, 2.56, steel);
    for (const x of [-1.34, 1.34]) {
      for (const z of [-0.91, 0.91]) {
        rod(base, x, 0.16, z, 0.135, 0.11, dark);
        rod(base, x, 0.22, z, 0.075, 0.12, white);
      }
    }
    const spindle = group(root);
    rod(spindle, 0, 0, 0, 0.31, 1.98, alloyMetal());
    rod(spindle, 0, -0.81, 0, 0.98, 0.32, ink);
    const gear = group(root);
    rod(gear, 0, 0, 0, 1.02, 0.4, orange);
    for (let i = 0; i < 16; i++) {
      const a = (i * PI) / 8;
      slab(gear, 1.066 * Math.sin(a), 0, 1.066 * Math.cos(a), 0.22, 0.38, 0.28, orange, 0.03).rotation.y = a;
      if (i % 2 === 0) rod(gear, 0.7 * Math.sin(a), 0.2, 0.7 * Math.cos(a), 0.121, 0.025, ink);
    }
    rod(gear, 0, 0.24, 0, 0.44, 0.105, steel);
    const cover = group(root);
    rod(cover, 0, 0, 0, 1.2, 0.24, azure);
    rod(cover, 0, 0.18, 0, 0.74, 0.18, steel);
    rod(cover, 0, 0.29, 0, 0.49, 0.12, dark);
    const bolts: any[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3;
      const b = group(cover, Math.sin(a) * 0.96, 0.15, Math.cos(a) * 0.96);
      rod(b, 0, -0.13, 0, 0.052, 0.25, steel);
      mesh(b, new T.CylinderGeometry(0.11, 0.11, 0.11, 6), paper);
      bolts.push(b);
    }
    for (const x of [-2.35, 2.35]) {
      slab(root, x, -0.24, -0.52, 0.16, 2.5, 0.22, steel);
      slab(root, x, 1.05, -0.52, 0.42, 0.55, 0.46, ink);
      slab(root, x, 1.05, -0.28, 0.28, 0.25, 0.025, ice);
    }
    const laser = slab(root, 0, 0.3, 0, 4.7, 0.026, 2.6, new T.MeshBasicMaterial({ color: 0x69ffff, transparent: true, opacity: 0.22, depthWrite: false }));
    const pass = check(root, 1.52, 1.28, 0.61, 1.2);
    loops.push((t) => {
      spindle.position.y = 0.41 - 0.51 * stepFn(1);
      gear.position.y = 1.14 - 1.37 * stepFn(2);
      gear.rotation.y = t * 0.74;
      cover.position.y = 1.96 - 1.72 * stepFn(2);
      bolts.forEach((b, i) => {
        b.position.y = 0.17 + (0.39 + 0.11 * Math.cos(t + i)) * (1 - stepFn(2));
        b.rotation.y = t * 2;
      });
      laser.visible = phase > 2.28;
      laser.position.y = 0.1 + 0.72 * Math.sin(t * 3);
      pass.scale.setScalar(0.001 + 1.14 * stepFn(3));
    });
  }

  function atelier() {
    tilt = 0.08;
    yaw = -0.14;
    const roll = group(root, -2.39, -0.36, -0.46);
    rod(roll, 0, 0, 0, 0.54, 3.56, azure);
    for (const side of [-1, 1]) rod(roll, 0, side * 1.8, 0, 0.21, 0.17, paper);
    for (let j = 0; j < 6; j++) ring(roll, 0, 1.8, 0, 0.2 + j * 0.06, steel, 0.012).rotation.x = PI / 2;
    const fabric = group(root, -2.35, -0.35, 0.03);
    slab(fabric, 1.97, 0, 0, 3.94, 3.54, 0.06, azure);
    for (let i = 0; i < 14; i++) slab(fabric, i * 0.28 + 0.14, 0, 0.038, 0.015, 3.52, 0.01, steel);
    const cutter = group(root);
    rod(cutter, 0, 0, 0.26, 0.36, 0.085, white).rotation.x = PI / 2;
    slab(cutter, 0.18, 0.48, 0.34, 0.19, 1.02, 0.16, orange).rotation.z = -0.4;
    const shirt = group(root, 0.06, 0.02, 0.24);
    const pattern = new T.Shape();
    pattern.moveTo(-0.54, 1.61);
    pattern.bezierCurveTo(-0.46, 0.94, 0.46, 0.94, 0.54, 1.61);
    for (const [x, y] of [
      [1.25, 1.32], [2.04, 0.32], [1.38, -0.09], [1.05, 0.3], [1.12, -1.76],
      [-1.12, -1.76], [-1.05, 0.3], [-1.38, -0.09], [-2.04, 0.32], [-1.25, 1.32],
    ]) {
      pattern.lineTo(x, y);
    }
    pattern.closePath();
    const outline = pattern.getSpacedPoints(256).map((v: any) => new T.Vector3(2.16 + 0.79 * v.x, 0.79 * v.y, 0.09));
    const chalk = new T.Line(new T.BufferGeometry().setFromPoints(outline), new T.LineDashedMaterial({ color: 0xf4fdff, dashSize: 0.1, gapSize: 0.046 }));
    chalk.computeLineDistances();
    fabric.add(chalk);
    mesh(shirt, new T.ExtrudeGeometry(pattern, { depth: 0.11, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 4 }), azure);
    tube(shirt, [[-0.57, 1.59, 0.23], [-0.31, 1.14, 0.23], [0, 1.09, 0.23], [0.31, 1.14, 0.23], [0.57, 1.59, 0.23]], white, 0.055);
    slab(shirt, 0.53, 0.3, 0.23, 0.65, 0.67, 0.044, ink);
    const stitches = Array.from({ length: 18 }, (_, j) => slab(shirt, -0.97 + j * 0.113, -1.6, 0.21, 0.074, 0.024, 0.02, white));
    const pin = rod(shirt, 0, -1.18, 0.32, 0.026, 0.89, white);
    const tag = group(shirt, -0.58, 1.4, 0.34);
    tube(tag, [[0, 0, 0], [0, -0.6, 0]], white, 0.018);
    slab(tag, 0, -1.06, 0, 0.77, 1, 0.08, orange);
    print(tag, "M", 0, -1, 0.05, 0.32, "#132546");
    const box = parcel(root, 1.36, -0.88, 0.55);
    monitor(0.08, 2.15, 0, 3.07, ["Style 06 · S M L", "Lot 24 · Cut", "Line 02 · Sew", "Pack · 3 sizes"]);
    loops.push((t) => {
      const sew = stepFn(2);
      const pack = stepFn(3);
      roll.rotation.y = t;
      roll.position.x = -2.39 - 1.4 * sew;
      roll.scale.setScalar(1 - sew);
      fabric.scale.x = 0.001 + 1 - sew;
      cutter.visible = stage === 1;
      const along = (t * 41) % 256;
      const index = Math.floor(along);
      cutter.position.copy(outline[index]).lerp(outline[Math.min(outline.length - 1, index + 1)], along - index);
      cutter.position.x = -2.35 + cutter.position.x * fabric.scale.x;
      cutter.position.y -= 0.35;
      cutter.rotation.z = 0.16 * Math.sin(t * 2);
      shirt.scale.setScalar(0.001 + (0.92 - 0.42 * pack) * sew);
      shirt.position.x = -1.2 * pack;
      pin.visible = stage === 2;
      pin.position.x = 0.97 * Math.sin(t * 1.87);
      pin.position.y = -1.17 + 0.074 * Math.sin(t * 32);
      stitches.forEach((s) => (s.visible = stage === 3 || s.position.x < pin.position.x));
      tag.rotation.z = -0.31 + 0.09 * Math.sin(t * 2);
      box.scale.setScalar(0.001 + 2 * pack);
      box.position.y = -0.36 + 0.11 * Math.sin(t);
    });
  }

  function branches() {
    tilt = 0.26;
    yaw = -0.22;
    ground(6.8, 4.1);
    for (const x of [-1.92, 1.92]) {
      shop(root, x, -1.46, -0.71, 1.12);
      slab(root, x, 0.85, -0.7, 2.54, 0.12, 1.58, steel);
    }
    const stock = monitor(-1.92, 1.43, -0.35, 2.5, ["Stock  6", "10% off", "Stock  5", "Reorder"]);
    monitor(1.92, 1.43, -0.35, 2.5, ["Stock  12", "Stock  12", "Stock  12", "Transfer  3"]);
    for (let j = 0; j < 11; j++) line(j * 0.57 - 2.85, -1.462, 1.18, 0.31, white);
    const van = group(root, 0, -1.18, 1.05);
    slab(van, 0.16, 0.35, 0, 1.32, 0.94, 0.83, paper);
    slab(van, -0.78, 0.21, 0, 0.64, 0.68, 0.79, orange);
    slab(van, -0.78, 0.34, 0.405, 0.45, 0.24, 0.02, ink);
    for (const x of [-0.72, 0.54]) wheel(van, x, -0.05, 0.37, 0.23);
    const alert = ring(root, -1.92, 0.5, -0.72, 1.42, hot, 0.045);
    alert.rotation.x = PI / 2;
    loops.push((t) => {
      stock.position.y = 1.43 + 0.06 * Math.sin(t * 2);
      alert.visible = stage === 2;
      alert.scale.setScalar(0.8 + 0.22 * Math.sin(t * 2));
      van.position.x = 1.74 - 3.42 * stepFn(3);
      van.scale.setScalar(0.66 + 0.3 * stepFn(3));
    });
  }

  function warehouse() {
    tilt = 0.24;
    yaw = -0.29;
    ground(6.83, 4.15);
    const r = group(root, 0, 0, -0.85);
    for (let i = 0; i < 4; i++) {
      slab(r, 0, -1.35 + i * 1.08, 0, 6.31, 0.11, 1.22, steel);
      slab(r, 2.02 * i - 3.03, 0.24, 0, 0.12, 3.43, 1.16, azure);
    }
    for (let i = 0; i < 9; i++) {
      if (i === 5) continue;
      parcel(r, (i % 3) * 2 - 2, -0.88 + Math.floor(i / 3) * 1.08, 0, 0.92, i % 2 ? white : alloyMetal());
    }
    const bin = slab(r, 2, 0.2, -0.56, 1.89, 0.93, 0.055, azure);
    const load = parcel(root, -2, -0.72, 1, 0.96);
    const lift = group(root);
    slab(lift, 0, -0.52, 0, 1.43, 0.16, 1.23, orange);
    for (const x of [-0.62, 0.62]) slab(lift, x, -0.46, 0, 0.1, 0.04, 1.3, white);
    const reader = slab(root, 0, 0, 0, 1.23, 0.044, 0.02, ice);
    monitor(0, 2.34, -0.6, 3.5, ["Receive · 48", "Store · B3", "Pick · 48", "Dispatch · 48"]);
    loops.push((t) => {
      const x = -2 + 4 * stepFn(1) - 2.28 * stepFn(3);
      const y = -0.76 + 0.96 * stepFn(1) - 0.92 * stepFn(3);
      const z = 1.08 - 1.93 * (ease((phase - 0.62) / 0.38) - ease((phase - 1) / 0.38));
      load.position.set(x, y, z);
      lift.position.set(x, y, Math.max(0.45, z));
      reader.position.set(x, y + 0.34 * Math.cos(t * 3), z + 0.5);
      reader.visible = stage === 0 || stage === 2;
      bin.material = stage === 1 ? mint : azure;
    });
  }

  function ledger() {
    yaw = -0.15;
    tilt = 0.13;
    const docs = ["ORDER", "RESERVED", "DELIVERY", "INVOICE"].map((label) => {
      const g = group(root);
      slab(g, 0, 0, 0, 2.19, 2.96, 0.095, white);
      slab(g, 0, 1.09, 0.05, 2.19, 0.56, 0.028, azure);
      print(g, label, 0, 1.09, 0.08, 1.32);
      print(g, "#1048", -0.42, 0.43, 0.07, 0.83, "#173253");
      for (let j = 0; j < 3; j++) slab(g, -0.12, 0.05 - j * 0.24, 0.072, 1.51 - 0.18 * j, 0.062, 0.023, steel);
      stripe(g, -0.15, -0.98, 0.07);
      check(g, 0.79, -0.87, 0.23, 0.81);
      return g;
    });
    monitor(0, 2, 0, 4.64, ["Sales · 12 units", "12 units allocated", "12 units delivered", "Invoice · ₹24,000"]);
    loops.push((t) =>
      docs.forEach((g, i) => {
        const d = i - phase;
        g.position.set(Math.tanh(d) * 2.26, -0.21 + 0.075 * Math.sin(t * 1.5 + i), 0.44 - Math.abs(d) * 0.81);
        g.rotation.set(-0.06, Math.tanh(d) * -0.47, -0.065 * d);
        g.scale.setScalar(0.001 + clamp(1 - Math.abs(d) * 0.32));
      }),
    );
  }

  function billing() {
    yaw = -0.22;
    tilt = 0.23;
    ground();
    const pos = till(root, -1.26, -1.47, -0.53, "");
    const display = group(pos, 0, 1.92, 0);
    const totals = ["₹ 2,000", "− ₹200", "₹ 1,800", "POSTED"].map((s) => print(display, s, 0, 0, 0.218, 1.77));
    const headset = group(root, -1, -0.88, 0.95);
    mesh(headset, new T.TorusGeometry(0.69, 0.083, 10, 48, PI), orange);
    for (const x of [-0.68, 0.68]) {
      slab(headset, x, -0.22, 0, 0.29, 0.74, 0.55, ink);
      slab(headset, x * 1.19, -0.22, 0, 0.12, 0.5, 0.36, orange);
    }
    const laser = slab(root, 0, -0.84, 1.27, 1.87, 0.035, 0.03, ice);
    const printer = group(root, 1.59, -0.99, 0.19);
    slab(printer, 0, 0, 0, 2.03, 0.92, 1.47, ink);
    slab(printer, 0, 0.46, 0, 1.82, 0.07, 0.35, steel);
    const receipt = slip(printer, 0, 1.55, 0, "₹1,800");
    const mark = check(root, 2.47, 1.26, 0.48);
    loops.push((t, k) => {
      totals.forEach((g, i) => (g.visible = i === k));
      headset.position.x = -1.5 + 0.97 * stepFn(1);
      laser.visible = k === 0;
      laser.position.set(headset.position.x, -0.84 + 0.54 * Math.sin(3 * t), 1.28);
      const v = 0.025 + 0.92 * stepFn(2);
      receipt.scale.y = v;
      receipt.position.y = 0.48 + 1.12 * v;
      mark.scale.setScalar(0.01 + stepFn(3));
    });
  }

  function catalogue() {
    tilt = 0.06;
    yaw = -0.19;
    const g = device(root, 0, 0, 0, true);
    const scr = group(g, 0, 0, 0.21);
    const lines = group(scr);
    slab(lines, 0, 0.1, 0.01, 1.92, 0.77, 0.025, paper);
    stripe(lines, 0.03, 0.11, 0.035, 32);
    const beam = slab(lines, 0, 0, 0.07, 1.91, 0.035, 0.02, hot);
    const labels = ["SCAN", "₹ 1,200", "NAVY · M", "9 IN STOCK"].map((s) => print(scr, s, 0, 1.35, 0.06, 1.45));
    const sizes = ["S", "M", "L"].map((s, i) => {
      const b = group(scr, (i - 1) * 0.61, -1.04, 0.05);
      slab(b, 0, 0, 0, 0.49, 0.49, 0.05, i === 1 ? orange : steel);
      print(b, s, 0, 0, 0.045, 0.19);
      return b;
    });
    const sample = group(scr, 0, 0.1, 0.05);
    slab(sample, 0, 0, 0, 0.96, 1.21, 0.09, azure);
    for (const x of [-0.54, 0.54]) slab(sample, x, 0.33, 0, 0.48, 0.55, 0.08, azure).rotation.z = x * 1.03;
    slab(sample, 0.21, 0.16, 0.068, 0.23, 0.24, 0.04, ink);
    const rows = ["Chennai    5", "Coimbatore    4"].map((s, i) => {
      const b = group(root, 1.71, 0.38 - i * 0.92, 0.8);
      slab(b, 0, 0, 0, 2.82, 0.75, 0.16, ink);
      print(b, s, 0, 0, 0.11, 2.17);
      return b;
    });
    loops.push((t, k) => {
      beam.position.y = 0.23 * Math.sin(t * 3);
      labels.forEach((l, i) => (l.visible = i === k));
      lines.visible = k === 0;
      sample.scale.setScalar(0.001 + stepFn(1));
      sizes.forEach((s) => s.scale.setScalar(0.001 + stepFn(2)));
      g.position.x = -1.31 * stepFn(3);
      rows.forEach((r, i) => r.scale.setScalar(0.001 + ease((phase - 2 - i * 0.23) * 1.3)));
    });
  }

  function assistant() {
    yaw = -0.14;
    tilt = 0.08;
    const scr = device(root, 0, 0.32, -0.13);
    const rows = ["Stock in Chennai?", "Access checked", "24 units available", "View branch stock"].map((s, i) => {
      const g = group(scr, i === 0 ? 0.71 : -0.52, 0.99 - 0.65 * i, 0.28);
      slab(g, 0, 0, 0, 3.39, 0.52, 0.1, i === 0 ? azure : ink);
      print(g, s, 0, 0, 0.071, Math.min(2.7, s.length * 0.141), i === 2 ? "#81ffdd" : "#ffffff");
      return g;
    });
    const pulse = Array.from({ length: 15 }, (_, i) => slab(root, 2.1 + i * 0.08 - 1, -1.24, 0.58, 0.039, 1, 0.055, ice));
    loops.push((t) => {
      rows.forEach((r, i) => {
        r.scale.setScalar(i ? 0.001 + stepFn(i) : 1);
        r.position.z = 0.28 + 0.12 * Math.exp(-4 * (phase - i) ** 2);
      });
      pulse.forEach((s, i) => (s.scale.y = 0.13 + 0.31 * (1 + Math.sin(i * 0.62 + t * 4)) * Math.sin((PI * i) / 15)));
    });
  }

  function messages() {
    tilt = 0.12;
    yaw = -0.25;
    const phone = device(root, -1.76, 0, 0, true);
    ["Stock?", "8 units"].forEach((s, i) => {
      const b = group(phone, 0, 0.89 - 1.71 * i, 0.28);
      slab(b, 0, 0, 0, 1.92, 0.73, 0.12, i ? ink : azure);
      print(b, s, 0, 0, 0.09, 1.18);
      if (i) loops.push(() => b.scale.setScalar(0.001 + stepFn(3)));
    });
    for (let i = 0; i < 3; i++) {
      rod(root, 1.88, -0.73 + i * 0.63, -0.3, 1.03, 0.54, azure);
      rod(root, 1.88, -0.44 + i * 0.63, -0.3, 1, 0.048, ice);
    }
    print(root, "SAP", 1.88, 1.28, 0, 1.09);
    const routePts: [number, number, number][] = [[-0.62, 0.88, 0.07], [0.21, 0.88, 0.07], [0.38, 0, 0.07], [0.91, 0, 0.07]];
    tube(root, routePts, steel, 0.046);
    const curve = new T.CatmullRomCurve3(
      routePts.map((a) => new T.Vector3(...a)),
      false,
      "catmullrom",
      0.08,
    );
    const signal = dot(root, 0, 0, 0, 0.126, hot);
    const lock = check(root, 0.09, -0.65, 0.3);
    loops.push((t) => {
      signal.position.copy(curve.getPoint(stage > 1 ? 1 - ((t * 0.65) % 1) : (t * 0.65) % 1));
      lock.scale.setScalar(0.001 + 0.91 * stepFn(1));
    });
  }

  function ticket() {
    yaw = -0.16;
    tilt = 0.14;
    const g = group(root);
    slab(g, 0, 0, 0, 4.24, 3.56, 0.17, paper);
    slab(g, 0, 1.23, 0.12, 4.24, 1.1, 0.08, azure);
    print(g, "Ticket 1048", 0, 1.21, 0.18, 2.81);
    const stages = ["Posting error", "Assigned", "Test passed", "Closed"].map((label, i) => {
      const row = group(g, 0, 0.31 - i * 0.55, 0.16);
      print(row, label, -0.21, 0, 0.01, label.length * 0.17, "#0a2340");
      dot(row, 1.53, 0, 0, 0.117, i === 0 ? orange : azure);
      return row;
    });
    const ok = check(root, 2, -1.27, 0.37);
    loops.push((t) => {
      g.rotation.z = 0.04 * Math.sin(t);
      stages.forEach((s, i) => s.scale.setScalar(i ? 0.001 + stepFn(i) : 1));
      ok.scale.setScalar(0.001 + stepFn(3) * 1.5);
    });
  }

  function shipment() {
    tilt = 0.28;
    yaw = -0.39;
    ground(6.9, 3.6);
    const g = group(root, 0, 0, 0.25);
    slab(g, -0.08, -0.78, 0, 5.88, 0.2, 1.63, steel);
    slab(g, 2.1, 0.08, 0, 1.34, 1.52, 1.45, azure);
    slab(g, 2.12, 0.29, 0, 1.39, 0.64, 1.49, dark);
    slab(g, 2.1, 0.84, 0, 1.43, 0.16, 1.56, paper);
    for (const x of [-2.33, -1.36, 2.14]) wheel(g, x, -1.09, 0.79, 0.38);
    const coilList = [-2.16, -0.82, 0.52].map((x) => {
      const coil = group(g, x, 0, 0);
      rod(coil, 0, 0, 0, 0.62, 1.32, white).rotation.x = PI / 2;
      rod(coil, 0, 0, 0.66, 0.31, 0.03, dark).rotation.x = PI / 2;
      for (let i = 0; i < 6; i++) ring(coil, 0, 0, 0.676, 0.32 + i * 0.055, steel, 0.012);
      for (const z of [-0.49, 0.49]) ring(coil, 0, 0, z, 0.62, azure, 0.043);
      return coil;
    });
    monitor(0, 1.94, -0.54, 4.41, ["3 coils reserved", "Purchase ₹98,000", "Freight ₹4,000", "Margin ₹18,000"]);
    loops.push((t) => {
      g.position.x = 0.62 * stepFn(3);
      coilList.forEach((c, j) => (c.position.y = -0.05 + (0.42 + 0.32 * Math.sin(t * 2 + j)) * (1 - stepFn(1))));
    });
  }

  const workflows: Record<string, () => void> = {
    "manufacturing-erp": machine,
    "apparel-erp": atelier,
    "retail-erp": branches,
    "sap-b1": ledger,
    "nexativ-pos": billing,
    "wms-integration": warehouse,
    "nexativ-ai": assistant,
    "nexativ-app": catalogue,
    "chatbot-development": messages,
    support: ticket,
  };

  const scenes: Record<string, [(mode: string) => void, string, string]> = {
    "trading-erp": [shipment, "trade", "Steel order costs and dispatch"],
    "apparel-erp": [garment, "style", "Style, stitching and dispatch"],
    "retail-erp": [checkout, "retail", "A sale at the counter"],
    "manufacturing-erp": [belt, "parts", "Components on the production line"],
    "sap-b1": [network, "sap", "Store and warehouse records flow into SAP"],
    "power-bi": [chart, "bi", "Illustrative branch comparison"],
    "wms-integration": [rack, "wms", "Bin transfer and stock validation"],
    "chatbot-development": [conversation, "bot", "Example order enquiry"],
    "nexativ-app": [conversation, "mobile", "A mobile stock check"],
    "nexativ-pos": [checkout, "sale", "A receipt posts to SAP"],
    "nexativ-ai": [conversation, "ai", "An example stock lookup"],
    products: [network, "products", "Store, mobile and SAP working together"],
    about: [locationScene, "office", "Based in Chennai"],
    careers: [documents, "careers", "Skills, projects and experience"],
    support: [conversation, "support", "From ticket to resolution"],
    contact: [locationScene, "contact", "Request a walkthrough"],
    clients: [clientSites, "clients", "From retail counter to warehouse"],
    blog: [rack, "scan", "Scanning a bin before transfer"],
    "case-studies": [documents, "cases", "Explore projects by industry"],
    "apparel-manufacturing-production-management": [garment, "line", "Stitching and quality inspection"],
    "apparel-retail-capex-opex-automation": [chart, "budget", "Spending against a budget threshold"],
    "apparel-retail-festive-billing-nexativ-pos": [checkout, "festive", "Festive offers at checkout"],
    "karnataka-electronics-retail-rol-automation": [rack, "reorder", "Replenishment at the reorder point"],
    "karnataka-electronics-retail-vendor-rebates": [documents, "rebate", "Matching a purchase to a rebate scheme"],
    "kerala-electronics-retail-fast-pos": [checkout, "busy", "Peak-hour billing"],
    "kerala-electronics-retail-promotions": [checkout, "offer", "Discounts applied at the counter"],
    "steel-sink-manufacturing-routing": [belt, "sink", "Forming a steel sink"],
    "steel-trading-profitability-sap-b1": [chart, "steel", "Margin tracking for steel orders"],
    "tamil-nadu-electronics-retail-rol-po-portal": [rack, "purchase", "From low stock to a purchase order"],
    "tamil-nadu-electronics-retail-sales-incentives": [chart, "incentive", "Sales performance and incentives"],
    "tamil-nadu-electronics-retail-supplier-portal": [documents, "supplier", "From supplier quote to approval"],
  };

  const entry = scenes[page] || scenes["case-studies"];
  const [build, mode, caption] = entry;
  if (workflows[page]) workflows[page]();
  else build(mode);

  zoom = [
    "shirt", "style", "line", "app", "mobile", "support", "ai", "bot", "sale",
    "retail", "festive", "busy", "offer", "cases", "careers", "rebate", "supplier", "office",
  ].includes(mode)
    ? 1.11
    : 1.02;

  const holder = document.createElement("div");
  holder.className = "cin-object";
  const canvas = renderer.domElement;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", caption);
  holder.append(canvas);

  const art = heroEl.querySelector<HTMLElement>(".mx-art");
  let artMo: MutationObserver | null = null;
  if (art) {
    const schematic = art.querySelector<HTMLElement>(".schematic");
    if (schematic) {
      schematic.hidden = true;
      schematic.style.display = "none";
    }
    art.prepend(holder);
    const sync = () => {
      stage = Number(art.dataset.phase) || 0;
    };
    sync();
    artMo = new MutationObserver(sync);
    artMo.observe(art, { attributes: true, attributeFilter: ["data-phase"] });
  } else {
    const grid = heroEl.querySelector<HTMLElement>(".feature-spread,.report-grid");
    if (grid) {
      const extra = grid.lastElementChild;
      grid.append(holder);
      if (extra) {
        extra.classList.add("cin-breakdown");
        if (grid.classList.contains("wrap")) {
          extra.classList.add("wrap");
          grid.after(extra);
        } else {
          grid.after(extra);
        }
      }
    } else {
      const firstCol = heroEl.querySelector<HTMLElement>(".pg-grid > div");
      const panel = heroEl.querySelector<HTMLElement>(".film-panel");
      if (firstCol) firstCol.insertBefore(holder, panel || null);
    }
    const label = document.createElement("div");
    label.className = "cin-label";
    label.textContent = caption;
    holder.append(label);
  }

  const hold = document.createElement("button");
  hold.type = "button";
  hold.className = "cin-hold";
  if (!art) holder.append(hold);

  function status() {
    hold.textContent = paused ? "▶" : "Ⅱ";
    hold.setAttribute("aria-label", paused ? "Play 3D animation" : "Pause 3D animation");
  }
  function schedule() {
    if (!disposed && visible && !document.hidden && !frame) {
      frame = requestAnimationFrame(render);
    }
  }
  function render(now: number) {
    frame = 0;
    if (disposed) return;
    const dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    if (!paused) clock += dt;
    const k = 1 - Math.exp(-dt * 5);
    phase += (stage - phase) * (reduce || paused ? 1 : k);
    rx += (px - rx) * k;
    ry += (py - ry) * k;
    const fraction = art ? Number(heroEl.dataset.travel || 0) : 0;
    drift += (fraction - drift) * k;
    const a = reduce || paused ? 1 : ease(clock / 1.12);
    const bob = reduce ? 0 : Math.sin(clock * 0.8);
    root.rotation.set(
      tilt + ry * 0.14 + 0.035 * bob,
      yaw + 0.15 * Math.sin(clock * 0.52) + rx * 0.36 + (reduce ? 0 : drift * 0.27) + phase * 0.055 - 0.7 * (1 - a),
      0.025 * bob,
    );
    root.position.y = 0.085 * bob - 0.38 * (1 - a);
    root.scale.setScalar(zoom * (0.81 + 0.19 * a));
    luminous.position.x = 2 + rx * 3;
    loops.forEach((fn) => fn(clock + (art && !reduce ? drift * 2.5 : 0), stage));
    renderer.render(scene, camera);
    if (!paused) schedule();
  }
  function size() {
    if (disposed) return;
    const w = holder.clientWidth;
    const h = holder.clientHeight;
    if (!w || !h) return;
    const range = Math.max(6.18, (8.5 * h) / w);
    camera.top = range / 2;
    camera.bottom = -range / 2;
    camera.left = (-range * w) / (2 * h);
    camera.right = -camera.left;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(
      window.innerWidth <= 800 ? 1 : Math.min(1.5, window.devicePixelRatio || 1),
    );
    renderer.setSize(w, h, false);
    schedule();
  }

  const onMotionState = (e: Event) => {
    paused = Boolean((e as CustomEvent).detail);
    schedule();
  };
  const onPhaseChange = (e: Event) => {
    stage = Number((e as CustomEvent).detail) || 0;
    if (paused) {
      phase = stage;
      schedule();
    }
  };

  if (art) heroEl.addEventListener("motionstate", onMotionState);
  heroEl.addEventListener("phasechange", onPhaseChange);
  status();
  hold.onclick = () => {
    paused = !paused;
    status();
    schedule();
  };
  const onMove = (e: PointerEvent) => {
    if (!reduce) {
      const r = holder.getBoundingClientRect();
      px = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      py = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
    }
  };
  const onLeave = () => {
    px = py = 0;
  };
  holder.addEventListener("pointermove", onMove);
  holder.addEventListener("pointerleave", onLeave);

  const ro = new ResizeObserver(size);
  ro.observe(holder);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    schedule();
  });
  io.observe(holder);
  document.addEventListener("visibilitychange", schedule);
  window.addEventListener("pageshow", schedule);
  size();

  return () => {
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    artMo?.disconnect();
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", schedule);
    window.removeEventListener("pageshow", schedule);
    heroEl.removeEventListener("motionstate", onMotionState);
    heroEl.removeEventListener("phasechange", onPhaseChange);
    holder.removeEventListener("pointermove", onMove);
    holder.removeEventListener("pointerleave", onLeave);
    hold.onclick = null;
    try {
      renderer.dispose();
    } catch {
      // ignore disposal errors
    }
    holder.remove();
  };
}
