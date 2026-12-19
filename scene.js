// Self-contained renderer shared by the preview and exported page.
function sculpture(shape, color, speed) {
  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const { cos, sin, PI } = Math;
  const tau = 2 * PI;
  const rgb = color
    .slice(1)
    .match(/../g)
    .map((hex) => parseInt(hex, 16));
  const radius = shape === "Knot" ? 0.32 : 0.42;
  const rows = 156,
    cols = 20;
  let yaw = 0.4,
    pitch = -0.45,
    dragging = false;
  let running =
    speed > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches;

  function path(t) {
    if (shape === "Halo")
      return [1.28 * cos(t), 1.28 * sin(t), 0.55 * sin(3 * t)];
    if (shape === "Bloom") {
      const r = 1.15 + 0.32 * cos(5 * t);
      return [r * cos(t), r * sin(t), 0.42 * sin(5 * t)];
    }
    const r = 1.12 + 0.47 * cos(3 * t);
    return [r * cos(2 * t), r * sin(2 * t), 0.68 * sin(3 * t)];
  }
  // Sweep a circular cross section along the curve's tangent.
  const mesh = Array.from({ length: rows }, (_, i) => {
    const t = (tau * i) / rows;
    const p = path(t);
    const d = path(t + 0.001).map((x, k) => x - p[k]);
    const length = Math.hypot(...d);
    const [x, y, z] = d.map((v) => v / length);
    const h = Math.hypot(x, y);
    const u = [-y / h, x / h, 0],
      v = [(-z * x) / h, (-z * y) / h, h];
    return Array.from({ length: cols }, (_, j) => {
      const a = (tau * j) / cols;
      const n = u.map((b, k) => b * cos(a) + v[k] * sin(a));
      return [p.map((b, k) => b + radius * n[k]), n];
    });
  });
  function draw() {
    const c = cos(yaw),
      s = sin(yaw),
      a = cos(pitch),
      b = sin(pitch);
    function rotate([x, y, z]) {
      const w = c * z - s * x;
      return [c * x + s * z, a * y - b * w, b * y + a * w];
    }
    const points = mesh.map((row) =>
      row.map(([p, n]) => {
        const [x, y, z] = rotate(p);
        const scale = (185 * 8) / (8 - z);
        return [400 + x * scale, 400 + y * scale, z, rotate(n)];
      }),
    );
    const faces = [];
    points.forEach((row, i) => {
      const next = points[(i + 1) % rows];
      row.forEach((p, j) => {
        const k = (j + 1) % cols;
        const quad = [p, next[j], next[k], row[k]];
        const [x, y, z] = p[3];
        if (z < -0.39) return;
        const light = Math.max(0, -0.44 * x - 0.75 * y + 0.48 * z);
        const shine = Math.pow(
          Math.max(0, -0.25 * x - 0.44 * y + 0.862 * z),
          15,
        );
        const rim = Math.pow(1 - Math.abs(z), 3);
        const fill = rgb.map((channel) =>
          Math.round(channel * (0.34 + 0.87 * light) + 135 * shine + 75 * rim),
        );
        faces.push([
          quad.reduce((sum, q) => sum + q[2], 0),
          quad,
          "rgb(" + fill.join(",") + ")",
        ]);
      });
    });
    ctx.clearRect(0, 0, 800, 800);
    faces.sort((a, b) => a[0] - b[0]);
    for (const [, quad, fill] of faces) {
      ctx.beginPath();
      for (const p of quad) ctx.lineTo(p[0], p[1]);
      ctx.closePath();
      ctx.fillStyle = ctx.strokeStyle = fill;
      ctx.lineWidth = 1.4;
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(quad[0][0], quad[0][1]);
      ctx.lineTo(quad[3][0], quad[3][1]);
      ctx.strokeStyle = "rgba(12,6,42,.52)";
      ctx.lineWidth = 2.8;
      ctx.stroke();
    }
  }
  const button = document.querySelector("#motion");
  function label() {
    button.textContent = running ? "Ⅱ  Pause" : "▷  Play";
  }
  label();
  button.hidden = !speed;
  button.onclick = () => {
    running = !running;
    label();
  };
  canvas.onpointerdown = (e) => {
    dragging = true;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onlostpointercapture = () => (dragging = false);
  canvas.onpointermove = (e) => {
    if (!dragging) return;
    yaw += e.movementX * 0.012;
    pitch += e.movementY * 0.012;
    draw();
  };
  let last = 0,
    visible = true;
  new IntersectionObserver(
    (entries) => (visible = entries[0].isIntersecting),
  ).observe(canvas);
  function frame(now) {
    if (running && visible && !dragging && now - last >= 40) {
      yaw += Math.min(now - last, 80) * speed * 0.00035;
      draw();
      last = now;
    }
    requestAnimationFrame(frame);
  }
  draw();
  requestAnimationFrame(frame);
}
