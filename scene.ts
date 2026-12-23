import * as THREE from 'three';

export default function mountSculpture(host: HTMLElement) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch {
    host.classList.add('sculpture-fallback');
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, .1, 50);
  camera.position.set(0, 0, 8);
  const geometry = new THREE.TorusKnotGeometry(1.13, .33, 224, 36, 2, 3);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x7d263c, metalness: .32, roughness: .24, clearcoat: .8, clearcoatRoughness: .18,
  });
  const piece = new THREE.Mesh(geometry, material);
  piece.rotation.set(.38, -.46, -.2);
  scene.add(piece, new THREE.HemisphereLight(0xffefe1, 0x32203b, 2.45));
  for (const [color, intensity, x, y, z] of [
    [0xffe6d4, 4.5, -4, 5, 6],
    [0xffbac9, 2.8, 4, -2, 2],
    [0xe8edff, 3.2, 2, 5, -4],
  ]) {
    const light = new THREE.DirectionalLight(color, intensity);
    light.position.set(x, y, z);
    scene.add(light);
  }

  let frame = 0;
  let visible = true;
  let x = 0;
  let y = 0;
  let last = 0;
  let distance = 8.5;

  function pointer(event: PointerEvent) {
    if (event.pointerType === 'touch') return;
    x = event.clientX / innerWidth * 2 - 1;
    y = event.clientY / innerHeight * 2 - 1;
  }
  function draw(now: number) {
    frame = 0;
    if (!visible) return;
    const delta = Math.min(.05, last ? (now - last) / 1000 : .016);
    last = now;
    const progress = Math.min(1, scrollY / Math.max(1, innerHeight));
    const step = 1 - Math.exp(-delta * 5);
    piece.rotation.x = motion.matches ? .38 : THREE.MathUtils.lerp(piece.rotation.x, .38 + y * .21 + progress * .38, step);
    piece.rotation.y = motion.matches ? -.46 : THREE.MathUtils.lerp(piece.rotation.y, -.46 + x * .38 + progress * 1.25, step);
    camera.position.x = motion.matches ? 0 : THREE.MathUtils.lerp(camera.position.x, x * .35, step);
    camera.position.y = motion.matches ? 0 : THREE.MathUtils.lerp(camera.position.y, -y * .22, step);
    camera.position.z = motion.matches ? distance : THREE.MathUtils.lerp(camera.position.z, distance - progress * .65, step);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    if (!motion.matches) frame = requestAnimationFrame(draw);
  }
  function requestDraw() { if (!frame) frame = requestAnimationFrame(draw); }
  const size = new ResizeObserver(() => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    distance = 8.5 * Math.max(1, .81 / camera.aspect);
    camera.position.z = distance;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    requestDraw();
  });
  size.observe(host);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { last = 0; requestDraw(); }
  });
  intersection.observe(host);
  motion.addEventListener('change', requestDraw);
  window.addEventListener('pointermove', pointer, {passive:true});
  return () => {
    cancelAnimationFrame(frame);
    size.disconnect();
    intersection.disconnect();
    motion.removeEventListener('change', requestDraw);
    window.removeEventListener('pointermove', pointer);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
