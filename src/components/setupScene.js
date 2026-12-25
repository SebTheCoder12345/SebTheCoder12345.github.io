// The 3D gaming setup in the Side-Projects section. Sizes are in decimetres.
// The screens show plain shapes only, so they say nothing about the real project.
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const M = { wall: "#4b3f8f", wood: ["#6b4630", "#38200f", "#8d6242"], body: "#1a1b21", key: "#26272f", mat: "#15161c", sun: 0.35, sunColor: "#a9b4ff", env: 0.2, leds: ["#8a4dff", "#2aa8ff"], power: 44, screen: 1.1 };
const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };
const tex = (c) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const step = (t, i) => T.MathUtils.smoothstep(t, 0.6 + i * 0.32, 1 + i * 0.32);

const BLOCKS = [[0, 0, 704, 46, "#24366b"], [36, 78, 300, 26, "#cbd1e0"], [36, 118, 220, 26, "#cbd1e0"], [36, 164, 140, 42, "#e2603c"], [388, 76, 280, 142, "#ffcf5c"], [36, 246, 198, 126, "#8fd0c5"], [253, 246, 198, 126, "#f3a9bf"], [470, 246, 198, 126, "#a5bff5"]];
const drawPage = (g, t) => {
  g.fillStyle = "#fbfbfd"; g.fillRect(0, 0, 704, 400);
  BLOCKS.forEach(([x, y, w, h, c], i) => { const k = step(t, i); if (!k) return; g.globalAlpha = k; g.fillStyle = c; g.beginPath(); g.roundRect(x, y + (1 - k) * 14, w, h, i ? 9 : 0); g.fill(); });
  g.globalAlpha = 1;
};
const LINES = [[0, 120, 0], [1, 210, 1], [2, 150, 2], [2, 260, 1], [2, 120, 3], [1, 90, 0], [1, 230, 2], [2, 180, 1], [2, 210, 3], [1, 80, 0], [0, 60, 0]], INK = ["#ff9d76", "#8fd3ff", "#b8e986", "#ffd98e"];
const drawCode = (g, t) => {
  g.fillStyle = "#12151d"; g.fillRect(0, 0, 704, 400); g.fillStyle = "#1a1e29"; g.fillRect(0, 0, 150, 400);
  for (let i = 0; i < 7; i++) { g.fillStyle = "#343b4d"; g.beginPath(); g.roundRect(24, 34 + i * 32, 60 + ((i * 29) % 45), 10, 5); g.fill(); }
  LINES.forEach(([tab, w, c], i) => { const k = step(t, i * 0.72); if (!k) return; g.fillStyle = INK[c]; g.beginPath(); g.roundRect(186 + tab * 38, 32 + i * 32, Math.max(14, w * k), 14, 7); g.fill(); if (i % 3 === 1) { g.fillStyle = "#5b6580"; g.beginPath(); g.roundRect(200 + tab * 38 + w * k, 32 + i * 32, 90 * k, 14, 7); g.fill(); } });
};

export function createSetup(stage) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; /* nothing on the desk moves: draw the shadows once */ renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.toneMapping = T.NeutralToneMapping;
  stage.appendChild(renderer.domElement);
  const scene = new T.Scene(), random = rng(11), pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = M.env;
  const [LA, LB] = M.leds;
  const mat = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.55, ...o });
  const glow = (color) => new T.MeshBasicMaterial({ color, toneMapped: false });
  const add = (geo, m, parent = scene, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.castShadow = o.receiveShadow = !m.isMeshBasicMaterial; o.position.set(x, y, z); parent.add(o); return o; };
  const box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, r);
  const group = (x, z, turn = 0) => { const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = turn; scene.add(g); return g; };
  const light = (c, p, x, y, z, reach = 12, parent = scene) => { const l = new T.PointLight(c, p, reach, 1.7); l.position.set(x, y, z); parent.add(l); };
  const body = mat(M.body, { roughness: 0.42 }), dark = mat("#101116");

  // Desk and wall
  const [base, deep, pale] = M.wood;
  const wood = tex(canvas(2048, 1024, (g, w, h) => {
    for (let p = 0; p < 4; p++) {
      const y0 = p * 256; g.save(); g.beginPath(); g.rect(0, y0, w, 256); g.clip(); g.fillStyle = base; g.fillRect(0, y0, w, 256);
      const off = random() * 900, bend = 3 + random() * 8;
      for (let i = 0; i < 190; i++) { const y = y0 - 30 + random() * 316; g.strokeStyle = random() > 0.35 ? deep : pale; g.globalAlpha = 0.03 + random() * 0.1; g.lineWidth = 0.6 + random() * random() * 5; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + bend * Math.sin((x + off) / 310) + 5 * Math.sin((x + off) / 97 + y / 60)); g.stroke(); }
      g.restore();
    }
  }));
  wood.wrapS = wood.wrapT = T.MirroredRepeatWrapping; wood.repeat.set(2.4, 1.55);
  const top = add(new T.PlaneGeometry(50, 17), new T.MeshStandardMaterial({ map: wood, roughness: 0.85 }), scene, 0, 0, 5.1); top.rotation.x = -Math.PI / 2; top.castShadow = false;
  add(new T.PlaneGeometry(70, 34), mat(M.wall, { roughness: 0.95 }), scene, 0, 12, -3.4).castShadow = false;

  // Two monitors, turned a little toward each other
  const screens = [[-2.22, 0.17, drawCode], [2.22, -0.17, drawPage]].map(([x, turn, draw]) => {
    const g = group(x, -0.9, turn), W = 4.3, H = 2.46, y = 2.3;
    add(box(W, H, 0.12, 0.05), body, g, 0, y, 0); add(box(W - 0.05, H - 0.05, 0.03, 0.012), dark, g, 0, y, 0.057);
    add(box(0.42, 1.9, 0.14, 0.05), body, g, 0, 1.05, -0.2); add(box(1.7, 0.08, 1.1, 0.035), body, g, 0, 0.05, -0.05);
    const c = canvas(704, 400, (k) => draw(k, 0)), t = tex(c);
    const s = new T.Mesh(new T.PlaneGeometry(W - 0.16, H - 0.16), new T.MeshBasicMaterial({ map: t, color: new T.Color(M.screen, M.screen, M.screen), toneMapped: false })); s.position.set(0, y, 0.0745); g.add(s);
    light(draw === drawPage ? "#eef2ff" : "#7f9cff", 5, 0, y - 0.3, 1.3, 7, g);
    return (time) => { draw(c.getContext("2d"), time); t.needsUpdate = true; };
  });
  // Light strip behind them
  light(LA, M.power, -2.4, 2.6, -2.5, 11); light(LB, M.power * 0.8, 2.7, 2.6, -2.5, 11); light(LA, M.power * 0.3, 0, 0.5, -2.6, 7);

  // Mat, keyboard, mouse
  add(box(7.4, 0.04, 2.9, 0.018), mat(M.mat, { roughness: 0.95 }), scene, 0.2, 0.02, 2.05);
  const kb = group(-0.65, 2.05, 0.03); add(box(4, 0.2, 1.42, 0.07), body, kb, 0, 0.15, 0);
  const strip = tex(canvas(512, 16, (g, w, h) => { const l = g.createLinearGradient(0, 0, w, 0); l.addColorStop(0, LA); l.addColorStop(0.55, LB); l.addColorStop(1, "#ff5fa8"); g.fillStyle = l; g.fillRect(0, 0, w, h); }));
  const under = add(new T.PlaneGeometry(3.8, 1.23), new T.MeshBasicMaterial({ map: strip, toneMapped: false }), kb, 0, 0.253, 0); under.rotation.x = -Math.PI / 2;
  const keys = [], P = 0.25;
  [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75], [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25]].forEach((row, r) => { let x = -1.875; for (const w of row) { keys.push([x + (w * P) / 2, r, w]); x += w * P; } });
  const cap = mat(M.key, { roughness: 0.5 }), hot = mat("#d9512f", { roughness: 0.5 });
  for (const [x, r, w] of keys) add(box(w * P - 0.045, 0.12, P - 0.045, 0.03), (r === 0 && x < -1.7) || (r === 2 && w === 2.25) ? hot : cap, kb, x, 0.315, -0.5 + r * P);
  light(LB, 1.6, 0, 0.3, 1.1, 3, kb);
  const mouse = group(2.55, 2.1, -0.12), shell = add(new T.SphereGeometry(1, 40, 28), body, mouse, 0, 0.1, 0); shell.scale.set(0.34, 0.24, 0.58);
  const ring = add(new T.TorusGeometry(1, 0.05, 10, 60), glow(LB), mouse, 0, 0.085, 0); ring.rotation.x = Math.PI / 2; ring.scale.set(0.345, 0.585, 0.5);
  add(box(0.055, 0.07, 0.2, 0.025), mat("#d9512f"), mouse, 0, 0.3, -0.27).rotation.x = -0.25; add(box(0.012, 0.02, 0.3, 0.004), dark, mouse, 0, 0.255, -0.4).rotation.x = -0.4;

  // Tower: three fans at the front, glass at the side
  const pc = group(5.95, -0.9, -0.1); add(box(1.9, 4, 3.5, 0.07), body, pc, 0, 2.06, 0); add(box(1.62, 3.72, 0.04, 0.015), dark, pc, 0, 2.06, 1.75);
  const fan = tex(canvas(256, 256, (g) => {
    g.translate(128, 128); g.fillStyle = "#0b0c11"; g.beginPath(); g.arc(0, 0, 127, 0, 7); g.fill();
    for (let i = 0; i < 9; i++) { g.rotate((Math.PI * 2) / 9); const l = g.createLinearGradient(0, 0, 0, -100); l.addColorStop(0, "#1b1d27"); l.addColorStop(1, LA); g.globalAlpha = 0.6; g.fillStyle = l; g.beginPath(); g.moveTo(-9, -20); g.quadraticCurveTo(-52, -70, -12, -100); g.quadraticCurveTo(22, -96, 30, -86); g.quadraticCurveTo(0, -56, 11, -20); g.fill(); }
    g.globalAlpha = 1; const r = g.createLinearGradient(-110, -110, 110, 110); r.addColorStop(0, LA); r.addColorStop(1, LB); g.strokeStyle = r; g.lineWidth = 13; g.beginPath(); g.arc(0, 0, 114, 0, 7); g.stroke(); g.fillStyle = "#20222d"; g.beginPath(); g.arc(0, 0, 27, 0, 7); g.fill();
  }));
  for (let i = 0; i < 3; i++) add(new T.CircleGeometry(0.56, 48), new T.MeshBasicMaterial({ map: fan, transparent: true, toneMapped: false }), pc, 0, 0.88 + i * 1.18, 1.775);
  const inside = tex(canvas(350, 400, (g, w, h) => {
    g.fillStyle = "#0d0f16"; g.fillRect(0, 0, w, h); const l = g.createRadialGradient(130, 130, 10, 130, 130, 260); l.addColorStop(0, LB); l.addColorStop(1, "transparent"); g.globalAlpha = 0.45; g.fillStyle = l; g.fillRect(0, 0, w, h); g.globalAlpha = 1;
    g.fillStyle = "#1c202c"; g.fillRect(36, 36, 210, 250); g.fillStyle = "#2e3445"; g.fillRect(26, 210, 270, 62); g.fillStyle = LA; g.fillRect(40, 236, 230, 8); g.strokeStyle = LB; g.lineWidth = 9; g.beginPath(); g.arc(130, 120, 40, 0, 7); g.stroke(); g.fillStyle = "#171a24"; g.fillRect(0, 325, w, 75);
  }));
  const glass = add(new T.PlaneGeometry(3.2, 3.7), new T.MeshBasicMaterial({ map: inside, toneMapped: false }), pc, -0.957, 2.06, 0); glass.rotation.y = -Math.PI / 2;
  light(LA, 5, 0, 2, 3, 6, pc);

  // Headset on its stand
  const hs = group(-5.4, 0.45, 0.45); add(new T.CylinderGeometry(0.62, 0.66, 0.1, 40), body, hs, 0, 0.05, 0); add(new T.CylinderGeometry(0.06, 0.06, 2.1, 16), body, hs, 0, 1.1, 0); add(box(0.55, 0.12, 0.34, 0.05), body, hs, 0, 2.14, 0);
  const band = add(new T.TorusGeometry(0.78, 0.075, 16, 48, Math.PI), mat("#2c2e39"), hs, 0, 1.5, 0); band.scale.set(1, 0.95, 1.7);
  for (const s of [-1, 1]) { const c = add(new T.CylinderGeometry(0.42, 0.42, 0.24, 40), body, hs, s * 0.8, 1.32, 0); c.rotation.z = Math.PI / 2; const pad = add(new T.TorusGeometry(0.31, 0.11, 14, 36), dark, hs, s * 0.65, 1.32, 0); pad.rotation.y = Math.PI / 2; const r = add(new T.TorusGeometry(0.3, 0.022, 10, 40), glow(LA), hs, s * 0.925, 1.32, 0); r.rotation.y = Math.PI / 2; }

  // Coffee and tennis ball
  const cup = group(4.55, 1.55, -0.6), china = mat("#d9512f", { roughness: 0.3, side: T.DoubleSide });
  add(new T.LatheGeometry([[0, 0], [0.34, 0], [0.4, 0.05], [0.42, 0.4], [0.42, 0.92], [0.385, 0.94], [0.37, 0.9], [0.37, 0.3]].map(([x, y]) => new T.Vector2(x, y)), 48), china, cup);
  add(new T.TorusGeometry(0.24, 0.055, 14, 32, Math.PI * 1.15), china, cup, 0.4, 0.5, 0).rotation.z = -Math.PI * 0.575;
  add(new T.CircleGeometry(0.372, 40), mat("#2a1408", { roughness: 0.18 }), cup, 0, 0.78, 0).rotation.x = -Math.PI / 2;
  const R = 0.33, ball = group(-4.35, 2.35);
  class Seam extends T.Curve { getPoint(t, v = new T.Vector3()) { const a = 0.75 * R, b = 0.25 * R, q = t * Math.PI * 2; return v.set(a * Math.cos(q) + b * Math.cos(3 * q), a * Math.sin(q) - b * Math.sin(3 * q), 2 * Math.sqrt(a * b) * Math.sin(2 * q)); } }
  const felt = new T.CanvasTexture(canvas(512, 256, (g, w, h) => { g.fillStyle = "#777"; g.fillRect(0, 0, w, h); for (let i = 0; i < 22000; i++) { const v = random() * 255; g.fillStyle = `rgba(${v},${v},${v},.35)`; g.fillRect(random() * w, random() * h, 1 + random() * 3, 1); } }));
  add(new T.SphereGeometry(R, 48, 32), mat("#c6d838", { roughness: 1, bumpMap: felt, bumpScale: 1.6 }), ball, 0, R, 0);
  add(new T.TubeGeometry(new Seam(), 140, 0.012, 8, true), mat("#f6f6ee"), ball, 0, R, 0).rotation.set(0.5, 0.7, 0.3);

  const sun = new T.DirectionalLight(M.sunColor, M.sun); sun.position.set(-5, 11, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 8, bottom: -8, near: 1, far: 30 }); sun.shadow.radius = 6; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; scene.add(sun);

  const cam = new T.PerspectiveCamera(24, 1, 0.1, 80), look = new T.Vector2(), now = new T.Vector2(), AT = [0.6, 1.75, 0], EYE = [0.6, 5.4, 18];
  let dirty = true, t = 0, last = 0, seen = false, prepared = false;
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    const phone = w < 600; renderer.setSize(w, h, false); cam.aspect = w / h;
    const need = phone ? 14.9 : 13 / 0.655; // the setup fills the phone, or the right two thirds of a wide box
    cam.fov = 2 * T.MathUtils.radToDeg(Math.atan(need / cam.aspect / 2 / Math.hypot(EYE[2], EYE[1] - AT[1])));
    if (phone) cam.clearViewOffset(); else cam.setViewOffset(w, h, -w * 0.148, -h * 0.13, w, h);
    cam.updateProjectionMatrix(); dirty = true;
  }
  const panel = stage.parentElement, leave = () => look.set(0, 0);
  const move = (e) => { if (e.pointerType !== "mouse" || still) return; const r = stage.getBoundingClientRect(); look.set((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5); };
  panel.addEventListener("pointermove", move); panel.addEventListener("pointerleave", leave);
  function frame(ms) {
    const dt = Math.min(0.05, (ms - last) / 1000); last = ms;
    if (seen && t < 4) { t = still ? 9 : t + dt; screens.forEach((s) => s(t)); dirty = true; }
    if (now.distanceTo(look) > 0.001) { now.lerp(look, 1 - Math.exp(-4 * dt)); dirty = true; }
    if (!dirty || !prepared) return; dirty = false;
    cam.position.set(EYE[0] + now.x * 3, EYE[1] - now.y * 1.2, EYE[2]); cam.lookAt(...AT); renderer.render(scene, cam);
  }
  // The graphics card prepares everything in the background; drawing starts after that
  size();
  const ready = renderer.compileAsync(scene, cam).then(() => { prepared = dirty = true; frame(last); });
  const io = new IntersectionObserver(([e]) => { if (e.intersectionRatio > 0.4) seen = true; dirty = true; renderer.setAnimationLoop(e.isIntersecting ? frame : null); }, { threshold: [0, 0.45] }); io.observe(stage);
  const ro = new ResizeObserver(() => { size(); frame(last); }); ro.observe(stage);
  const dispose = () => { io.disconnect(); ro.disconnect(); panel.removeEventListener("pointermove", move); panel.removeEventListener("pointerleave", leave); renderer.setAnimationLoop(null);
    scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
    pm.dispose(); renderer.dispose(); renderer.domElement.remove();
  };
  return Object.assign(dispose, { ready });
}
