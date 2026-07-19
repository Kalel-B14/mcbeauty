import sharp from "sharp";

const src = "public/images/hero/hero-source.png";
const meta = await sharp(src).metadata();
const w = meta.width;
const h = meta.height;

const bowlSample = await sharp(src)
  .extract({
    left: Math.floor(w * 0.78),
    top: Math.floor(h * 0.84),
    width: 8,
    height: 8,
  })
  .resize(1, 1, { fit: "fill" })
  .removeAlpha()
  .raw()
  .toBuffer();

const [br, bg, bb] = bowlSample;
console.log("bowl rgb", br, bg, bb);

const diameter = 50;
const svg = Buffer.from(`<svg width="${diameter}" height="${diameter}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="rgb(${br},${bg},${bb})" stop-opacity="1"/>
      <stop offset="65%" stop-color="rgb(${br},${bg},${bb})" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="rgb(${br},${bg},${bb})" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <circle cx="50%" cy="50%" r="50%" fill="url(#g)"/>
</svg>`);

const circle = await sharp(svg).png().toBuffer();

const marble = await sharp(src)
  .extract({
    left: Math.floor(w * 0.62),
    top: Math.floor(h * 0.88),
    width: 50,
    height: 40,
  })
  .blur(5)
  .toBuffer();

const buf = await sharp(src)
  .composite([
    { input: circle, left: Math.floor(w * 0.75), top: Math.floor(h * 0.81) },
    { input: marble, left: Math.floor(w * 0.58), top: Math.floor(h * 0.86) },
  ])
  .png()
  .toBuffer();

const m2 = await sharp(buf).metadata();

// Crop away Gemini corner watermark
const extract = {
  left: 32,
  top: 8,
  width: m2.width - 40,
  height: m2.height - 28,
};

await sharp(buf)
  .extract(extract)
  .resize(3000, null, { kernel: sharp.kernel.lanczos3 })
  .sharpen({ sigma: 0.7, m1: 0.4, m2: 0.3 })
  .jpeg({ quality: 95, mozjpeg: true })
  .toFile("public/images/hero/hero-2k.jpg");

await sharp(buf)
  .extract(extract)
  .resize(3000, null, { kernel: sharp.kernel.lanczos3 })
  .webp({ quality: 95 })
  .toFile("public/images/hero/hero-2k.webp");

await sharp(buf).extract(extract).png().toFile("public/images/hero/hero.png");

const finalMeta = await sharp("public/images/hero/hero-2k.jpg").metadata();
await sharp("public/images/hero/hero-2k.jpg")
  .extract({ left: 0, top: finalMeta.height - 100, width: 100, height: 100 })
  .jpeg()
  .toFile("public/images/hero/_check-bl.jpg");
await sharp("public/images/hero/hero-2k.jpg")
  .extract({
    left: Math.floor(finalMeta.width * 0.72),
    top: Math.floor(finalMeta.height * 0.78),
    width: 220,
    height: 180,
  })
  .jpeg()
  .toFile("public/images/hero/_check-bowl.jpg");

console.log("final", finalMeta.width, finalMeta.height);
