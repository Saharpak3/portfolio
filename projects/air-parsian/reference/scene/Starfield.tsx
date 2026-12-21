/** Static star shell — one draw call, sizes in screen pixels, subtle twinkle. */
import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { BufferAttribute, BufferGeometry, Color, ShaderMaterial } from 'three';
import { useAppStore } from '../store/useAppStore';
import { getPalette } from './palette';

const VERT = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  uniform float uDpr;
  uniform float uTime;
  varying float vAlpha;
  void main() {
    vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (0.4 + aSeed) + aSeed * 60.0));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uDpr;
  }
`;
const FRAG = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.1, d) * vAlpha * 0.8;
    gl_FragColor = vec4(uColor, a);
    #include <colorspace_fragment>
  }
`;

/** Random star shell (built outside React render — it is intentionally non-deterministic). */
function buildStars(count: number): BufferGeometry {
    const pos = new Float32Array(count * 3);
    const size = new Float32Array(count);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Uniform direction on a sphere, radius 50–90.
      const u = Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2;
      const r = 50 + Math.random() * 40;
      const s = Math.sqrt(1 - u * u);
      pos[i * 3] = r * s * Math.cos(th);
      pos[i * 3 + 1] = r * u;
      pos[i * 3 + 2] = r * s * Math.sin(th);
      size[i] = 0.9 + Math.pow(Math.random(), 4) * 2.2;
      seed[i] = Math.random();
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('aSize', new BufferAttribute(size, 1));
    g.setAttribute('aSeed', new BufferAttribute(seed, 1));
    return g;
}

export function Starfield({ count }: { count: number }) {
  const geometry = useMemo(() => buildStars(count), [count]);

  const material = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: { uDpr: { value: 1 }, uTime: { value: 0 }, uColor: { value: new Color(getPalette().text) } },
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((state) => {
    material.uniforms.uDpr.value = state.viewport.dpr;
    if (!useAppStore.getState().reducedMotion) material.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}
