// The 3D bookshelf: a slim board, the books and a tennis ball.
// Bookshelf.jsx loads this file only when the Books section is about to be seen.
import {
  BoxGeometry, BufferGeometry, CanvasTexture, Curve, DirectionalLight, DoubleSide, Group, MathUtils, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, NeutralToneMapping, PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry,
  PMREMGenerator, Raycaster, RepeatWrapping, Scene, SphereGeometry, SRGBColorSpace, TubeGeometry, Vector2, Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const { smootherstep, lerp, damp, degToRad } = MathUtils;

// Sizes are in decimetres: a 21 cm book is 2.1 high.
const DEPTH = 1.75; // shelf, front to back
const PLANK = 0.09; // shelf thickness
const BALL = 0.33; // ball radius
const PX = 690; // cover pixels per decimetre
const FOV = 22;
const FACING = -Math.PI / 2 + 0.26; // the picked book's angle: cover to the front, a bit of spine showing
const FONT = "Sora, system-ui, sans-serif";

function canvas(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), c.width, c.height);
  return c;
}

function texture(source, color = true) {
  const t = new CanvasTexture(source);
  if (color) t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Same "random" numbers every time, so the wood grain never changes between visits.
function randomizer(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

function largestFont(g, lines, size, maxWidth) {
  do g.font = `700 ${size}px ${FONT}`;
  while (Math.max(...lines.map((l) => g.measureText(l).width)) > maxWidth && --size > 8);
  return size;
}

function shadeHinge(g, w, h) {
  const l = g.createLinearGradient(0, 0, w * 0.06, 0);
  l.addColorStop(0, "rgba(0,0,0,0)");
  l.addColorStop(0.6, "rgba(0,0,0,.14)");
  l.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = l;
  g.fillRect(0, 0, w * 0.06, h);
}

// Shown until the real cover has loaded, or instead of it if it can't be loaded.
function plainCover(b) {
  return canvas(b.width * PX, b.height * PX, (g, w, h) => {
    g.fillStyle = b.color;
    g.fillRect(0, 0, w, h);
    g.fillStyle = b.ink;
    const words = b.title.split(" ");
    const size = largestFont(g, words, 120, w * 0.77);
    words.forEach((word, i) => g.fillText(word, w * 0.12, h * 0.07 + size * (i + 1) * 1.1));
    shadeHinge(g, w, h);
  });
}

function photoCover(b, img) {
  return canvas(b.width * PX, b.height * PX, (g, w, h) => {
    g.imageSmoothingQuality = "high";
    g.drawImage(img, 0, 0, w, h);
    shadeHinge(g, w, h);
  });
}

function spine(b) {
  return canvas(b.thickness * PX, b.height * PX, (g, w, h) => {
    g.fillStyle = b.color;
    g.fillRect(0, 0, w, h);
    g.fillStyle = b.ink;
    g.translate(w / 2, h / 2);
    g.rotate(Math.PI / 2);
    g.textAlign = "center";
    g.textBaseline = "middle";
    const lines = b.spine || [b.title];
    const size = largestFont(g, lines, Math.round(w * (lines.length > 1 ? 0.34 : 0.5)), h * 0.84);
    lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.15));
  });
}

// The line on a tennis ball
class Seam extends Curve {
  getPoint(t, v = new Vector3()) {
    const a = 0.75 * BALL, b = 0.25 * BALL, q = t * Math.PI * 2;
    return v.set(
      a * Math.cos(q) + b * Math.cos(3 * q),
      a * Math.sin(q) - b * Math.sin(3 * q),
      2 * Math.sqrt(a * b) * Math.sin(2 * q)
    );
  }
}

// Draws the shelf inside `stage`. Calls onPick(index) when a book on the shelf is clicked.
// Returns { show(index), dispose() }. Throws if the browser has no WebGL.
export function createShelf(stage, bookData, startAt, onPick) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.toneMapping = NeutralToneMapping;
  Object.assign(renderer.domElement.style, { display: "block", width: "100%", height: "100%" });
  renderer.domElement.setAttribute("aria-hidden", "true"); // the text and arrows next to it say the same
  stage.appendChild(renderer.domElement);

  let disposed = false;
  let dirty = true; // something changed, so the picture has to be redrawn
  let current = startAt;

  const scene = new Scene();
  const room = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.55;
  room.dispose();
  pmrem.dispose();

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 50);
  const sun = new DirectionalLight("#fff3e0", 2.1);
  sun.position.set(-3, 5.5, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 });
  sun.shadow.radius = 7;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  const solid = (geometry, material, parent = scene) => {
    const m = new Mesh(geometry, material);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // ── Shelf ──
  const random = randomizer(7);
  const wood = texture(canvas(2048, 256, (g, w, h) => {
    g.fillStyle = "#d9c7ab";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const y = random() * h, phase = random() * 7;
      g.strokeStyle = random() > 0.4
        ? `rgba(134,102,66,${0.03 + random() * 0.12})`
        : `rgba(255,246,228,${0.05 + random() * 0.14})`;
      g.lineWidth = 0.5 + random() * random() * 5;
      g.beginPath();
      for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 5 * Math.sin(x / 380 + phase));
      g.stroke();
    }
  }));
  const board = solid(new BufferGeometry(), new MeshStandardMaterial({ map: wood, roughness: 0.6 }));
  board.position.y = -PLANK / 2;

  // Soft shadow under the board
  const under = new Mesh(
    new PlaneGeometry(1, 0.7),
    new MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      map: texture(canvas(512, 128, (g, w, h) => {
        g.setTransform(w / 2, 0, 0, h, w / 2, 0);
        const r = g.createRadialGradient(0, 0, 0, 0, 0, 1);
        r.addColorStop(0, "rgba(0,0,0,.42)");
        r.addColorStop(0.5, "rgba(0,0,0,.16)");
        r.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = r;
        g.fillRect(-1, 0, 2, 1);
      })),
    })
  );
  under.position.y = -PLANK - 0.35;
  scene.add(under);

  // ── Books ──
  const cloth = texture(canvas(256, 256, (g, w, h) => {
    for (let y = 0; y < h; y += 2)
      for (let x = 0; x < w; x += 2) {
        const v = 112 + (((x + y) / 2) % 2) * 24 + random() * 30;
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x, y, 2, 2);
      }
  }), false);
  cloth.wrapS = cloth.wrapT = RepeatWrapping;
  cloth.repeat.set(3, 4);
  const paper = new MeshStandardMaterial({
    roughness: 0.95,
    map: texture(canvas(256, 64, (g, w, h) => {
      g.fillStyle = "#f3ecdc";
      g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 2) {
        g.fillStyle = `rgba(110,84,46,${random() * 0.22})`;
        g.fillRect(x, 0, 1, h);
      }
    })),
  });

  const books = bookData.map((data, index) => {
    const b = { ...data, index };
    const { width: d, height: h, thickness: t } = b;
    const group = new Group();
    const card = 0.026, curve = 0.04;
    const bound = (options) => new MeshStandardMaterial({ roughness: 0.78, bumpMap: cloth, bumpScale: 0.2, ...options });
    const plain = bound({ color: b.color });
    const front = bound({ map: texture(plainCover(b)) });
    const side = new BoxGeometry(card, h, d);
    solid(side, [front, plain, plain, plain, plain, plain], group).position.set(t / 2 - card / 2, h / 2, 0);
    solid(side, plain, group).position.set(-t / 2 + card / 2, h / 2, 0);
    solid(new BoxGeometry(t - card * 2, h - 0.06, d - 0.05), paper, group).position.set(0, h / 2, 0.005);
    const back = new PlaneGeometry(t, h, 16, 1);
    const points = back.attributes.position;
    for (let i = 0; i < points.count; i++) points.setZ(i, curve * (1 - (points.getX(i) / (t / 2)) ** 2));
    back.computeVertexNormals();
    solid(back, bound({ map: texture(spine(b)), side: DoubleSide }), group).position.set(0, h / 2, d / 2);
    group.traverse((o) => (o.userData.book = b));
    scene.add(group);

    if (b.cover) {
      const img = new Image();
      img.src = b.cover;
      img.decode().then(() => {
        if (disposed) return;
        front.map.dispose();
        front.map = texture(photoCover(b, img));
        dirty = true;
      }, () => {});
    }
    // progress: 0 on the shelf, 1 out with its cover showing
    return Object.assign(b, { group, progress: index === startAt ? 1 : 0, hover: 0, spin: 0, x: null });
  });

  // ── Tennis ball ──
  const ball = new Group();
  const felt = texture(canvas(512, 256, (g, w, h) => {
    g.fillStyle = "#777";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) {
      const v = random() * 255;
      g.fillStyle = `rgba(${v},${v},${v},.35)`;
      g.fillRect(random() * w, random() * h, 1 + random() * 3, 1);
    }
  }), false);
  solid(new SphereGeometry(BALL, 64, 48), new MeshStandardMaterial({ color: "#c6d838", roughness: 1, bumpMap: felt, bumpScale: 1.6 }), ball);
  solid(new TubeGeometry(new Seam(), 160, 0.012, 8, true), new MeshStandardMaterial({ color: "#f6f6ee", roughness: 0.9 }), ball);
  ball.rotation.set(0.5, 0.7, 0.3);
  ball.position.set(0, BALL, 0.25);
  ball.traverse((o) => (o.userData.ball = true));
  scene.add(ball);
  let ballSpeed = 0;

  // ── Size ──
  let startX = 0, showX = 0, distance = 10;
  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const phone = w < 420;
    const length = phone ? 3.6 : 4.3;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const viewHeight = Math.max(3.1, (length + (phone ? 0.3 : 0.5)) / camera.aspect);
    distance = viewHeight / (2 * Math.tan(degToRad(FOV / 2))) + DEPTH / 2;
    board.geometry.dispose();
    board.geometry = new RoundedBoxGeometry(length, PLANK, DEPTH, 3, 0.018);
    under.scale.x = length * 1.05;
    startX = -length / 2 + (phone ? 0.16 : 0.3);
    showX = length / 2 - (phone ? 0.84 : 1);
    ball.position.x = phone ? -0.42 : -0.5;
    dirty = true;
  }
  layout();

  // ── Mouse and touch ──
  const ray = new Raycaster(), pointer = new Vector2(), look = new Vector2();
  const targets = [...books.map((b) => b.group), ball];
  let hovered = null, press = null;
  function bookAt(e) {
    const r = stage.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(targets, true)[0]?.object.userData ?? {};
  }
  const listeners = {
    pointermove(e) {
      if (press) {
        press.moved += Math.abs(e.clientX - press.x);
        if (press.turning) press.turning.spin += (e.clientX - press.x) * 0.012;
        press.x = e.clientX;
        return;
      }
      if (e.pointerType !== "mouse") return;
      const hit = bookAt(e);
      hovered = hit.book ?? null;
      look.copy(pointer);
      stage.style.cursor = hit.book === books[current] ? "grab" : hit.book || hit.ball ? "pointer" : "";
    },
    pointerdown(e) {
      if (e.button) return;
      const hit = bookAt(e);
      press = { ...hit, x: e.clientX, moved: 0, turning: hit.book === books[current] ? hit.book : null };
      if (press.turning) stage.setPointerCapture(e.pointerId);
    },
    pointerup() {
      if (press && press.moved < 6) {
        if (press.ball && !reduced) ballSpeed = 3.4;
        else if (press.book && press.book !== books[current]) onPick(press.book.index);
      }
      press = null;
    },
    pointercancel() {
      press = null;
    },
    pointerleave() {
      hovered = null;
      look.set(0, 0);
      if (!press?.turning) press = null;
    },
  };
  for (const [type, fn] of Object.entries(listeners)) stage.addEventListener(type, fn);

  // ── Movement ──
  function move(dt) {
    const picked = books[current];
    const waiting = books.some((b) => b !== picked && b.progress > 0.3); // let the last book leave first
    let x = startX;
    for (const b of books) {
      // The books left on the shelf close up, so there is never a hole in the row
      const slot = x + b.thickness / 2;
      b.x = b.x === null || reduced ? slot : damp(b.x, slot, 9, dt);
      if (b !== picked || b.progress < 0.34) x += b.thickness + 0.02;

      if (reduced) b.progress = b === picked ? 1 : 0;
      else if (b !== picked) b.progress = Math.max(0, b.progress - dt / 0.8);
      else if (!waiting) b.progress = Math.min(1, b.progress + dt / 1.1);
      b.hover = damp(b.hover, hovered === b && b.progress === 0 ? 1 : 0, 12, dt);
      if (press?.turning !== b) b.spin = damp(b.spin, 0, 5, dt);

      const out = smootherstep(b.progress, 0, 0.36);
      const across = smootherstep(b.progress, 0.28, 0.82);
      const back = smootherstep(b.progress, 0.74, 1);
      b.group.position.set(
        lerp(b.x, showX, across),
        0.06 * out * (1 - back),
        lerp(0.6 - b.width / 2 + out * 1.5, 0.05, back) + b.hover * 0.16
      );
      b.group.rotation.y = FACING * across + b.spin;
    }
    if (ballSpeed || ball.position.y > BALL) {
      ballSpeed -= 9.8 * dt;
      ball.position.y += ballSpeed * dt;
      ball.rotation.x += dt * 3;
      ball.rotation.z -= dt * 2;
      if (ball.position.y <= BALL) {
        ball.position.y = BALL;
        ballSpeed = Math.abs(ballSpeed) > 0.7 ? Math.abs(ballSpeed) * 0.68 : 0;
      }
    }
    camera.position.set(
      reduced ? 0 : damp(camera.position.x, look.x * 0.4, 4, dt),
      reduced ? 1.75 : damp(camera.position.y, 1.75 + look.y * 0.15, 4, dt),
      distance
    );
    camera.lookAt(0, 1, 0);
  }
  camera.position.y = 1.75;

  // Redraw only while something moves, and only while the shelf is on screen
  const snapshot = () =>
    [camera.position, ball.position, ...books.map((b) => b.group.position)].flatMap((p) => [p.x, p.y, p.z])
      .concat(books.map((b) => b.group.rotation.y));
  let before = [], last = 0;
  function frame(now) {
    const dt = MathUtils.clamp((now - last) / 1000, 0, 0.05);
    last = now;
    move(dt);
    const after = snapshot();
    if (dirty || after.some((v, i) => !(Math.abs(v - before[i]) < 1e-5))) {
      renderer.render(scene, camera);
      before = after;
      dirty = false;
    }
  }
  const visibility = new IntersectionObserver(([entry]) => {
    dirty = true;
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  visibility.observe(stage);
  // Resizing empties the canvas, so redraw at once instead of flashing blank until the next frame
  const resizes = new ResizeObserver(() => {
    layout();
    move(0);
    renderer.render(scene, camera);
  });
  resizes.observe(stage);
  renderer.domElement.addEventListener("webglcontextrestored", () => (dirty = true));

  return {
    show(index) {
      current = index;
      books[index].spin = 0;
    },
    dispose() {
      disposed = true;
      renderer.setAnimationLoop(null);
      visibility.disconnect();
      resizes.disconnect();
      for (const [type, fn] of Object.entries(listeners)) stage.removeEventListener(type, fn);
      scene.traverse((o) => {
        o.geometry?.dispose();
        for (const m of [o.material].flat()) {
          m?.map?.dispose();
          m?.bumpMap?.dispose();
          m?.dispose();
        }
      });
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
