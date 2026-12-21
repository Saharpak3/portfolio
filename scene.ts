import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Wireframe "websites" drawn on canvas and used as textures          */
/* ------------------------------------------------------------------ */

type Kind = "bone" | "dim" | "line" | "ember" | "gold";
type Block = { x: number; y: number; w: number; h: number; k: Kind };
const b = (x: number, y: number, w: number, h: number, k: Kind): Block => ({ x, y, w, h, k });

const layouts: Record<string, Block[]> = {
  landing: [
    b(0.04, 0.05, 0.12, 0.04, "bone"),
    b(0.6, 0.058, 0.07, 0.022, "dim"),
    b(0.7, 0.058, 0.07, 0.022, "dim"),
    b(0.84, 0.04, 0.12, 0.06, "ember"),
    b(0.04, 0.2, 0.5, 0.085, "bone"),
    b(0.04, 0.31, 0.36, 0.085, "bone"),
    b(0.04, 0.45, 0.42, 0.026, "dim"),
    b(0.04, 0.5, 0.33, 0.026, "dim"),
    b(0.04, 0.6, 0.17, 0.08, "ember"),
    b(0.23, 0.6, 0.15, 0.08, "line"),
    b(0.6, 0.17, 0.36, 0.52, "gold"),
    b(0.04, 0.78, 0.29, 0.17, "line"),
    b(0.355, 0.78, 0.29, 0.17, "line"),
    b(0.67, 0.78, 0.29, 0.17, "line"),
  ],
  grid: [
    b(0.04, 0.05, 0.12, 0.04, "bone"),
    b(0.84, 0.05, 0.12, 0.04, "dim"),
    b(0.04, 0.15, 0.44, 0.085, "bone"),
    b(0.04, 0.27, 0.3, 0.026, "dim"),
    ...[0, 1].flatMap((r) =>
      [0, 1, 2].map((c) =>
        b(0.04 + c * 0.315, 0.36 + r * 0.31, 0.29, 0.28, (r + c) % 2 ? "line" : "gold"),
      ),
    ),
  ],
  dash: [
    b(0.04, 0.05, 0.15, 0.9, "line"),
    ...[0, 1, 2, 3, 4].map((i) => b(0.06, 0.1 + i * 0.08, 0.11, 0.03, i === 0 ? "ember" : "dim")),
    ...[0, 1, 2].map((i) => b(0.23 + i * 0.25, 0.05, 0.225, 0.2, "line")),
    ...[0, 1, 2].map((i) => b(0.25 + i * 0.25, 0.11, 0.1, 0.06, i === 1 ? "ember" : "bone")),
    b(0.23, 0.3, 0.725, 0.65, "line"),
    ...[0.2, 0.34, 0.27, 0.42, 0.36, 0.52, 0.44, 0.3].map((h, i) =>
      b(0.265 + i * 0.085, 0.91 - h, 0.05, h, i === 5 ? "ember" : "gold"),
    ),
  ],
  booking: [
    b(0.04, 0.05, 0.12, 0.04, "bone"),
    b(0.84, 0.05, 0.12, 0.04, "dim"),
    b(0.04, 0.22, 0.38, 0.085, "bone"),
    b(0.04, 0.33, 0.28, 0.085, "bone"),
    b(0.04, 0.48, 0.36, 0.026, "dim"),
    b(0.04, 0.53, 0.3, 0.026, "dim"),
    b(0.04, 0.64, 0.2, 0.085, "ember"),
    ...[0, 1, 2, 3, 4].flatMap((r) =>
      [0, 1, 2, 3, 4, 5, 6].map((c) =>
        b(0.5 + c * 0.066, 0.2 + r * 0.145, 0.054, 0.12, r * 7 + c === 17 ? "ember" : r * 7 + c === 9 ? "gold" : "line"),
      ),
    ),
  ],
};
const layoutNames = Object.keys(layouts);

const prompts = [
  { text: "Coffee roastery / Brand website", layout: "landing", site: "roastery.site" },
  { text: "Photography / Selected work", layout: "grid", site: "photographer.site" },
  { text: "Retail / Sales dashboard", layout: "dash", site: "shop.app" },
  { text: "Yoga studio / Class booking", layout: "booking", site: "studio.site" },
];

const MONO = '"JetBrains Mono", ui-monospace, Menlo, monospace';

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}

type PromptState = { text: string; chars: number; caret: boolean; status: string; hot: boolean; site: string };

function drawPanel(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  blocks: Block[],
  reveal: number,
  fade = 1,
  prompt?: PromptState,
) {
  const s = W / 1024;
  ctx.clearRect(0, 0, W, H);

  // glass body
  rr(ctx, 2, 2, W - 4, H - 4, 22 * s);
  ctx.fillStyle = "rgba(12,22,38,0.88)";
  ctx.fill();
  ctx.lineWidth = 2.5 * s;
  ctx.strokeStyle = "rgba(226,234,245,0.42)";
  ctx.stroke();

  // browser chrome
  const chrome = H * 0.095;
  ctx.fillStyle = "rgba(226,234,245,0.07)";
  rr(ctx, 2, 2, W - 4, chrome, 22 * s);
  ctx.fill();
  const dots = ["#bd955c", "#ebd8b7", "rgba(226,234,245,0.35)"];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc((30 + i * 26) * s, chrome / 2 + 2, 7.5 * s, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  rr(ctx, W * 0.3, chrome * 0.24, W * 0.4, chrome * 0.56, chrome * 0.28);
  ctx.fillStyle = "rgba(226,234,245,0.1)";
  ctx.fill();
  if (prompt) {
    ctx.font = `500 ${17 * s}px ${MONO}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(226,234,245,0.6)";
    ctx.fillText(prompt.site, W * 0.5, chrome * 0.54);
  }

  let top = chrome + 2;

  // prompt row: what Sahar asked the AI for
  if (prompt) {
    const rowH = H * 0.12;
    ctx.fillStyle = "rgba(204,164,101,0.07)";
    ctx.fillRect(4, top, W - 8, rowH);
    ctx.fillStyle = "rgba(226,234,245,0.14)";
    ctx.fillRect(4, top + rowH, W - 8, 1.5 * s);

    const midY = top + rowH / 2;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = `500 ${26 * s}px ${MONO}`;
    ctx.fillStyle = "#bd955c";
    ctx.fillText("›", 34 * s, midY);
    ctx.font = `500 ${23 * s}px ${MONO}`;
    ctx.fillStyle = "#efe9dd";
    const typed = prompt.text.slice(0, prompt.chars);
    ctx.fillText(typed, 62 * s, midY);
    if (prompt.caret) {
      const tw = ctx.measureText(typed).width;
      ctx.fillStyle = "#ebd8b7";
      ctx.fillRect(62 * s + tw + 4 * s, midY - 14 * s, 12 * s, 28 * s);
    }
    ctx.textAlign = "right";
    ctx.font = `500 ${15 * s}px ${MONO}`;
    ctx.fillStyle = prompt.hot ? "#bd955c" : "#ebd8b7";
    ctx.fillText(prompt.status, W - 34 * s, midY);
    top += rowH + 2;
  }

  // page content
  const cw = W;
  const ch = H - top - 6 * s;
  blocks.forEach((blk, i) => {
    const a = Math.max(0, Math.min(1, reveal - i)) * fade;
    if (a <= 0) return;
    const x = blk.x * cw;
    const y = top + blk.y * ch + (1 - a) * 14 * s;
    const w = blk.w * cw;
    const h = blk.h * ch;
    const r = Math.min(10 * s, Math.min(w, h) * 0.3);
    ctx.globalAlpha = a;
    rr(ctx, x, y, w, h, r);
    if (blk.k === "bone") {
      ctx.fillStyle = "rgba(226,234,245,0.92)";
      ctx.fill();
    } else if (blk.k === "dim") {
      ctx.fillStyle = "rgba(226,234,245,0.24)";
      ctx.fill();
    } else if (blk.k === "line") {
      ctx.fillStyle = "rgba(226,234,245,0.035)";
      ctx.fill();
      ctx.lineWidth = 2 * s;
      ctx.strokeStyle = "rgba(226,234,245,0.4)";
      ctx.stroke();
    } else if (blk.k === "ember") {
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, "#ebd8b7");
      g.addColorStop(1, "#bd955c");
      ctx.fillStyle = g;
      ctx.fill();
    } else {
      ctx.fillStyle = "rgba(218,185,133,0.15)";
      ctx.fill();
      ctx.lineWidth = 2 * s;
      ctx.strokeStyle = "rgba(218,185,133,0.75)";
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });
}

function makePanel(w: number, h: number, cw: number, chh: number, opacity: number) {
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = chh;
  const ctx = canvas.getContext("2d")!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  return { mesh, ctx, tex, cw, chh };
}

// small deterministic random so the set looks the same on every visit
function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const NIGHT = new THREE.Color("#080e1a");
const PREDAWN = new THREE.Color("#13233a");
const CAM_START = 9;
const CAM_TRAVEL = 52;
const FOV = 50;

export default function scene3D(host:HTMLElement) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      host.classList.add("fallback");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    const el = renderer.domElement;
    el.style.width = "100%";
    el.style.height = "100%";
    el.style.display = "block";
    host.appendChild(el);

    const scene = new THREE.Scene();
    scene.background = NIGHT.clone();
    scene.fog = new THREE.Fog(NIGHT.clone(), 6, 40);

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 160);
    camera.position.set(0, 0, CAM_START);

    const disposables: { dispose: () => void }[] = [];

    /* ---- Dawn: a glow on the horizon at the end of the shot ---- */
    const sunCanvas = document.createElement("canvas");
    sunCanvas.width = sunCanvas.height = 512;
    const sctx = sunCanvas.getContext("2d")!;
    const sg = sctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    sg.addColorStop(0, "rgba(255,231,192,1)");
    sg.addColorStop(0.18, "rgba(203,163,100,0.8)");
    sg.addColorStop(0.42, "rgba(106,133,174,0.36)");
    sg.addColorStop(0.7, "rgba(32,53,91,0.12)");
    sg.addColorStop(1, "rgba(20,38,66,0)");
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 512, 512);
    const sunTex = new THREE.CanvasTexture(sunCanvas);
    sunTex.colorSpace = THREE.SRGBColorSpace;
    const sunMat = new THREE.MeshBasicMaterial({
      map: sunTex,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      depthTest: false,
      fog: false,
      blending: THREE.AdditiveBlending,
    });
    const sunGeo = new THREE.PlaneGeometry(74, 74);
    const sun = new THREE.Mesh(sunGeo, sunMat);
    sun.position.set(0, 0, -80);
    sun.renderOrder = -10;
    scene.add(sun);
    disposables.push(sunTex, sunMat, sunGeo);

    /* ---- Hero frame: a website being built from a prompt ---- */
    const hero = makePanel(6.2, 3.875, 1024, 640, 1);
    const heroGroup = new THREE.Group();
    heroGroup.add(hero.mesh);
    scene.add(heroGroup);
    disposables.push(hero.tex, hero.mesh.material as THREE.Material, hero.mesh.geometry);

    /* ---- The tunnel: finished frames drifting past the camera ---- */
    const rand = mulberry32(20260);
    const drift: { mesh: THREE.Mesh; baseY: number; baseRy: number; phase: number }[] = [];
    for (let i = 0; i < 19; i++) {
      const p = makePanel(3.4, 2.125, 512, 320, 0.6);
      drawPanel(p.ctx, p.cw, p.chh, layouts[layoutNames[i % layoutNames.length]], 99);
      p.tex.needsUpdate = true;
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (3.5 + rand() * 4.4);
      const y = (rand() - 0.5) * 5.6;
      const z = -4.5 - i * 3.15 - rand() * 1.2;
      const ry = -side * (0.32 + rand() * 0.45);
      const sc = 0.8 + rand() * 0.55;
      p.mesh.position.set(x, y, z);
      p.mesh.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.1);
      p.mesh.scale.setScalar(sc);
      scene.add(p.mesh);
      drift.push({ mesh: p.mesh, baseY: y, baseRy: ry, phase: rand() * Math.PI * 2 });
      disposables.push(p.tex, p.mesh.material as THREE.Material, p.mesh.geometry);
    }

    corridor(scene,disposables);
    /* ---- Dust in the light ---- */
    const COUNT = 1100;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (rand() - 0.5) * 34;
      pos[i * 3 + 1] = (rand() - 0.5) * 18;
      pos[i * 3 + 2] = 12 - rand() * 88;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    // soft round sprite so motes near the lens read as out-of-focus light, not squares
    const moteCanvas = document.createElement("canvas");
    moteCanvas.width = moteCanvas.height = 64;
    const mctx = moteCanvas.getContext("2d")!;
    const mg = mctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    mg.addColorStop(0, "rgba(255,255,255,1)");
    mg.addColorStop(0.35, "rgba(255,255,255,0.55)");
    mg.addColorStop(1, "rgba(255,255,255,0)");
    mctx.fillStyle = mg;
    mctx.fillRect(0, 0, 64, 64);
    const moteTex = new THREE.CanvasTexture(moteCanvas);
    const dustMat = new THREE.PointsMaterial({
      color: 0xe1e7ef,
      map: moteTex,
      size: 0.1,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });
    disposables.push(moteTex);
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);
    disposables.push(dustGeo, dustMat);

    /* ---- Layout that adapts to the viewport ---- */
    let heroBase = { x: 3.5, y: 0.55, ry: -0.45 };
    let lastW = 0;
    let lastH = 0;
    const resize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      if (w === lastW && h === lastH) return false;
      lastW = w;
      lastH = h;
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      const halfW = CAM_START * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * aspect;
      const side=document.documentElement.dir==='rtl'?-1:1;
      if (aspect >= 1.15 && w>760) {
        // wide: the frame sits on the right, the title holds the left
        const sc = THREE.MathUtils.clamp(halfW / 7.6, 0.6, 1.1);
        heroBase = { x: side * halfW * 0.42, y: 0.94, ry: -side*.52 };
        heroGroup.scale.setScalar(sc);
      } else {
        // tall: the frame floats above the title, just under the navigation
        const short = h < 740 ? 0.8 : 1; // leave room for the title on short phones
        const sc = THREE.MathUtils.clamp((halfW * 1.5) / 6.2, 0.4, 0.78) * short;
        heroBase = { x: halfW * 0.06, y: 4.2 - 1.05 - 1.9375 * sc, ry: -0.3 };
        heroGroup.scale.setScalar(sc);
      }
      return true;
    };
    resize();

    const mouse = { x: 0, y: 0 };
    const onPointer = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!reduced) window.addEventListener("mousemove", onPointer, { passive: true });
    // Resize inside the render loop so reduced motion also repaints.

    /* ---- Render loop ---- */
    const start = performance.now();
    let prev = start;
    let raf = 0;
    let lastKey = "";
    let lastDraw = 0;
    let lastP = -1;
    let first = true;
    const bg = scene.background as THREE.Color;
    const fog = scene.fog as THREE.Fog;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const t = reduced ? 8.2 : (now - start) / 1000 + 6.9;

      const scroll = document.scrollingElement ?? document.documentElement;
      const max = scroll.scrollHeight - scroll.clientHeight;
      const p = max > 0 ? THREE.MathUtils.clamp(scroll.scrollTop / max, 0, 1) : 0;
      const resized = resize();

      // The hero frame: type the prompt, let the AI build, then review
      const cycle = 10.5;
      const idx = reduced ? 0 : Math.floor(t / cycle) % prompts.length;
      const lt = reduced ? 8.2 : t % cycle;
      const pr = prompts[idx];
      const blocks = layouts[pr.layout];
      const chars = Math.min(pr.text.length, Math.floor((lt / 2.3) * pr.text.length));
      const reveal = THREE.MathUtils.clamp((lt - 2.8) / 4.1, 0, 1) * (blocks.length + 1);
      const status = lt < 2.5 ? "BRIEF" : lt < 7 ? "RENDERING…" : "BUILD COMPLETE";
      const caret = lt < 2.8 ? true : Math.floor(lt * 2) % 2 === 0;
      const fade = lt > 10 ? 1 - (lt - 10) / 0.5 : 1;
      const key = `${idx}|${chars}|${Math.round(reveal * 8)}|${caret}|${status}|${Math.round(fade * 12)}`;
      let dirty = first || resized;
      const heroVisible = camera.position.z > -3;
      heroGroup.visible = heroVisible; hero.mesh.material.opacity=THREE.MathUtils.smoothstep(camera.position.z,2,7);
      const warmingUp = now - start < 2500; // redraw early on so the web font is picked up once loaded
      if (first || (heroVisible && now - lastDraw > 32 && (key !== lastKey || warmingUp))) {
        lastKey = key;
        lastDraw = now;
        drawPanel(hero.ctx, hero.cw, hero.chh, blocks, reveal, fade, {
          text: pr.text,
          chars,
          caret,
          status,
          hot: status !== "BUILD COMPLETE",
          site: pr.site,
        });
        hero.tex.needsUpdate = true;
        dirty = true;
      }

      if (reduced) {
        if (!dirty && p === lastP) return;
        camera.position.set(0, 0, CAM_START - p * CAM_TRAVEL);
        heroGroup.position.set(heroBase.x, heroBase.y, 0);
        heroGroup.rotation.set(0.03, heroBase.ry, 0);
      } else {
        const k = 1 - Math.exp(-dt * 3.2);
        const k2 = 1 - Math.exp(-dt * 2.2);
        camera.position.z += (CAM_START - (p * .62 + THREE.MathUtils.smoothstep(p, 0, 1) * .38) * CAM_TRAVEL - camera.position.z) * k;
        camera.position.x += (mouse.x * (0.85 - 0.4 * p) + Math.sin(p * Math.PI * 2) * 0.55 - camera.position.x) * k2;
        camera.position.y += (-mouse.y * 0.4 + Math.sin(t * 0.25) * 0.1 - camera.position.y) * k2;

        heroGroup.position.set(heroBase.x, heroBase.y + Math.sin(t * 0.6) * 0.12, 0);
        heroGroup.rotation.set(
          0.03 + mouse.y * 0.07 + Math.sin(t * 0.4) * 0.015,
          heroBase.ry + mouse.x * 0.12 + Math.sin(t * 0.33) * 0.03,
          Math.sin(t * 0.27) * 0.012,
        );
        for (const d of drift) {
          d.mesh.position.y = d.baseY + Math.sin(t * 0.35 + d.phase) * 0.22;
          d.mesh.rotation.y = d.baseRy + Math.sin(t * 0.22 + d.phase) * 0.06;
        }
        dust.position.y = Math.sin(t * 0.08) * 0.6;
        dust.rotation.z = Math.sin(t * 0.03) * 0.03;
      }
      camera.lookAt(camera.position.x * 0.35, camera.position.y * 0.35, camera.position.z - 12);

      // night turns to dawn as the shot moves forward
      bg.copy(NIGHT).lerp(PREDAWN, p);
      fog.color.copy(bg);
      sunMat.opacity = 0.76 + p * 0.24;

      lastP = p;
      first = false;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onPointer);
      
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      el.remove();
    };
}

function corridor(scene:THREE.Scene, disposables:{dispose:()=>void}[]){
 // Chamfered steel ribs and inset strip lights.
 const group=new THREE.Group()
 const rail=new THREE.BoxGeometry(1,1,1)
 const steel=new THREE.MeshStandardMaterial({color:0x56677d,metalness:.58,roughness:.38})
 const strip=new THREE.MeshBasicMaterial({color:0xd5b47e})
 const trim=new THREE.MeshBasicMaterial({color:0x7b90af})
 disposables.push(rail,steel,strip,trim)
 const edges=[[-7,-3.5],[-7,2],[-4.3,4.7],[4.3,4.7],[7,2],[7,-3.5]]
 const matrix=new THREE.Matrix4()
 for(const [index,material] of [steel,trim,strip].entries()){
  const meshes=new THREE.InstancedMesh(rail,material,5*14)
  let i=0
  for(let j=0;j<14;j++){
   for(let k=0;k<5;k++){
    const [x,y]=edges[k], [u,v]=edges[k+1]
    const len=Math.hypot(u-x,v-y)
    matrix.makeRotationZ(Math.atan2(v-y,u-x))
    matrix.scale(new THREE.Vector3(len*(index===2?(k===2?.23:.74):1.03),[.32,.09,.045][index],index===0?.6:.02))
    matrix.setPosition((x+u)/2,(y+v)/2,2-j*5.6+[0,.31,.326][index])
    meshes.setMatrixAt(i++,matrix)
   }
  }
  group.add(meshes)
  disposables.push(meshes)
 }
 scene.add(group,new THREE.HemisphereLight(0xe1edff,0x182c49,2))
 const light=new THREE.DirectionalLight(0xffdfac,4)
 light.position.set(2,5,5)
 scene.add(light)
 // Perspective deck with broken, elongated reflections along machined seams.
 const deck=new THREE.PlaneGeometry(48,106)
 const mat=new THREE.ShaderMaterial({
 vertexShader:`varying vec3 world;
 void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
 fragmentShader:`varying vec3 world;
 float hash(vec2 p){return fract(sin(dot(p,vec2(41.31,289.1)))*43758.54);}
 void main(){
 vec2 p=world.xz;
 float d=cameraPosition.z-p.y;
 float grain=hash(floor(p*vec2(11.,180.)));
 float x=abs(p.x)+.11*(grain-.5);
 float gloss=.36+.64*grain;
 vec3 c=vec3(.026,.041,.065);
 c+=vec3(.22,.31,.48)*gloss*(exp(-abs(x-5.8)*1.5)+.66*exp(-x*.85));
 c+=vec3(.75,.54,.29)*gloss*exp(-abs(x-4.4)*32.);
 vec2 edge=abs(fract(p/2.)-.5);
 vec2 lines=1.-smoothstep(vec2(0.),fwidth(p)*.7+.002,edge);
 c*=1.-.7*max(lines.x,lines.y);
 c+=vec3(.55,.48,.36)*exp(-abs(x-3.)*200.)*step(.28,fract(p.y/3.));
 c=mix(c,vec3(.12,.25,.45)*exp(-abs(p.x)*.067),smoothstep(14.,85.,d));
 gl_FragColor=vec4(c,1.);
 }`
 })
 const floor=new THREE.Mesh(deck,mat)
 floor.rotation.x=-Math.PI/2
 floor.position.set(0,-3.48,-40)
 scene.add(floor)
 disposables.push(deck,mat)
}





