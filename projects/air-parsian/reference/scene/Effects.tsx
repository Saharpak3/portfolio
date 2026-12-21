/** Post-processing: a single light bloom pass. Skipped entirely in lite mode. */
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { PERF } from '../config/tunables';

export function Effects() {
  return (
    <EffectComposer multisampling={PERF.bloom.msaa}>
      <Bloom
        mipmapBlur
        intensity={PERF.bloom.intensity}
        luminanceThreshold={PERF.bloom.threshold}
        luminanceSmoothing={PERF.bloom.smoothing}
        radius={PERF.bloom.radius}
      />
    </EffectComposer>
  );
}
