/**
 * Reads the design tokens from CSS so the WebGL scene uses exactly the same
 * palette as the DOM. To re-skin the whole experience, edit the variables in
 * src/index.css — nothing in /scene hard-codes a brand colour.
 */
export interface Palette {
  base: string;
  primary: string;
  primaryDeep: string;
  primaryGlow: string;
  data: string;
  warn: string;
  text: string;
  dim: string;
}

let cached: Palette | null = null;

export function getPalette(): Palette {
  if (cached) return cached;
  const style = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  cached = {
    base: v('--c-base', '#050a1a'),
    primary: v('--c-primary', '#c9a55c'),
    primaryDeep: v('--c-primary-deep', '#977639'),
    primaryGlow: v('--c-primary-glow', '#e6cf9a'),
    data: v('--c-data', '#b6cadb'),
    warn: v('--c-warn', '#edca83'),
    text: v('--c-text', '#f5f3ee'),
    dim: v('--c-text-dim', '#b9c2d0'),
  };
  return cached;
}
