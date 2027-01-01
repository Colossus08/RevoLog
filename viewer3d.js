/* RevoLog × Light Origins — Lightweight Zero-Dependency 3D Wireframe CAD Viewer
 * Supports mouse & touch orbit, gentle auto-rotation, depth-faded lines,
 * vermilion active load highlights, and amber pivot joints.
 */
(function () {
  'use strict';

  const C_FRAME = [227, 226, 224];   // #E3E2E0 stone wireframe
  const C_SIGNAL = [229, 57, 40];    // #E53928 active load / bar
  const C_AMBER = [232, 141, 20];    // #E88D14 pivot joints
  const C_GRID = [255, 255, 255];    // subtle floor blueprint grid

  // Geometry builder helpers -> { lines: [[p1, p2, color, width, dash]], dots: [[p, color, r]] }
  function mkModel() {
    return { lines: [], dots: [] };
  }

  function addLine(m, a, b, color = C_FRAME, width = 1.25, dash = null) {
    m.lines.push([a, b, color, width, dash]);
  }

  function addBox(m, cx, cy, cz, w, h, d, color = C_FRAME, width = 1.2) {
    const x0 = cx - w / 2, x1 = cx + w / 2;
    const y0 = cy - h / 2, y1 = cy + h / 2;
    const z0 = cz - d / 2, z1 = cz + d / 2;
    const p = [
      [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
      [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
    ];
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];
    edges.forEach(([i, j]) => addLine(m, p[i], p[j], color, width));
  }

  function addRing(m, cx, cy, cz, r, axis = 'x', segs = 14, color = C_FRAME, width = 1.25) {
    let prev = null;
    for (let i = 0; i <= segs; i++) {
      const t = (i / segs) * Math.PI * 2;
      const c = Math.cos(t) * r, s = Math.sin(t) * r;
      const pt = axis === 'x' ? [cx, cy + c, cz + s]
        : axis === 'y' ? [cx + c, cy, cz + s]
          : [cx + c, cy + s, cz];
      if (prev) addLine(m, prev, pt, color, width);
      prev = pt;
    }
  }

  function addBarbell(m, y, z, halfLen = 1.15, plateR = 0.28, color = C_SIGNAL) {
    addLine(m, [-halfLen, y, z], [halfLen, y, z], color, 2.4);
    addRing(m, -halfLen + 0.22, y, z, plateR, 'x', 16, C_FRAME, 1.5);
    addRing(m, -halfLen + 0.30, y, z, plateR * 0.78, 'x', 14, C_FRAME, 1.1);
    addRing(m, halfLen - 0.22, y, z, plateR, 'x', 16, C_FRAME, 1.5);
    addRing(m, halfLen - 0.30, y, z, plateR * 0.78, 'x', 14, C_FRAME, 1.1);
    m.dots.push([[0, y, z], C_AMBER, 3.2]);
  }

  function addFloorGrid(m, size = 1.4, step = 0.46) {
    const y = -0.92;
    for (let v = -size; v <= size + 0.01; v += step) {
      addLine(m, [v, y, -size], [v, y, size], C_GRID, 0.5, null);
      addLine(m, [-size, y, v], [size, y, v], C_GRID, 0.5, null);
    }
  }

  function addRotBox(m, cx, cy, cz, w, h, d, angleX, color = C_FRAME, width = 1.2) {
    const ca = Math.cos(angleX), sa = Math.sin(angleX);
    const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2, z0 = -d / 2, z1 = d / 2;
    const raw = [
      [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1],
      [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1],
    ];
    const p = raw.map(([x, y, z]) => [cx + x, cy + y * ca - z * sa, cz + y * sa + z * ca]);
    [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([i,j]) => addLine(m, p[i], p[j], color, width));
  }

  function addDumbbell(m, cx, cy, cz, angleZ = 0, scale = 1, color = C_SIGNAL) {
    const h = 0.24 * scale;
    const ca = Math.cos(angleZ), sa = Math.sin(angleZ);
    const tx = (dx, dy, dz) => [cx + dx * ca - dy * sa, cy + dx * sa + dy * ca, cz + dz];
    addLine(m, tx(-h, 0, 0), tx(h, 0, 0), color, 2.2);
    addBox(m, cx - h * ca, cy - h * sa, cz, 0.12 * scale, 0.22 * scale, 0.22 * scale, C_FRAME, 1.3);
    addBox(m, cx + h * ca, cy + h * sa, cz, 0.12 * scale, 0.22 * scale, 0.22 * scale, C_FRAME, 1.3);
    m.dots.push([[cx, cy, cz], C_AMBER, 2.5]);
  }

  // ---------- Procedural Machine Library ----------
  function buildModel(type) {
    const m = mkModel();
    addFloorGrid(m, 1.35, 0.45);
    const fY = -0.92;

    if (type === 'rack') {
      // 4-post Squat Power Rack + Barbell
      const xs = [-0.62, 0.62], zs = [-0.55, 0.55];
      xs.forEach((x) => zs.forEach((z) => addLine(m, [x, fY, z], [x, 0.92, z], C_FRAME, 1.5)));
      addLine(m, [-0.62, 0.92, -0.55], [0.62, 0.92, -0.55]);
      addLine(m, [-0.62, 0.92, 0.55], [0.62, 0.92, 0.55]);
      addLine(m, [-0.62, 0.92, -0.55], [-0.62, 0.92, 0.55]);
      addLine(m, [0.62, 0.92, -0.55], [0.62, 0.92, 0.55]);
      addLine(m, [-0.62, fY, -0.55], [-0.62, fY, 0.55]);
      addLine(m, [0.62, fY, -0.55], [0.62, fY, 0.55]);
      // Safety pins (amber)
      addLine(m, [-0.62, -0.22, -0.55], [-0.62, -0.22, 0.55], C_AMBER, 1.6, [4, 3]);
      addLine(m, [0.62, -0.22, -0.55], [0.62, -0.22, 0.55], C_AMBER, 1.6, [4, 3]);
      addBarbell(m, 0.24, 0.55, 1.18, 0.30, C_SIGNAL);
      xs.forEach((x) => m.dots.push([[x, 0.92, 0.55], C_AMBER, 2.8]));
      return m;
    }

    if (type === 'smith') {
      const xs = [-0.68, 0.68];
      xs.forEach((x) => {
        addLine(m, [x, fY, -0.55], [x, fY, 0.55], C_FRAME, 1.4);
        addLine(m, [x, fY, 0.2], [x, 0.95, -0.02], C_FRAME, 1.6);
        addLine(m, [x, fY, -0.45], [x, 0.95, -0.45], C_FRAME, 1.2);
      });
      addLine(m, [-0.68, 0.95, -0.02], [0.68, 0.95, -0.02]);
      addLine(m, [-0.68, 0.95, -0.45], [0.68, 0.95, -0.45]);
      addBarbell(m, 0.12, 0.08, 1.15, 0.28, C_SIGNAL);
      m.dots.push([[-0.68, 0.12, 0.08], C_AMBER, 3.2], [[0.68, 0.12, 0.08], C_AMBER, 3.2]);
      return m;
    }

    if (type === 'bench' || type === 'dumbbells') {
      // Incline Bench + Pair of Dumbbells
      addLine(m, [0, fY + 0.08, -0.78], [0, fY + 0.08, 0.78], C_FRAME, 1.6);
      addLine(m, [-0.32, fY + 0.04, 0.62], [0.32, fY + 0.04, 0.62], C_FRAME, 1.5);
      addLine(m, [-0.32, fY + 0.04, -0.62], [0.32, fY + 0.04, -0.62], C_FRAME, 1.5);
      addLine(m, [0, fY + 0.08, 0.36], [0, -0.35, 0.36], C_FRAME, 1.4);
      addLine(m, [0, fY + 0.08, -0.32], [0, -0.35, -0.15], C_FRAME, 1.4);
      addBox(m, 0, -0.34, 0.44, 0.34, 0.08, 0.42, C_FRAME, 1.3);
      addRotBox(m, 0, 0.02, -0.20, 0.34, 0.08, 0.96, -0.58, C_FRAME, 1.3);
      addDumbbell(m, -0.52, 0.48, 0.05, 0.15, 1.15, C_SIGNAL);
      addDumbbell(m, 0.52, 0.48, 0.05, -0.15, 1.15, C_SIGNAL);
      m.dots.push([[0, -0.34, 0.16], C_AMBER, 3.0]);
      return m;
    }

    if (type === 'preacher-bench') {
      // Preacher Curl Bench (from user photo: wide angled arm pad, front bar catches, flat seat w/ red handle)
      addLine(m, [0, fY, -0.78], [0, fY, 0.56], C_FRAME, 1.6); // center floor rail
      addLine(m, [-0.52, fY, 0.36], [0.52, fY, 0.36], C_FRAME, 1.5); // front crossbar
      // Curved A-frame uprights supporting arm pad & bar catches
      [-0.44, 0.44].forEach((x) => {
        addLine(m, [x, fY, 0.36], [x, -0.02, 0.24], C_FRAME, 1.5);
        addLine(m, [x, fY, 0.14], [x, 0.08, 0.28], C_FRAME, 1.3);
        addLine(m, [x, -0.18, 0.44], [x * 0.9, -0.18, 0.56], C_AMBER, 1.8); // bar rest hook
      });
      // Wide angled preacher arm pad (vermilion top edge)
      addRotBox(m, 0, 0.24, 0.12, 0.88, 0.12, 0.52, 0.72, C_FRAME, 1.5);
      addLine(m, [-0.44, 0.44, 0.02], [0.44, 0.44, 0.02], C_SIGNAL, 2.4);
      // Flat seat + red rear adjustment handle
      addLine(m, [0, fY, -0.44], [0, -0.34, -0.44], C_FRAME, 1.5);
      addBox(m, 0, -0.30, -0.38, 0.38, 0.09, 0.56, C_FRAME, 1.4);
      addLine(m, [-0.18, -0.34, -0.68], [0.18, -0.34, -0.68], C_SIGNAL, 2.2);
      // Resting curl bar in front
      addLine(m, [-0.72, -0.22, 0.48], [0.72, -0.22, 0.48], C_SIGNAL, 2.1);
      addRing(m, -0.62, -0.22, 0.48, 0.16, 'x', 12, C_FRAME, 1.3);
      addRing(m, 0.62, -0.22, 0.48, 0.16, 'x', 12, C_FRAME, 1.3);
      m.dots.push([[0, 0.22, 0.20], C_AMBER, 3.0]);
      return m;
    }

    if (type === 'converging-chest-press') {
      // Pin-Loaded Converging Chest Press (from user photo: side weight stack, tall angled back, low-pivoting sweeping arms)
      addBox(m, -0.66, -0.04, -0.26, 0.32, 1.66, 0.34, C_FRAME, 1.2); // side weight stack
      for (let i = 0; i < 6; i++) addLine(m, [-0.78, -0.68 + i * 0.14, -0.26], [-0.54, -0.68 + i * 0.14, -0.26], C_FRAME, 1.0);
      addBox(m, 0, -0.40, 0.12, 0.34, 0.09, 0.42, C_FRAME, 1.4); // narrow seat
      addRotBox(m, 0, 0.10, -0.20, 0.32, 0.86, 0.10, -0.22, C_FRAME, 1.4); // tall reclined backrest
      addLine(m, [0, fY, -0.18], [0, -0.40, -0.18], C_FRAME, 1.5);
      addLine(m, [-0.46, fY, 0.56], [0.46, fY, 0.56], C_FRAME, 1.4); // front base
      // Low front pivot sweeping curved L-arms up to wide handles with red tips
      [-0.42, 0.42].forEach((x) => {
        const dir = x < 0 ? -1 : 1;
        addLine(m, [x * 0.5, -0.62, 0.56], [x * 1.18, -0.26, 0.48], C_FRAME, 2.0);
        addLine(m, [x * 1.18, -0.26, 0.48], [x * 1.24, 0.24, 0.16], C_SIGNAL, 2.3);
        addLine(m, [x * 1.24, 0.24, 0.16], [x * 0.72, 0.26, 0.18], C_SIGNAL, 2.5); // handle
        m.dots.push([[x * 0.5, -0.62, 0.56], C_AMBER, 3.2]);
        m.dots.push([[x * 0.72, 0.26, 0.18], C_SIGNAL, 3.0]);
      });
      return m;
    }

    if (type === 'standing-calf') {
      // Standing Calf Raise Machine (front weight stack, foot block, dual overhead shoulder pads)
      addBox(m, 0, -0.02, -0.48, 0.40, 1.72, 0.34, C_FRAME, 1.2); // weight stack tower
      for (let i = 0; i < 6; i++) addLine(m, [-0.15, -0.68 + i * 0.14, -0.48], [0.15, -0.68 + i * 0.14, -0.48], C_FRAME, 1.0);
      addLine(m, [-0.42, fY, -0.48], [-0.42, fY, 0.56], C_FRAME, 1.4);
      addLine(m, [0.42, fY, -0.48], [0.42, fY, 0.56], C_FRAME, 1.4);
      addBox(m, 0, -0.76, 0.42, 0.76, 0.14, 0.30, C_SIGNAL, 2.0); // elevated foot block
      // Twin upright guide bars
      addLine(m, [-0.28, -0.76, -0.18], [-0.28, 0.84, -0.18], C_FRAME, 1.4);
      addLine(m, [0.28, -0.76, -0.18], [0.28, 0.84, -0.18], C_FRAME, 1.4);
      // Dual overhead shoulder yoke pads (vermilion)
      addLine(m, [-0.28, 0.46, -0.18], [0.28, 0.46, -0.18], C_FRAME, 1.6);
      addBox(m, -0.22, 0.44, 0.24, 0.18, 0.12, 0.44, C_SIGNAL, 1.8);
      addBox(m, 0.22, 0.44, 0.24, 0.18, 0.12, 0.44, C_SIGNAL, 1.8);
      addLine(m, [-0.22, 0.36, 0.42], [0.22, 0.36, 0.42], C_FRAME, 1.4); // grab handles
      m.dots.push([[-0.28, 0.46, -0.18], C_AMBER, 3.2], [[0.28, 0.46, -0.18], C_AMBER, 3.2]);
      return m;
    }

    if (type === 'chest-press') {
      // Plate-Loaded Chest Press with pivoting vermilion arms
      addBox(m, 0, -0.42, -0.22, 0.46, 0.09, 0.46, C_FRAME, 1.3); // seat
      addRotBox(m, 0, 0.06, -0.48, 0.42, 0.72, 0.09, -0.18, C_FRAME, 1.3); // backrest
      addLine(m, [0, fY, -0.4], [0, -0.42, -0.4], C_FRAME, 1.5);
      addLine(m, [-0.55, fY, -0.4], [0.55, fY, -0.4], C_FRAME, 1.4);
      addLine(m, [-0.52, fY, -0.4], [-0.52, 0.78, -0.4], C_FRAME, 1.4);
      addLine(m, [0.52, fY, -0.4], [0.52, 0.78, -0.4], C_FRAME, 1.4);
      addLine(m, [-0.52, 0.78, -0.4], [0.52, 0.78, -0.4], C_FRAME, 1.4);
      // Dual lever arms (vermilion)
      [-0.44, 0.44].forEach((x) => {
        addLine(m, [x, 0.72, -0.4], [x, 0.12, 0.38], C_SIGNAL, 2.2);
        addLine(m, [x, 0.12, 0.38], [x * 0.72, 0.12, 0.56], C_SIGNAL, 2.2);
        addRing(m, x * 1.45, 0.32, 0.15, 0.22, 'x', 12, C_FRAME, 1.3);
        addLine(m, [x, 0.32, 0.15], [x * 1.55, 0.32, 0.15], C_FRAME, 1.3);
        m.dots.push([[x, 0.72, -0.4], C_AMBER, 3.2]);
      });
      return m;
    }

    if (type === 'cable') {
      // Lat Pulldown / Cable Tower
      addBox(m, 0, -0.02, -0.46, 0.42, 1.72, 0.36, C_FRAME, 1.2); // tower frame
      for (let i = 0; i < 6; i++) {
        const wy = -0.68 + i * 0.14;
        addLine(m, [-0.15, wy, -0.46], [0.15, wy, -0.46], C_FRAME, 1.0);
      }
      addLine(m, [0, 0.84, -0.46], [0, 0.88, 0.38], C_FRAME, 1.5); // top boom
      addRing(m, 0, 0.82, 0.36, 0.08, 'x', 12, C_AMBER, 1.5);
      addLine(m, [0, 0.74, 0.36], [0, 0.42, 0.36], C_FRAME, 1.2, [4, 3]); // cable
      // Wide lat bar (vermilion)
      addLine(m, [-0.62, 0.42, 0.36], [0.62, 0.42, 0.36], C_SIGNAL, 2.4);
      addLine(m, [-0.62, 0.42, 0.36], [-0.74, 0.32, 0.36], C_SIGNAL, 2.2);
      addLine(m, [0.62, 0.42, 0.36], [0.74, 0.32, 0.36], C_SIGNAL, 2.2);
      // Seat & thigh pad
      addLine(m, [0, fY, 0.36], [0, -0.36, 0.36], C_FRAME, 1.4);
      addBox(m, 0, -0.34, 0.42, 0.36, 0.08, 0.38, C_FRAME, 1.3);
      addLine(m, [-0.24, -0.10, 0.16], [0.24, -0.10, 0.16], C_AMBER, 2.0);
      m.dots.push([[0, 0.42, 0.36], C_SIGNAL, 3.0]);
      return m;
    }

    if (type === 'pec-fly') {
      // Pec Fly / Rear Delt Machine
      addBox(m, 0, -0.04, -0.36, 0.38, 1.66, 0.34, C_FRAME, 1.2);
      addBox(m, 0, -0.38, 0.18, 0.38, 0.08, 0.38, C_FRAME, 1.3);
      addBox(m, 0, 0.08, -0.08, 0.30, 0.72, 0.08, C_FRAME, 1.3);
      addLine(m, [-0.78, 0.68, -0.08], [0.78, 0.68, -0.08], C_FRAME, 1.4);
      // Sweeping vermilion fly arms
      [-0.78, 0.78].forEach((x) => {
        addLine(m, [x, 0.68, -0.08], [x, 0.02, 0.38], C_SIGNAL, 2.2);
        addLine(m, [x, 0.02, 0.38], [x * 0.85, -0.16, 0.48], C_SIGNAL, 2.0);
        m.dots.push([[x, 0.68, -0.08], C_AMBER, 3.2]);
      });
      return m;
    }

    if (type === 'leg-press') {
      // 45-Degree Plate-Loaded Leg Press
      addLine(m, [-0.52, fY, -0.82], [-0.52, 0.76, 0.76], C_FRAME, 1.4);
      addLine(m, [0.52, fY, -0.82], [0.52, 0.76, 0.76], C_FRAME, 1.4);
      addLine(m, [-0.52, fY, 0.76], [0.52, fY, 0.76], C_FRAME, 1.4);
      addLine(m, [-0.52, fY, -0.82], [0.52, fY, -0.82], C_FRAME, 1.4);
      addLine(m, [-0.52, fY, 0.76], [-0.52, 0.76, 0.76], C_FRAME, 1.3);
      addLine(m, [0.52, fY, 0.76], [0.52, 0.76, 0.76], C_FRAME, 1.3);
      // Angled backrest & seat
      addRotBox(m, 0, -0.36, -0.52, 0.46, 0.09, 0.72, -0.75, C_FRAME, 1.3);
      addBox(m, 0, -0.66, -0.18, 0.44, 0.08, 0.34, C_FRAME, 1.3);
      // Giant vermilion sled footplate
      addRotBox(m, 0, 0.24, 0.28, 0.92, 0.56, 0.10, -0.78, C_SIGNAL, 2.0);
      addRing(m, -0.68, 0.32, 0.34, 0.24, 'x', 12, C_FRAME, 1.4);
      addRing(m, 0.68, 0.32, 0.34, 0.24, 'x', 12, C_FRAME, 1.4);
      m.dots.push([[-0.52, 0.24, 0.28], C_AMBER, 3.0], [[0.52, 0.24, 0.28], C_AMBER, 3.0]);
      return m;
    }

    if (type === 'leg-ext') {
      // Leg Extension / Seated Leg Curl
      addLine(m, [-0.36, fY, -0.45], [-0.36, -0.12, -0.45], C_FRAME, 1.3);
      addLine(m, [0.36, fY, -0.45], [0.36, -0.12, -0.45], C_FRAME, 1.3);
      addBox(m, 0, -0.18, 0.02, 0.46, 0.09, 0.54, C_FRAME, 1.3); // seat
      addRotBox(m, 0, 0.28, -0.34, 0.42, 0.74, 0.09, -0.22, C_FRAME, 1.3); // backrest
      // Weight stack side
      addBox(m, -0.58, -0.05, -0.22, 0.26, 1.42, 0.32, C_FRAME, 1.1);
      // Pivot cam & swinging roller arm (vermilion)
      addRing(m, -0.32, -0.18, 0.34, 0.16, 'x', 14, C_AMBER, 1.6);
      addLine(m, [-0.32, -0.18, 0.34], [0, -0.58, 0.62], C_SIGNAL, 2.2);
      addLine(m, [-0.32, -0.58, 0.62], [0.32, -0.58, 0.62], C_SIGNAL, 2.8);
      m.dots.push([[-0.32, -0.18, 0.34], C_AMBER, 3.6]);
      return m;
    }

    if (type === 'row') {
      // Seated / High Row Machine
      addBox(m, 0, -0.42, -0.35, 0.42, 0.09, 0.42, C_FRAME, 1.3); // seat
      addBox(m, 0, 0.16, 0.08, 0.34, 0.48, 0.10, C_FRAME, 1.3); // chest pad
      addLine(m, [-0.46, fY, 0.48], [-0.46, 0.80, 0.48], C_FRAME, 1.5);
      addLine(m, [0.46, fY, 0.48], [0.46, 0.80, 0.48], C_FRAME, 1.5);
      addLine(m, [-0.46, 0.80, 0.48], [0.46, 0.80, 0.48], C_FRAME, 1.4);
      [-0.42, 0.42].forEach((x) => {
        addLine(m, [x, 0.68, 0.48], [x, 0.08, -0.12], C_SIGNAL, 2.2);
        addLine(m, [x, 0.08, -0.12], [x * 0.72, 0.08, -0.26], C_SIGNAL, 2.2);
        addRing(m, x * 1.45, 0.34, 0.18, 0.22, 'x', 12, C_FRAME, 1.3);
        m.dots.push([[x, 0.68, 0.48], C_AMBER, 3.2]);
      });
      return m;
    }

    if (type === 'calf') {
      // Seated Calf Raise Machine — clear base, seat, footplate, knee pad, handles & plate horns
      // Floor base frame
      addLine(m, [-0.46, fY, -0.78], [0.46, fY, -0.78], C_FRAME, 1.4);
      addLine(m, [-0.46, fY, 0.72], [0.46, fY, 0.72], C_FRAME, 1.4);
      addLine(m, [0, fY, -0.78], [0, fY, 0.72], C_FRAME, 1.7);
      // Seat post + padded seat
      addLine(m, [0, fY, -0.34], [0, -0.26, -0.34], C_FRAME, 1.5);
      addBox(m, 0, -0.22, -0.34, 0.44, 0.09, 0.44, C_FRAME, 1.4);
      // Front upright tower + foot platform (vermilion)
      addLine(m, [0, fY, 0.42], [0, 0.14, 0.42], C_FRAME, 1.5);
      addBox(m, 0, -0.74, 0.56, 0.68, 0.09, 0.24, C_SIGNAL, 2.0);
      addLine(m, [-0.34, -0.74, 0.56], [0.34, -0.74, 0.56], C_AMBER, 1.4);
      // Hinged lever arm from front upright back over thighs
      addLine(m, [0, 0.14, 0.42], [0, 0.12, -0.10], C_FRAME, 1.6);
      addLine(m, [-0.30, 0.12, 0.10], [0.30, 0.12, 0.10], C_SIGNAL, 2.6); // dual knee/thigh pads
      addBox(m, -0.20, 0.08, 0.10, 0.18, 0.10, 0.24, C_SIGNAL, 1.6);
      addBox(m, 0.20, 0.08, 0.10, 0.18, 0.10, 0.24, C_SIGNAL, 1.6);
      // Upright handles above knee pads
      addLine(m, [-0.26, 0.12, 0.22], [-0.26, 0.36, 0.22], C_FRAME, 1.3);
      addLine(m, [0.26, 0.12, 0.22], [0.26, 0.36, 0.22], C_FRAME, 1.3);
      // Dual plate horns with Olympic plates
      addLine(m, [-0.52, 0.12, 0.36], [0.52, 0.12, 0.36], C_FRAME, 1.4);
      addRing(m, -0.44, 0.12, 0.36, 0.22, 'x', 14, C_FRAME, 1.5);
      addRing(m, 0.44, 0.12, 0.36, 0.22, 'x', 14, C_FRAME, 1.5);
      // Amber pivot bolt on front upright
      m.dots.push([[0, 0.14, 0.42], C_AMBER, 3.6]);
      return m;
    }

    if (type === 'ez-bar') {
      // Fixed Barbell / EZ Curl Bar on stand
      addLine(m, [-0.55, fY, 0], [0.55, fY, 0], C_FRAME, 1.3);
      addLine(m, [-0.38, fY, 0], [-0.38, -0.08, 0], C_FRAME, 1.4);
      addLine(m, [0.38, fY, 0], [0.38, -0.08, 0], C_FRAME, 1.4);
      // Wavy EZ bar path (vermilion)
      const pts = [[-0.95, 0.02], [-0.52, 0.02], [-0.32, 0.14], [-0.12, -0.02], [0.12, -0.02], [0.32, 0.14], [0.52, 0.02], [0.95, 0.02]];
      for (let i = 0; i < pts.length - 1; i++) addLine(m, [pts[i][0], pts[i][1], 0], [pts[i+1][0], pts[i+1][1], 0], C_SIGNAL, 2.4);
      addRing(m, -0.82, 0.02, 0, 0.22, 'x', 14, C_FRAME, 1.5);
      addRing(m, 0.82, 0.02, 0, 0.22, 'x', 14, C_FRAME, 1.5);
      m.dots.push([[0, -0.02, 0], C_AMBER, 3.0]);
      return m;
    }

    if (type === 'dip-pullup') {
      // Pull-Up / Dip Power Tower
      [-0.46, 0.46].forEach((x) => {
        addLine(m, [x, fY, -0.52], [x, fY, 0.56], C_FRAME, 1.5);
        addLine(m, [x, fY, -0.32], [x, 0.94, -0.32], C_FRAME, 1.6);
        addLine(m, [x, 0.02, -0.32], [x, 0.02, 0.34], C_SIGNAL, 2.2); // dip bars
        addLine(m, [x, -0.18, 0.34], [x, 0.02, 0.34], C_FRAME, 1.2);
      });
      addLine(m, [-0.66, 0.94, -0.32], [0.66, 0.94, -0.32], C_SIGNAL, 2.5); // pull-up bar
      addLine(m, [-0.46, 0.24, -0.32], [0.46, 0.24, -0.32], C_FRAME, 1.2);
      addBox(m, 0, 0.22, -0.26, 0.36, 0.44, 0.08, C_FRAME, 1.2); // back pad
      m.dots.push([[-0.46, 0.94, -0.32], C_AMBER, 2.8], [[0.46, 0.94, -0.32], C_AMBER, 2.8]);
      return m;
    }

    if (type === 'v-squat') {
      // Angled V-Squat / Hack Squat
      addLine(m, [-0.52, fY, -0.78], [-0.52, 0.86, 0.62], C_FRAME, 1.5);
      addLine(m, [0.52, fY, -0.78], [0.52, 0.86, 0.62], C_FRAME, 1.5);
      addLine(m, [-0.52, fY, -0.78], [0.52, fY, -0.78], C_FRAME, 1.4);
      addLine(m, [-0.52, fY, 0.62], [0.52, fY, 0.62], C_FRAME, 1.4);
      addLine(m, [-0.52, fY, 0.62], [-0.52, 0.86, 0.62], C_FRAME, 1.3);
      addLine(m, [0.52, fY, 0.62], [0.52, 0.86, 0.62], C_FRAME, 1.3);
      // Angled footplate (vermilion)
      addRotBox(m, 0, -0.66, -0.42, 0.94, 0.08, 0.56, 0.45, C_SIGNAL, 2.0);
      // Moving carriage back & shoulder pads
      addRotBox(m, 0, 0.14, 0.02, 0.44, 0.68, 0.09, -0.65, C_FRAME, 1.3);
      addLine(m, [-0.26, 0.46, 0.16], [-0.26, 0.58, -0.06], C_SIGNAL, 2.4);
      addLine(m, [0.26, 0.46, 0.16], [0.26, 0.58, -0.06], C_SIGNAL, 2.4);
      addRing(m, -0.72, 0.22, 0.14, 0.24, 'x', 12, C_FRAME, 1.4);
      addRing(m, 0.72, 0.22, 0.14, 0.24, 'x', 12, C_FRAME, 1.4);
      m.dots.push([[-0.52, 0.22, 0.14], C_AMBER, 3.0], [[0.52, 0.22, 0.14], C_AMBER, 3.0]);
      return m;
    }

    if (type === 'hip-thrust') {
      // Plate-Loaded Hip Thrust Machine
      addBox(m, 0, -0.76, 0, 1.06, 0.10, 1.18, C_FRAME, 1.2); // base deck
      addRotBox(m, 0, -0.26, -0.48, 0.66, 0.28, 0.16, -0.3, C_FRAME, 1.4); // back pad
      addBox(m, 0, -0.64, 0.42, 0.74, 0.10, 0.34, C_FRAME, 1.3); // angled footplate
      // Pivoting belt/pad arm (vermilion)
      addLine(m, [-0.52, -0.48, 0.28], [-0.52, -0.08, -0.08], C_SIGNAL, 2.2);
      addLine(m, [0.52, -0.48, 0.28], [0.52, -0.08, -0.08], C_SIGNAL, 2.2);
      addLine(m, [-0.52, -0.08, -0.08], [0.52, -0.08, -0.08], C_SIGNAL, 2.8);
      addRing(m, -0.68, -0.22, 0.08, 0.24, 'x', 12, C_FRAME, 1.4);
      addRing(m, 0.68, -0.22, 0.08, 0.24, 'x', 12, C_FRAME, 1.4);
      m.dots.push([[-0.52, -0.48, 0.28], C_AMBER, 3.2], [[0.52, -0.48, 0.28], C_AMBER, 3.2]);
      return m;
    }

    if (type === 'pulldown') {
      // Plate-Loaded Front Pulldown
      addLine(m, [-0.52, fY, -0.42], [0.52, fY, -0.42], C_FRAME, 1.4);
      addLine(m, [-0.42, fY, -0.42], [-0.42, 0.88, -0.42], C_FRAME, 1.5);
      addLine(m, [0.42, fY, -0.42], [0.42, 0.88, -0.42], C_FRAME, 1.5);
      addBox(m, 0, -0.38, 0.34, 0.38, 0.08, 0.38, C_FRAME, 1.3); // seat
      addLine(m, [0, fY, 0.34], [0, -0.38, 0.34], C_FRAME, 1.4);
      addLine(m, [-0.24, -0.14, 0.14], [0.24, -0.14, 0.14], C_AMBER, 2.0); // thigh pad
      // Overhead dual plate-loaded arms (vermilion)
      [-0.42, 0.42].forEach((x) => {
        addLine(m, [x, 0.84, -0.42], [x, 0.52, 0.26], C_SIGNAL, 2.2);
        addRing(m, x * 1.48, 0.72, -0.18, 0.22, 'x', 12, C_FRAME, 1.4);
        m.dots.push([[x, 0.84, -0.42], C_AMBER, 3.2]);
      });
      return m;
    }

    if (type === 'lateral-raise') {
      // Pin-Loaded Deltoid / Lateral Raise Machine
      addBox(m, 0, -0.04, -0.44, 0.36, 1.62, 0.32, C_FRAME, 1.2); // weight stack
      addBox(m, 0, -0.38, 0.14, 0.40, 0.08, 0.40, C_FRAME, 1.3); // seat
      addBox(m, 0, 0.08, -0.10, 0.32, 0.62, 0.08, C_FRAME, 1.3); // backrest
      // Dual outward pivoting side-raise arms & pads (vermilion)
      [-0.24, 0.24].forEach((x) => {
        const dir = x < 0 ? -1 : 1;
        addLine(m, [x, 0.34, -0.16], [x + dir * 0.56, 0.16, 0.16], C_SIGNAL, 2.2);
        addBox(m, x + dir * 0.56, 0.16, 0.18, 0.16, 0.20, 0.26, C_SIGNAL, 1.8);
        m.dots.push([[x, 0.34, -0.16], C_AMBER, 3.2]);
      });
      return m;
    }

    if (type === 'shoulder-press') {
      // Pin-Loaded Overhead Shoulder Press
      addBox(m, 0, -0.04, -0.42, 0.38, 1.64, 0.34, C_FRAME, 1.2); // weight stack
      addBox(m, 0, -0.42, 0.16, 0.42, 0.09, 0.42, C_FRAME, 1.3); // seat
      addBox(m, 0, 0.06, -0.08, 0.34, 0.64, 0.08, C_FRAME, 1.3); // upright back
      [-0.46, 0.46].forEach((x) => {
        addLine(m, [x, 0.24, -0.22], [x, 0.68, 0.12], C_SIGNAL, 2.3);
        addLine(m, [x, 0.68, 0.12], [x * 0.66, 0.68, 0.24], C_SIGNAL, 2.3);
        m.dots.push([[x, 0.24, -0.22], C_AMBER, 3.2]);
      });
      return m;
    }

    if (type === 'abductor') {
      // Hip Abductor / Adductor Machine
      addBox(m, 0, -0.08, -0.44, 0.36, 1.48, 0.32, C_FRAME, 1.2); // weight stack
      addBox(m, 0, -0.34, 0.04, 0.44, 0.08, 0.44, C_FRAME, 1.3); // seat
      addRotBox(m, 0, 0.14, -0.22, 0.36, 0.62, 0.08, -0.18, C_FRAME, 1.3); // backrest
      // Dual outward knee pads (vermilion)
      [-0.22, 0.22].forEach((x) => {
        addLine(m, [x, -0.34, 0.14], [x * 2.1, -0.34, 0.56], C_SIGNAL, 2.0);
        addBox(m, x * 2.1, -0.26, 0.58, 0.10, 0.22, 0.22, C_SIGNAL, 1.8);
        m.dots.push([[x, -0.34, 0.14], C_AMBER, 3.0]);
      });
      return m;
    }

    if (type === 'arm-curl') {
      // Preacher Curl / Arm Machine
      addBox(m, 0, -0.12, -0.42, 0.34, 1.42, 0.30, C_FRAME, 1.2);
      addBox(m, 0, -0.42, 0.22, 0.36, 0.08, 0.36, C_FRAME, 1.3); // seat
      addRotBox(m, 0, 0.04, 0.02, 0.48, 0.08, 0.42, 0.72, C_FRAME, 1.4); // angled arm pad
      addLine(m, [-0.36, -0.06, 0.38], [0.36, -0.06, 0.38], C_SIGNAL, 2.6); // curl handle
      addLine(m, [-0.36, -0.06, 0.38], [-0.36, -0.08, 0.06], C_SIGNAL, 2.0);
      addLine(m, [0.36, -0.06, 0.38], [0.36, -0.08, 0.06], C_SIGNAL, 2.0);
      m.dots.push([[-0.36, -0.08, 0.06], C_AMBER, 3.2], [[0.36, -0.08, 0.06], C_AMBER, 3.2]);
      return m;
    }

    if (type === 'ropes') {
      // HIITFIT Battle Ropes (sinusoidal waves)
      addBox(m, 0, fY + 0.08, -0.92, 0.22, 0.16, 0.22, C_AMBER, 1.8); // anchor
      [-0.22, 0.22].forEach((offset, idx) => {
        let prev = [offset * 0.3, fY + 0.1, -0.82];
        for (let i = 1; i <= 18; i++) {
          const z = -0.82 + i * 0.095;
          const wave = Math.sin(i * 0.75 + idx * 1.9) * 0.24;
          const y = fY + 0.24 + wave + (i / 18) * 0.22;
          const pt = [offset + Math.sin(i * 0.35 + idx) * 0.06, y, z];
          addLine(m, prev, pt, idx === 0 ? C_SIGNAL : C_FRAME, 2.2);
          prev = pt;
        }
        m.dots.push([prev, C_AMBER, 3.0]);
      });
      return m;
    }

    if (type === 'kettlebell') {
      // Kettlebell + Plyo Box
      addBox(m, 0.38, fY + 0.36, -0.18, 0.62, 0.72, 0.56, C_FRAME, 1.3); // plyo box
      addBox(m, 0.38, fY + 0.36, -0.18, 0.54, 0.64, 0.48, C_GRID, 0.7);
      // Kettlebell sphere wireframe + vermilion handle
      addRing(m, -0.44, fY + 0.26, 0.22, 0.24, 'x', 14, C_FRAME, 1.5);
      addRing(m, -0.44, fY + 0.26, 0.22, 0.24, 'y', 14, C_FRAME, 1.3);
      addRing(m, -0.44, fY + 0.26, 0.22, 0.24, 'z', 14, C_FRAME, 1.5);
      addRing(m, -0.44, fY + 0.54, 0.22, 0.14, 'z', 12, C_SIGNAL, 2.4);
      m.dots.push([[-0.44, fY + 0.68, 0.22], C_AMBER, 3.0]);
      return m;
    }

    if (type === 'treadmill') {
      // Commercial Treadmill
      addBox(m, 0, fY + 0.12, 0.08, 0.68, 0.14, 1.38, C_FRAME, 1.3); // deck
      addLine(m, [-0.26, fY + 0.20, -0.52], [-0.26, fY + 0.20, 0.68], C_SIGNAL, 2.0, [5, 4]); // belt
      addLine(m, [0.26, fY + 0.20, -0.52], [0.26, fY + 0.20, 0.68], C_SIGNAL, 2.0, [5, 4]);
      addLine(m, [-0.34, fY + 0.12, -0.56], [-0.34, 0.68, -0.42], C_FRAME, 1.6); // masts
      addLine(m, [0.34, fY + 0.12, -0.56], [0.34, 0.68, -0.42], C_FRAME, 1.6);
      addRotBox(m, 0, 0.68, -0.36, 0.72, 0.34, 0.12, 0.55, C_FRAME, 1.4); // console
      addLine(m, [-0.34, 0.24, -0.48], [-0.34, 0.24, -0.02], C_SIGNAL, 2.0); // side rails
      addLine(m, [0.34, 0.24, -0.48], [0.34, 0.24, -0.02], C_SIGNAL, 2.0);
      m.dots.push([[0, 0.72, -0.34], C_AMBER, 3.0]);
      return m;
    }

    if (type === 'stair-climber') {
      // StairMaster / Step Mill
      addBox(m, 0, -0.10, -0.08, 0.68, 1.54, 0.96, C_FRAME, 1.2);
      for (let i = 0; i < 5; i++) {
        const sy = -0.68 + i * 0.24;
        const sz = 0.38 - i * 0.18;
        addLine(m, [-0.30, sy, sz], [0.30, sy, sz], i % 2 === 0 ? C_SIGNAL : C_FRAME, 2.2);
      }
      addLine(m, [-0.34, -0.12, -0.54], [-0.34, 0.88, -0.34], C_FRAME, 1.5);
      addLine(m, [0.34, -0.12, -0.54], [0.34, 0.88, -0.34], C_FRAME, 1.5);
      addRotBox(m, 0, 0.88, -0.28, 0.66, 0.24, 0.10, 0.5, C_FRAME, 1.4);
      m.dots.push([[0, 0.88, -0.26], C_AMBER, 3.0]);
      return m;
    }

    if (type === 'bike') {
      // Air / Spin Bike
      addLine(m, [-0.26, fY, -0.52], [0.26, fY, -0.52], C_FRAME, 1.4);
      addLine(m, [-0.26, fY, 0.52], [0.26, fY, 0.52], C_FRAME, 1.4);
      addRing(m, 0, -0.34, -0.34, 0.34, 'x', 18, C_SIGNAL, 1.9); // fan/flywheel
      addRing(m, 0, -0.34, -0.34, 0.12, 'x', 10, C_AMBER, 1.4);
      addLine(m, [0, -0.34, -0.34], [0, -0.46, 0.28], C_FRAME, 1.5);
      addLine(m, [0, -0.46, 0.28], [0, 0.18, 0.42], C_FRAME, 1.5); // seat post
      addBox(m, 0, 0.20, 0.42, 0.16, 0.06, 0.24, C_FRAME, 1.3); // saddle
      addLine(m, [0, -0.34, -0.34], [0, 0.56, -0.36], C_FRAME, 1.5); // handlebar mast
      addLine(m, [-0.36, 0.56, -0.36], [0.36, 0.56, -0.36], C_SIGNAL, 2.2);
      return m;
    }

    if (type === 'rower') {
      // Concept2-Style Rowing Machine
      addLine(m, [-0.24, fY, -0.78], [0.24, fY, -0.78], C_FRAME, 1.4);
      addLine(m, [0, -0.58, -0.58], [0, -0.58, 0.96], C_FRAME, 2.0); // monorail
      addLine(m, [0, -0.58, 0.96], [0, fY, 0.96], C_FRAME, 1.4);
      addBox(m, 0, -0.52, 0.28, 0.26, 0.06, 0.24, C_SIGNAL, 1.6); // sliding seat
      addRing(m, 0, -0.42, -0.68, 0.28, 'x', 16, C_SIGNAL, 1.8); // flywheel
      addLine(m, [0, -0.42, -0.68], [0, 0.24, -0.48], C_FRAME, 1.5); // monitor arm
      addBox(m, 0, 0.28, -0.46, 0.24, 0.18, 0.05, C_AMBER, 1.5); // monitor
      addLine(m, [0, -0.32, -0.48], [0, -0.32, 0.12], C_FRAME, 1.1, [4, 3]); // chain
      addLine(m, [-0.22, -0.32, 0.12], [0.22, -0.32, 0.12], C_SIGNAL, 2.2); // handle
      return m;
    }

    if (type === 'recovery') {
      // Recovery Zone: Zero-Gravity Massage Chair + Foam Roller
      addRotBox(m, 0, -0.48, 0.12, 0.62, 0.16, 0.62, 0.15, C_FRAME, 1.4); // seat
      addRotBox(m, 0, 0.08, -0.36, 0.60, 0.88, 0.18, -0.48, C_FRAME, 1.4); // reclined back
      addRotBox(m, 0, -0.68, 0.56, 0.54, 0.42, 0.14, -0.68, C_SIGNAL, 1.8); // calf rest
      addLine(m, [-0.36, -0.48, -0.18], [-0.36, -0.14, 0.34], C_FRAME, 1.5); // armrests
      addLine(m, [0.36, -0.48, -0.18], [0.36, -0.14, 0.34], C_FRAME, 1.5);
      addRing(m, 0.62, fY + 0.12, 0.32, 0.10, 'z', 12, C_AMBER, 1.8); // foam roller
      return m;
    }

    if (type === 'reformer') {
      // Reformer Pilates Bed
      addBox(m, 0, -0.52, 0, 0.66, 0.16, 1.88, C_FRAME, 1.3); // frame rails
      [[-0.30, -0.84], [0.30, -0.84], [-0.30, 0.84], [0.30, 0.84]].forEach(([x, z]) => {
        addLine(m, [x, fY, z], [x, -0.52, z], C_FRAME, 1.4);
      });
      addBox(m, 0, -0.38, 0.12, 0.58, 0.08, 0.86, C_SIGNAL, 1.8); // sliding carriage
      addLine(m, [-0.30, -0.44, -0.82], [-0.30, -0.12, -0.62], C_FRAME, 1.6); // footbar
      addLine(m, [0.30, -0.44, -0.82], [0.30, -0.12, -0.62], C_FRAME, 1.6);
      addLine(m, [-0.30, -0.12, -0.62], [0.30, -0.12, -0.62], C_AMBER, 2.2);
      addLine(m, [-0.22, -0.42, -0.78], [-0.22, -0.42, -0.32], C_AMBER, 1.2, [3, 3]); // springs
      addLine(m, [0.22, -0.42, -0.78], [0.22, -0.42, -0.32], C_AMBER, 1.2, [3, 3]);
      return m;
    }

    if (type === 'reverse-pec-deck') {
      // Reverse Pec Deck (Rear Delt) — arms swept BACK for horizontal abduction
      addBox(m, 0, -0.04, 0.36, 0.38, 1.66, 0.34, C_FRAME, 1.2); // column in front
      addBox(m, 0, -0.38, -0.18, 0.38, 0.08, 0.38, C_FRAME, 1.3); // seat
      addBox(m, 0, 0.12, 0.08, 0.30, 0.62, 0.08, C_FRAME, 1.3); // chest pad
      addLine(m, [-0.52, 0.68, 0.08], [0.52, 0.68, 0.08], C_FRAME, 1.4);
      [-0.52, 0.52].forEach((x) => {
        addLine(m, [x, 0.68, 0.08], [x * 1.45, 0.06, -0.44], C_SIGNAL, 2.3); // swept back
        addLine(m, [x * 1.45, 0.06, -0.44], [x * 1.55, -0.12, -0.48], C_SIGNAL, 2.2);
        m.dots.push([[x, 0.68, 0.08], C_AMBER, 3.2]);
      });
      return m;
    }

    if (type === 'leg-curl') {
      // Seated / Lying Leg Curl — knee flexion configuration
      addBox(m, 0, -0.18, -0.26, 0.46, 0.09, 0.64, C_FRAME, 1.3); // seat/hip pad
      addRotBox(m, 0, 0.24, -0.58, 0.42, 0.68, 0.09, -0.22, C_FRAME, 1.3); // back pad
      addLine(m, [-0.30, 0.02, 0.08], [0.30, 0.02, 0.08], C_AMBER, 2.4); // lap restraint pad
      addBox(m, -0.58, -0.05, -0.22, 0.26, 1.42, 0.32, C_FRAME, 1.1); // weight stack
      addRing(m, -0.32, -0.18, 0.28, 0.16, 'x', 14, C_AMBER, 1.6); // knee pivot
      // Arm starts high/extended and curls UNDER seat (knee flexion)
      addLine(m, [-0.32, -0.18, 0.28], [0, -0.34, 0.68], C_SIGNAL, 2.2);
      addLine(m, [-0.32, -0.34, 0.68], [0.32, -0.34, 0.68], C_SIGNAL, 2.8);
      addLine(m, [0, -0.34, 0.68], [0, -0.68, 0.38], C_SIGNAL, 1.4, [4, 3]); // flexion arc
      m.dots.push([[-0.32, -0.18, 0.28], C_AMBER, 3.6]);
      return m;
    }

    if (type === 'cable-fly') {
      // Dual Adjustable Cable Crossover Station
      [-0.86, 0.86].forEach((x) => {
        addBox(m, x, -0.02, -0.18, 0.26, 1.72, 0.28, C_FRAME, 1.2);
        addLine(m, [x, 0.18, -0.04], [x * 0.42, 0.04, 0.56], C_SIGNAL, 1.7, [4, 3]); // converging cables
        m.dots.push([[x, 0.18, -0.04], C_AMBER, 3.2]);
        m.dots.push([[x * 0.42, 0.04, 0.56], C_SIGNAL, 2.8]);
      });
      addLine(m, [-0.86, 0.84, -0.18], [0.86, 0.84, -0.18], C_FRAME, 1.5); // top beam
      return m;
    }

    if (type === 'cable-high') {
      // High-Pulley Cable Configuration (Pushdown / Face Pull / Rope Crunch)
      addBox(m, 0, -0.02, -0.46, 0.42, 1.72, 0.36, C_FRAME, 1.2);
      for (let i = 0; i < 6; i++) addLine(m, [-0.15, -0.68 + i * 0.14, -0.46], [0.15, -0.68 + i * 0.14, -0.46], C_FRAME, 1.0);
      addRing(m, 0, 0.72, -0.22, 0.08, 'x', 12, C_AMBER, 1.6);
      addLine(m, [0, 0.64, -0.22], [0, 0.08, 0.24], C_FRAME, 1.4, [4, 3]); // high->down cable
      addLine(m, [0, 0.08, 0.24], [-0.18, -0.10, 0.32], C_SIGNAL, 2.6); // rope attachment
      addLine(m, [0, 0.08, 0.24], [0.18, -0.10, 0.32], C_SIGNAL, 2.6);
      m.dots.push([[0, 0.08, 0.24], C_SIGNAL, 3.0]);
      return m;
    }

    if (type === 'cable-overhead') {
      // Overhead Triceps Cable Configuration (behind user)
      addBox(m, 0, -0.02, -0.46, 0.42, 1.72, 0.36, C_FRAME, 1.2);
      addRing(m, 0, 0.56, -0.22, 0.08, 'x', 12, C_AMBER, 1.6);
      addLine(m, [0, 0.56, -0.22], [0, 0.74, 0.54], C_FRAME, 1.4, [4, 3]); // upward overhead line
      addLine(m, [-0.16, 0.74, 0.54], [0.16, 0.74, 0.54], C_SIGNAL, 2.6);
      m.dots.push([[0, 0.74, 0.54], C_SIGNAL, 3.2]);
      return m;
    }

    if (type === 'cable-low') {
      // Low-Pulley Cable Configuration (Row / Curl / Lateral Raise)
      addBox(m, 0, -0.02, -0.46, 0.42, 1.72, 0.36, C_FRAME, 1.2);
      addRing(m, 0, -0.68, -0.22, 0.08, 'x', 12, C_AMBER, 1.6);
      addLine(m, [0, -0.68, -0.22], [0, -0.18, 0.58], C_FRAME, 1.4, [4, 3]); // low->up cable
      addLine(m, [-0.20, -0.18, 0.58], [0.20, -0.18, 0.58], C_SIGNAL, 2.6);
      m.dots.push([[0, -0.18, 0.58], C_SIGNAL, 3.2]);
      return m;
    }

    if (type === 'sled') {
      addLine(m, [-0.52, fY + 0.05, -0.62], [-0.52, fY + 0.05, 0.62], C_FRAME, 1.8);
      addLine(m, [0.52, fY + 0.05, -0.62], [0.52, fY + 0.05, 0.62], C_FRAME, 1.8);
      addBox(m, 0, -0.80, 0, 0.96, 0.10, 0.96, C_FRAME, 1.3);
      addLine(m, [-0.42, -0.75, -0.42], [-0.42, 0.55, -0.42], C_SIGNAL, 2.2);
      addLine(m, [0.42, -0.75, -0.42], [0.42, 0.55, -0.42], C_SIGNAL, 2.2);
      addRing(m, 0, -0.58, 0, 0.36, 'y', 16, C_FRAME, 1.5);
      addRing(m, 0, -0.46, 0, 0.36, 'y', 16, C_SIGNAL, 1.5);
      return m;
    }

    // Default fallback: barbell / squat rack
    return buildModel('rack');
  }

  function mapEquipToModel(equipId, exId) {
    const eq = String(equipId || '');
    const ex = String(exId || '');
    // Exercise-specific configurations on shared equipment
    if (ex === 'rear-delt-fly') return 'reverse-pec-deck';
    if (ex === 'pec-fly') return 'pec-fly';
    if (ex === 'cable-fly') return 'cable-fly';
    if (ex === 'oh-tricep-cable') return 'cable-overhead';
    if (ex === 'cable-pushdown' || ex === 'face-pull' || ex === 'cable-crunch') return 'cable-high';
    if (ex === 'cable-row' || ex === 'cable-curl' || ex === 'cable-lat-raise') return 'cable-low';
    if (ex === 'leg-curl') return 'leg-curl';
    if (ex === 'leg-ext') return 'leg-ext';

    const id = eq + ' ' + ex;
    if (eq === 'custom_1798795451840' || ex === 'preacher-bench-curl') return 'preacher-bench';
    if (eq === 'custom_1798794696806' || ex === 'converging-chest-press-ex') return 'converging-chest-press';
    if (eq === 'custom_1798713716143' || ex === 'standing-calf-raise') return 'standing-calf';
    if (id.includes('standing-calf')) return 'standing-calf';
    if (id.includes('preacher')) return 'preacher-bench';
    if (id.includes('leg-press')) return 'leg-press';
    if (id.includes('v-squat')) return 'v-squat';
    if (id.includes('hip-thrust')) return 'hip-thrust';
    if (id.includes('front-pulldown') || id.includes('front-pd')) return 'pulldown';
    if (id.includes('fixed-barbell') || id.includes('skullcrusher') || id.includes('ez-curl')) return 'ez-bar';
    if (id.includes('dip-pullup') || id.includes('pullup') || id.includes('dip') || id.includes('hanging-knee')) return 'dip-pullup';
    if (id.includes('smith')) return 'smith';
    if (id.includes('lateral-raise') || id.includes('machine-lat-raise')) return 'lateral-raise';
    if (id.includes('shoulder-press')) return 'shoulder-press';
    if (id.includes('abductor')) return 'abductor';
    if (id.includes('bicep-tricep')) return 'arm-curl';
    if (id.includes('leg-curl')) return 'leg-curl';
    if (id.includes('leg-ext')) return 'leg-ext';
    if (id.includes('calf')) return 'calf';
    if (id.includes('pec-fly')) return 'pec-fly';
    if (id.includes('high-row') || id.includes('seated-row') || id.includes('db-row')) return 'row';
    if (id.includes('incline-chest') || id.includes('flat-chest') || id.includes('chest-press')) return 'chest-press';
    if (id.includes('lat-pulldown')) return 'cable';
    if (id.includes('cable-station')) return 'cable-fly';
    if (id.includes('turf-ropes') || id.includes('battle-ropes')) return 'ropes';
    if (id.includes('turf-kb')) return 'kettlebell';
    if (id.includes('sled')) return 'sled';
    if (id.includes('treadmill') || id.includes('incline-walk')) return 'treadmill';
    if (id.includes('stair')) return 'stair-climber';
    if (id.includes('bike')) return 'bike';
    if (id.includes('rower')) return 'rower';
    if (id.includes('recovery')) return 'recovery';
    if (id.includes('reformer')) return 'reformer';
    if (id.includes('squat-rack') || id.includes('back-squat') || id.includes('rdl') || id.includes('bb-row') || id.includes('ohp')) return 'rack';
    if (id.includes('dumbbell') || id.includes('bench') || id.includes('curl') || id.includes('lunge') || id.includes('split')) return 'bench';
    return 'rack';
  }

  // ---------- Interactive Canvas Controller ----------
  const instances = new Map();

  function mount(canvasId, modelType, opts = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;

    // Clean up any previous loop attached to this id
    if (instances.has(canvasId)) {
      instances.get(canvasId).destroy();
      instances.delete(canvasId);
    }

    const ctx = canvas.getContext('2d');
    const state = {
      type: modelType || 'rack',
      model: buildModel(modelType || 'rack'),
      yaw: opts.yaw !== undefined ? opts.yaw : 0.65,
      pitch: opts.pitch !== undefined ? opts.pitch : -0.36,
      dragging: false,
      lastX: 0,
      lastY: 0,
      raf: 0,
      alive: true,
      autoRotate: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };

    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(180, Math.round(rect.width || 300));
      const h = Math.max(180, Math.round(rect.height || 240));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    }

    function project([x, y, z], w, h) {
      const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
      const cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const dist = 3.8;
      const fov = Math.min(w, h) * 0.92;
      const s = fov / (dist + z2);
      return { sx: w / 2 + x1 * s, sy: h / 2 - y2 * s, z: z2, s };
    }

    function draw() {
      if (!state.alive) return;
      const { w, h } = resize();
      ctx.clearRect(0, 0, w, h);

      if (!state.dragging && state.autoRotate) {
        state.yaw += 0.0045;
      }

      // Draw wireframe lines with subtle depth-fade
      for (const [a, b, rgb, lw, dash] of state.model.lines) {
        const pa = project(a, w, h);
        const pb = project(b, w, h);
        const depth = (pa.z + pb.z) / 2;
        const isGrid = rgb === C_GRID;
        const alpha = isGrid
          ? 0.08
          : Math.max(0.28, Math.min(0.96, 0.86 - depth * 0.22));
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha.toFixed(3)})`;
        ctx.lineWidth = lw;
        ctx.lineCap = 'round';
        ctx.setLineDash(dash || []);
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Draw amber / vermilion joint dots
      for (const [p, rgb, r] of state.model.dots) {
        const pp = project(p, w, h);
        ctx.beginPath();
        ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
        ctx.arc(pp.sx, pp.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      state.raf = requestAnimationFrame(draw);
    }

    const onDown = (e) => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    };
    const onMove = (e) => {
      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.yaw += dx * 0.011;
      state.pitch = Math.max(-1.05, Math.min(0.45, state.pitch - dy * 0.009));
    };
    const onUp = () => {
      state.dragging = false;
      canvas.style.cursor = 'grab';
    };
    const onDbl = () => {
      state.yaw = 0.65;
      state.pitch = -0.36;
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    canvas.addEventListener('dblclick', onDbl);

    const api = {
      setModel(newType) {
        state.type = newType;
        state.model = buildModel(newType);
      },
      reset() {
        state.yaw = 0.65;
        state.pitch = -0.36;
      },
      destroy() {
        state.alive = false;
        cancelAnimationFrame(state.raf);
        canvas.removeEventListener('pointerdown', onDown);
        canvas.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        canvas.removeEventListener('dblclick', onDbl);
      },
    };

    instances.set(canvasId, api);
    draw();
    return api;
  }

  function renderThumb(canvas, modelType, opts = {}) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(88, Math.round(rect.width || 110));
    const h = Math.max(72, Math.round(rect.height || 86));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const model = buildModel(modelType || 'rack');
    const yaw = opts.yaw !== undefined ? opts.yaw : 0.65;
    const pitch = opts.pitch !== undefined ? opts.pitch : -0.36;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const dist = 3.8;
    const fov = Math.min(w, h) * 0.94;
    const proj = ([x, y, z]) => {
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const s = fov / (dist + z2);
      return { sx: w / 2 + x1 * s, sy: h / 2 - y2 * s, z: z2 };
    };

    for (const [a, b, rgb, lw, dash] of model.lines) {
      const pa = proj(a);
      const pb = proj(b);
      const depth = (pa.z + pb.z) / 2;
      const isGrid = rgb === C_GRID;
      const alpha = isGrid ? 0.08 : Math.max(0.32, Math.min(0.95, 0.86 - depth * 0.2));
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(0.6, lw * 0.85);
      ctx.lineCap = 'round';
      ctx.setLineDash(dash || []);
      ctx.moveTo(pa.sx, pa.sy);
      ctx.lineTo(pb.sx, pb.sy);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    for (const [p, rgb, r] of model.dots) {
      const pp = proj(p);
      ctx.beginPath();
      ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
      ctx.arc(pp.sx, pp.sy, Math.max(1.5, r * 0.72), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  window.Revo3D = { mount, renderThumb, mapEquipToModel };
})();
