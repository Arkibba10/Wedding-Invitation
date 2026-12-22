/** Pointed petal / leaf shape pointing up from the origin. */
export function petalPath(rOuter: number, rInner: number, width: number): string {
  const len = rOuter - rInner;
  return [
    `M0 ${-rOuter}`,
    `C ${width} ${-rOuter + len * 0.22} ${width} ${-rInner - len * 0.3} 0 ${-rInner}`,
    `C ${-width} ${-rInner - len * 0.3} ${-width} ${-rOuter + len * 0.22} 0 ${-rOuter}`,
    'Z',
  ].join(' ');
}

/** Leaf shape pointing right from the origin. */
export function leafPath(length: number, width: number): string {
  return [
    'M0 0',
    `C ${length * 0.22} ${-width} ${length * 0.7} ${-width * 0.92} ${length} 0`,
    `C ${length * 0.7} ${width * 0.92} ${length * 0.22} ${width} 0 0`,
    'Z',
  ].join(' ');
}
