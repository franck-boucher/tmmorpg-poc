// Hasard déterministe et bruits qui se raccordent (textures répétables sans couture).
export function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function hash2(x, y, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177 | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const sm = t => t * t * (3 - 2 * t);
// bruit de valeur périodique : (x, y) en unités de maille, période P mailles
export function vnoise(x, y, P, s = 0, Py = P) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = sm(x - xi), fy = sm(y - yi);
  const w = v => ((v % P) + P) % P, wy = v => ((v % Py) + Py) % Py;
  const a = hash2(w(xi), wy(yi), s), b = hash2(w(xi + 1), wy(yi), s), c = hash2(w(xi), wy(yi + 1), s), d = hash2(w(xi + 1), wy(yi + 1), s);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
// fbm périodique : u, v dans [0,1[ ; f = nombre de mailles de la première octave
export function fbm(u, v, f, oct = 4, s = 0) {
  let a = 0, amp = 0.5, tot = 0; f = Math.max(1, Math.round(f));
  for (let o = 0; o < oct; o++) { a += amp * vnoise(u * f, v * f, f, s + o * 17); tot += amp; amp *= 0.5; f *= 2; }
  return a / tot;
}
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const hex3 = c => [(c >> 16) & 255, (c >> 8) & 255, c & 255];
export const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
