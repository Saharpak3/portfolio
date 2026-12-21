/**
 * Environment detection: WebGL support, low-power heuristics, motion
 * preference. URL params override everything for QA:
 *   ?2d            force the 2D fallback
 *   ?lite=1|0      force lite mode on/off
 *   ?motion=reduce force reduced motion
 *   ?noboot        skip the boot sequence
 *   ?lang=en|fa    initial language
 */
function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function isLowPower(): boolean {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const smallScreen = Math.min(window.screen.width, window.screen.height) < 820;
  return (
    !!nav.connection?.saveData ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) ||
    (nav.hardwareConcurrency ?? 8) <= 4 ||
    (coarse && smallScreen)
  );
}

export function detectEnv() {
  const q = new URLSearchParams(window.location.search);
  const liteParam = q.get('lite');
  return {
    webgl: !q.has('2d') && hasWebGL(),
    lite: liteParam !== null ? liteParam !== '0' : isLowPower(),
    liteManual: liteParam !== null,
    reducedMotion:
      q.get('motion') === 'reduce' || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    motionForced: q.get('motion') === 'reduce',
    skipBoot: q.has('noboot'),
    lang: q.get('lang') === 'en' ? ('en' as const) : ('fa' as const),
  };
}
