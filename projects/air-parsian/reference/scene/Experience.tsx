/**
 * EXPERIENCE — the WebGL entry point. This module (and three.js, R3F, drei,
 * postprocessing, GSAP, the TopoJSON) is lazy-loaded from App.tsx, so the
 * HUD + booking form never wait for it.
 *
 * Scene graph
 *   Canvas
 *   ├─ CameraRig      per-frame pose from `rig`
 *   ├─ Director       store → GSAP camera moves
 *   ├─ Starfield      1 draw call
 *   ├─ Globe          rotating group
 *   │   ├─ Routes     arcs + instanced aircraft + trails
 *   │   └─ Markers    instanced pins + DOM labels
 *   ├─ Cabin          procedural cut-away (far below the globe)
 *   └─ Effects        bloom (full mode only)
 */
import { Suspense, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { CAMERA, PERF } from '../config/tunables';
import { useAppStore } from '../store/useAppStore';
import { Cabin } from './Cabin';
import { CameraRig } from './CameraRig';
import { Director } from './Director';
import { Effects } from './Effects';
import { Globe } from './Globe';
import { Markers } from './Markers';
import { getPalette } from './palette';
import { Routes } from './Routes';
import { SpaceBackground } from './SpaceBackground';
import { Starfield } from './Starfield';

function ContextRecovery() {
  const canvas = useThree(state => state.gl.domElement);
  useEffect(() => {
    const showFallback = () => useAppStore.getState().setWebgl(false);
    canvas.addEventListener('webglcontextlost', showFallback);
    return () => canvas.removeEventListener('webglcontextlost', showFallback);
  }, [canvas]);
  return null;
}

export default function Experience() {
  const lite = useAppStore((s) => s.lite);
  const base = getPalette().base;

  useEffect(() => {
    useAppStore.getState().advanceLoad(1); // 3D engine chunk is in
  }, []);

  return (
    <Canvas
      flat
      dpr={[1, lite ? PERF.dprMax.lite : PERF.dprMax.full]}
      gl={{ antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' }}
      camera={{ fov: CAMERA.fov, near: 0.1, far: 220, position: [0, 0, CAMERA.hero.dist + CAMERA.introDistance] }}
    >
      <color attach="background" args={[base]} />
      <ContextRecovery />
      <CameraRig />
      <Director />
      <Suspense><SpaceBackground /></Suspense>
      <Starfield count={lite ? PERF.stars.lite : PERF.stars.full} />
      <Globe>
        <Routes />
        <Markers />
      </Globe>
      <Cabin />
      {!lite && <Effects />}
    </Canvas>
  );
}
