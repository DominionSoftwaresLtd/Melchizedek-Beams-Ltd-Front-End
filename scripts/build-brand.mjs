// Builds transparent logo assets from public/images/logo-source.png.
//   logo-light-*  white + gold linework, for dark (navy) backgrounds
//   logo-dark-*   navy  + gold linework, for light backgrounds
// The navy field of the original artwork is keyed out so the seal has no background.
// Run with: npm run build:brand
import sharp from 'sharp';

const SRC  = 'public/images/logo-source.png';
const NAVY = [1, 26, 66];
const INK  = [11, 37, 86];      // line colour for the dark variant

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;
const cx = width / 2, cy = height / 2, R = Math.min(cx, cy) - 1;

// Thicken linework: separable max filter on alpha, carrying the colour of the strongest pixel
const dilate = (buf, rad) => {
  const pass = (src, horizontal) => {
    const dst = Buffer.alloc(src.length);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        let best = (y * width + x) * 4;
        for (let k = -rad; k <= rad; k++) {
          const xx = horizontal ? x + k : x, yy = horizontal ? y : y + k;
          if (xx < 0 || yy < 0 || xx >= width || yy >= height) continue;
          const j = (yy * width + xx) * 4;
          if (src[j + 3] > src[best + 3]) best = j;
        }
        const i = (y * width + x) * 4;
        dst[i] = src[best]; dst[i + 1] = src[best + 1]; dst[i + 2] = src[best + 2]; dst[i + 3] = src[best + 3];
      }
    }
    return dst;
  };
  return pass(pass(buf, true), false);
};

const build = (variant, bold = 0) => {
  const out = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      const inside = Math.hypot(x - cx, y - cy) <= R;
      // How far this pixel is from the navy field (0 = pure background)
      const d = Math.hypot(r - NAVY[0], g - NAVY[1], b - NAVY[2]);
      // Steep ramp: solid strokes, crisp edges (a soft ramp made the lettering look faded)
      const a = inside ? Math.max(0, Math.min(1, (d - 30) / 55)) : 0;
      const isGold = r > 120 && r - b > 60;
      let rgb;
      if (isGold) rgb = [240, 181, 35];
      else rgb = variant === 'light' ? [255, 255, 255] : INK;
      out[i] = rgb[0]; out[i + 1] = rgb[1]; out[i + 2] = rgb[2];
      out[i + 3] = Math.round(a * 255);
    }
  }
  return sharp(bold ? dilate(out, bold) : out, { raw: { width, height, channels: 4 } })
    .extract({ left: Math.round(cx - R), top: Math.round(cy - R), width: Math.round(R * 2), height: Math.round(R * 2) });
};

for (const variant of ['light', 'dark']) {
  const base = await build(variant).png().toBuffer();
  for (const px of [96, 192, 512]) {
    await sharp(base).resize(px, px).png({ compressionLevel: 9 }).toFile(`public/brand/logo-${variant}-${px}.png`);
    await sharp(base).resize(px, px).webp({ quality: 92, alphaQuality: 100 }).toFile(`public/brand/logo-${variant}-${px}.webp`);
  }
}

// Heavier-line versions for small sizes (header / footer), where hairlines vanish
for (const variant of ['light', 'dark']) {
  const base = await build(variant, 3).png().toBuffer();
  for (const px of [96, 192]) {
    await sharp(base).resize(px, px).png({ compressionLevel: 9 }).toFile(`public/brand/logo-${variant}-bold-${px}.png`);
    await sharp(base).resize(px, px).webp({ quality: 92, alphaQuality: 100 }).toFile(`public/brand/logo-${variant}-bold-${px}.webp`);
  }
}

// Favicon / touch icon: navy + gold seal on a white disc
const ink  = await build('dark').png().toBuffer();
const dark = await build('light').png().toBuffer();   // used by the OG image below
const disc = (px) => Buffer.from(`<svg width="${px}" height="${px}"><circle cx="${px / 2}" cy="${px / 2}" r="${px / 2}" fill="#ffffff"/></svg>`);
// At tab size the ring lettering is unreadable, so the favicon uses just the hands
const meta = await sharp(ink).metadata();
const inner = Math.round(meta.width * 0.62);
const mask  = Buffer.from(`<svg width="${inner}" height="${inner}"><circle cx="${inner / 2}" cy="${inner / 2}" r="${inner / 2}" fill="#fff"/></svg>`);
const hands = await sharp(ink).extract({ left: Math.round((meta.width - inner) / 2), top: Math.round((meta.width - inner) / 2), width: inner, height: inner })
  .composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
for (const px of [32, 48]) {
  const ring = Buffer.from(`<svg width="${px}" height="${px}"><circle cx="${px / 2}" cy="${px / 2}" r="${px / 2}" fill="#ffffff"/><circle cx="${px / 2}" cy="${px / 2}" r="${px / 2 - px * 0.06}" fill="none" stroke="#F0B523" stroke-width="${px * 0.07}"/></svg>`);
  const size = Math.round(px * 0.74);
  await sharp(ring).composite([{ input: await sharp(hands).resize(size, size).sharpen().toBuffer(), left: Math.round((px - size) / 2), top: Math.round((px - size) / 2) }]).png().toFile(`public/brand/favicon-${px}.png`);
}
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: await sharp(ink).resize(156, 156).toBuffer(), left: 12, top: 12 }]).png().toFile('public/brand/apple-touch-icon.png');

// Social sharing card
const W = 1200, H = 630;
const wash = Buffer.from(`<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#011A42" stop-opacity=".96"/><stop offset=".6" stop-color="#011A42" stop-opacity=".85"/><stop offset="1" stop-color="#011A42" stop-opacity=".4"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>
<text x="400" y="300" font-family="Georgia, serif" font-size="58" fill="#fff">Melchizedeck Beams</text>
<text x="402" y="360" font-family="Arial, sans-serif" font-size="24" letter-spacing="7" fill="#F0B523">MERCY · LOVE · HOPE</text></svg>`);
await sharp('public/images/Nurturing New Growth (1).png')
  .resize(W, H, { fit: 'cover', position: 'right' })
  .composite([{ input: wash }, { input: await sharp(dark).resize(290, 290).toBuffer(), left: 70, top: 170 }])
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile('public/images/og-cover.jpg');

console.log('brand assets written to public/brand/');
