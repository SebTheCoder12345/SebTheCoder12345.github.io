import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import SITE from "../content.js";

// A steaming mug that turns slowly from side to side and follows the mouse.
const EYE = [0, 3.2, 14.6], HIGH = 6.2, WIDE = 5.6, R = 1.55, FLOOR = -2.05;
const canvas = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
const texture = (c) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const mat = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.22, ...o });
const points = (list) => list.map(([x, y]) => new T.Vector2(x, y));

function buildMug(scene) {
  const mug = new T.Group(); scene.add(mug);
  const add = (geometry, material, y = 0) => { const o = new T.Mesh(geometry, material); o.castShadow = o.receiveShadow = true; o.position.y = y; mug.add(o); return o; };
  const clay = mat("#fffaf3", { side: T.DoubleSide });

  // The words go around the outside
  const [hello, name, line] = SITE.mug, c = canvas(2048, 778), print = texture(c);
  const write = () => {
    const g = c.getContext("2d"); g.fillStyle = "#fffaf3"; g.fillRect(0, 0, c.width, c.height); g.textAlign = "center";
    [[hello, 330, "800 150px Sora", "#c8431f"], [name, 430, "800 66px Sora", "#2a160c"], [line, 510, "600 30px Sora", "#2a160c"]].forEach(([words, y, font, color]) => { g.font = font; g.fillStyle = color; g.fillText(words, 1024, y); });
    print.needsUpdate = true;
  };
  write();
  Promise.all(["800 90px Sora", "600 40px Sora"].map((f) => document.fonts.load(f))).then(write, () => {});
  add(new T.CylinderGeometry(R, R, 3.6, 128, 1, true), mat("#fff", { map: print }), -0.06).rotation.y = Math.PI;

  // Bottom, orange inside, handle, coffee
  add(new T.LatheGeometry(points([[0, -2.02], [1.36, -2.02], [1.47, -1.99], [R, -1.86]]), 96), clay);
  add(new T.LatheGeometry(points([[R, 1.74], [1.54, 1.81], [1.49, 1.84], [1.43, 1.81], [1.41, 1.72], [1.41, 0]]), 96), mat("#c8431f", { side: T.DoubleSide }));
  const handle = [[1.5, 1.1], [2.1, 1.2], [2.55, 0.75], [2.55, -0.45], [2.15, -1.05], [1.5, -1.12]].map(([x, y]) => new T.Vector3(x, y, 0));
  add(new T.TubeGeometry(new T.CatmullRomCurve3(handle), 80, 0.19, 20), clay);
  add(new T.CircleGeometry(1.41, 64), mat("#3a1c0c"), 1.38).rotation.x = -Math.PI / 2;

  // Steam
  const s = canvas(128, 128), g = s.getContext("2d"), soft = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  soft.addColorStop(0, "rgba(255,255,255,.55)"); soft.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = soft; g.fillRect(0, 0, 128, 128);
  const steam = texture(s), puffs = Array.from({ length: 9 }, () => { const o = new T.Sprite(new T.SpriteMaterial({ map: steam, transparent: true, depthWrite: false })); scene.add(o); return o; });

  return (time, mouseX) => {
    mug.rotation.y = -0.1 + Math.sin(time * 0.45) * 0.3 + mouseX * 1.6;
    puffs.forEach((o, i) => { const q = (time * 0.22 + i / 9) % 1; o.position.set(Math.sin(q * 5 + i * 2) * 0.35, 1.5 + q * 1.5, 0); o.scale.setScalar(0.6 + q * 1.1); o.material.opacity = Math.sin(q * Math.PI) * 0.6; });
  };
}

export function createMug(stage) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.toneMapping = T.NeutralToneMapping;
  stage.appendChild(renderer.domElement);
  const scene = new T.Scene(), pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.62;
  const sun = new T.DirectionalLight("#fff3e2", 2.5); sun.position.set(-4, 8, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 24 }); sun.shadow.radius = 8; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; scene.add(sun);
  const floor = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: 0.3 })); floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR; floor.receiveShadow = true; scene.add(floor);
  const move = buildMug(scene);

  // On a laptop the mug stands right of the text; on a phone it is centred above it
  const camera = new T.PerspectiveCamera(26, 1, 0.1, 80); camera.position.set(...EYE); camera.lookAt(0, 0, 0);
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    const phone = w < 600; renderer.setSize(w, h, false); camera.aspect = w / h;
    const need = Math.max(HIGH, WIDE / camera.aspect / (phone ? 1 : 0.46));
    camera.fov = 2 * T.MathUtils.radToDeg(Math.atan(need / 2 / Math.hypot(...EYE)));
    if (phone) camera.clearViewOffset(); else camera.setViewOffset(w, h, -w * 0.245, 0, w, h);
    camera.updateProjectionMatrix();
  };
  resize();

  const panel = stage.parentElement; let target = 0, mouse = 0, time = 0, last = 0, prepared = false;
  const follow = (e) => { if (e.pointerType !== "mouse" || still) return; const b = panel.getBoundingClientRect(); target = (e.clientX - b.left) / b.width - 0.5; };
  const leave = () => { target = 0; };
  panel.addEventListener("pointermove", follow); panel.addEventListener("pointerleave", leave);
  const frame = (ms) => { if (!prepared) return; const dt = Math.min(0.05, (ms - last) / 1000); last = ms; if (!still) time += dt; mouse += (target - mouse) * (1 - Math.exp(-5 * dt)); move(time, mouse); renderer.render(scene, camera); };
  // The graphics card prepares everything in the background; drawing starts after that
  const ready = renderer.compileAsync(scene, camera).then(() => { prepared = true; frame(last); });
  const visible = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null)); visible.observe(stage);
  const sized = new ResizeObserver(resize); sized.observe(stage);

  const dispose = () => {
    visible.disconnect(); sized.disconnect(); renderer.setAnimationLoop(null);
    panel.removeEventListener("pointermove", follow); panel.removeEventListener("pointerleave", leave);
    scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
    pm.dispose(); renderer.dispose(); renderer.domElement.remove();
  };
  return Object.assign(dispose, { ready });
}
