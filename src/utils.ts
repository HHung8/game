export const rnd = (n: number) => Math.floor(Math.random() * n);
export const mix = <T,>(a: T[]): T[] =>
  a.map(x => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map(p => p[1]);
export const day = (ago = 0) => new Date(Date.now() - ago * 864e5).toDateString();
