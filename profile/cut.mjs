// makes avatar.png from a photo and its cut-out: node cut.mjs photo.png cutout.png
import sharp from "sharp";
const n = 610, at = { left: 26, top: 345, width: n, height: n };
const d = await sharp(process.argv[2]).extract(at).removeAlpha().raw().toBuffer(), m = await sharp(process.argv[3]).extract(at).ensureAlpha().raw().toBuffer();
const o = Buffer.alloc(n * n * 4);
for (let i = 0; i < n * n; i++) {
  const p = [0, 1, 2].map((k) => d[i * 3 + k]), lo = Math.min(...p), white = lo > 125 && Math.max(...p) - lo < 55; // the shirt collar was cut away by mistake
  for (let k = 0; k < 3; k++) o[i * 4 + k] = Math.min(255, Math.round(255 * (p[k] / 235) ** 0.85));
  o[i * 4 + 3] = white ? 255 : m[i * 4 + 3];
}
await sharp(o, { raw: { width: n, height: n, channels: 4 } }).png().toFile("avatar.png");
