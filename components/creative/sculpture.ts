import { Mesh, PerspectiveCamera, Scene, ShaderMaterial, WebGLRenderer } from 'three'
import { monogramGeometry } from './monogramGeometry'

function rubyMaterial() {
  return new ShaderMaterial({
    vertexShader: `
      attribute float theta;
      attribute float exposure;
      attribute vec3 across;
      varying vec3 vNormal, vAcross, vView, vLocal;
      varying float vTheta, vExposure;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
        vLocal = position;
        vView = -mvPosition.xyz;
        vNormal = normalMatrix * normal;
        vAcross = normalMatrix * across;
        vTheta = theta;
        vExposure = exposure;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vNormal, vAcross, vView, vLocal;
      varying float vTheta, vExposure;

      float panel(float y, float center, float width, float blur) {
        return 1. - smoothstep(width, width + blur, abs(y - center));
      }

      void main() {
        vec3 view = normalize(vView);
        float wave = vTheta * 42.;
        float fade = 1. - smoothstep(1., 5., fwidth(wave));
        float valley = smoothstep(0.55, 0.99, cos(wave));
        vec3 n = normalize(vNormal + vAcross * sin(wave) * (0.7 + 0.7 * cos(wave)) * 0.109 * fade);
        vec3 r = reflect(-view, n);
        // A subtle bend in the reflected light across the longer letter strokes.
        vec2 angle = mat2(0.8, -0.6, 0.6, 0.8) * vLocal.xy;
        r.xy += 0.16 * vec2(cos(0.16 * angle.x) + 0.41 * sin(0.11 * angle.y),
                            sin(0.14 * angle.y) + 0.6 * cos(0.18 * angle.x));
        float fresnel = pow(1. - clamp(dot(n, view), 0., 1.), 3.);
        float ao = vExposure * (1. - 0.49 * valley * fade);

        // Lacquer base under soft studio lights, plus narrow clearcoat glints.
        float horizon = r.y - 0.10 * r.x;
        float sky = smoothstep(0.12, 0.85, horizon);
        float ceiling = panel(horizon, 0.84, 0.012, 0.04) + 0.22 * panel(horizon, 0.80, 0.04, 0.19);
        ceiling *= 1. - 0.75 * smoothstep(-0.25, 0.42, r.x);
        float belt = panel(horizon, 0.21, 0.007, 0.044) * smoothstep(-0.05, 0.9, -r.x);
        float side = r.x + 0.2 * r.y;
        float strip = (panel(side, -0.76, 0.02, 0.01) + 0.24 * panel(side, -0.87, 0.015, 0.09)) * smoothstep(-0.35, 0.45, r.y);
        float bounce = panel(r.y, -0.75, 0.04, 0.24) * (1. + r.x);
        float light = smoothstep(-0.45, 0.98, dot(n, normalize(vec3(-0.45,0.9,0.14))));
        float edge = 1. - smoothstep(-0.94,-0.27, r.z);
        float value = 0.14 + 0.53 * light + 0.27 * sky + 0.14 * edge + 0.25 * bounce;
        value *= 1. - 0.5 * panel(horizon, 0.0, 0.05, 0.28);
        value += 0.20 * panel(side, 0.75, 0.034, 0.14);
        vec3 paint = vec3(0.98, 0.009, 0.035) * value;
        float gloss = 0.085 * sky + 0.97 * ceiling + 0.55 * belt + 0.93 * strip + 0.07 * bounce;
        gloss += (0.37 * panel(side, 0.73, 0.012, 0.04) + 0.64 * panel(horizon, -0.54, 0.014, 0.04)) * edge;
        vec3 color = paint * pow(ao, 0.87) + vec3(1.,0.99,1.) * gloss * pow(ao, 1.6) * 0.88;
        color += vec3(1.,0.96,0.97) * fresnel * ao * (0.35 + 0.52 * sky);
        color += (fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711,0.00584)))) - 0.5) * 0.026;
        gl_FragColor = vec4(color, 1.);
      }
    `,
  })
}

export function createSculpture(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return null
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  const camera = new PerspectiveCamera(23, 1, 1, 400)
  camera.position.z = 236
  const scene = new Scene()
  const monogram = new Mesh(monogramGeometry(), rubyMaterial())
  monogram.position.set(-1.3, 1.3, 0)
  scene.add(monogram)

  let fence: WebGLSync | null = null
  let fullSize = 0,
    skipped = 0,
    lowPower = false
  function clearFence() {
    fence = null
  }
  canvas.addEventListener('webglcontextlost', clearFence)
  return {
    resize() {
      fullSize = Math.min(1220, Math.ceil(canvas.clientWidth * Math.max(1.6, window.devicePixelRatio)))
    },
    draw(x: number, y: number, moving: boolean) {
      // Never let old pointer positions queue up on a slow GPU. Render the
      // latest rotation when ready and restore full detail when it settles.
      if (fence) {
        if (context.clientWaitSync(fence, 0, 0) === context.TIMEOUT_EXPIRED) {
          if (++skipped > 2) lowPower = true
          return false
        }
        context.deleteSync(fence)
        skipped = 0
      }
      const size = moving && lowPower ? Math.min(510, fullSize) : fullSize
      if (size !== canvas.width) renderer.setSize(size, size, false)
      monogram.rotation.set(-0.27 + x, -0.32 + y, 0.24, 'ZXY')
      renderer.render(scene, camera)
      fence = context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0)
      return true
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost', clearFence)
      if (fence) context.deleteSync(fence)
      monogram.geometry.dispose()
      monogram.material.dispose()
      renderer.dispose()
    },
  }
}
