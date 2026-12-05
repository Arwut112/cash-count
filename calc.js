export const DENOMS = [1000, 500, 100, 50, 20, 10, 5, 2, 1];
export const BUNDLE = 50;

export function toNum(v) {
  const s = String(v ?? '').replace(/,/g, '').trim();
  const n = Number(s);
  return s === '' || !Number.isFinite(n) ? 0 : n;
}

// counts must be whole and non-negative; anything else is a typo, so count it as 0
export const count = v => { const c = toNum(v); return Number.isInteger(c) && c >= 0 ? c : 0; };

const sum = (counts = {}, perPiece) =>
  DENOMS.reduce((t, d) => t + d * perPiece * count(counts[d]), 0);

export function compute({ bundles, loose, morningLoose, morningTotal } = {}) {
  const bundleTotal = sum(bundles, BUNDLE);
  const looseTotal = sum(loose, 1);
  const gross = bundleTotal + looseTotal;
  const morningLooseTotal = sum(morningLoose, 1);
  const shift = gross - morningLooseTotal;
  const grand = shift + toNum(morningTotal);
  return { bundleTotal, looseTotal, morningLooseTotal, gross, shift, grand };
}
