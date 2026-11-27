// Turns the original photos in assets/photos into responsive WebP files in
// public/images, plus a manifest with each photo's size.
// Run with: npm run images
import sharp from "sharp";
import { readdir, mkdir, writeFile, rm } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "assets/photos");
const outDir = path.join(root, "public/images");
const manifestPath = path.join(root, "src/data/image-manifest.json");

const WIDTHS = [384, 640, 960, 1280, 1600, 2000];

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const files = (await readdir(srcDir)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const name = file.replace(/\.(jpe?g|png)$/i, "");
  const input = sharp(path.join(srcDir, file)).rotate();
  const { width, height } = await input.metadata();

  const widths = WIDTHS.filter((w) => w < width);
  widths.push(Math.min(width, 2000));

  for (const w of [...new Set(widths)]) {
    await input
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: w <= 640 ? 72 : 78, effort: 5 })
      .toFile(path.join(outDir, `${name}-${w}.webp`));
  }

  manifest[name] = {
    width,
    height,
    widths: [...new Set(widths)].sort((a, b) => a - b),
  };
  console.log(`✓ ${name} (${width}×${height}) → ${manifest[name].widths.join(", ")}`);
}

// Social share image (1200×630) from the evening temple photo
await sharp(path.join(srcDir, "alaukik-signage.jpg"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82 })
  .toFile(path.join(root, "public/og-image.jpg"));

// Icons from the logo
const logo = path.join(root, "assets/logo.png");
const ivory = { r: 20, g: 17, b: 15, alpha: 1 }; // dark tile behind the gold logo
for (const [size, file] of [
  [512, "icon-512.png"],
  [192, "icon-192.png"],
]) {
  await sharp(logo)
    .resize(Math.round(size * 0.8), Math.round(size * 0.8), { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: Math.round(size / 10), bottom: Math.round(size / 10), left: Math.round(size / 10), right: Math.round(size / 10), background: ivory })
    .resize(size, size)
    .png()
    .toFile(path.join(root, "public", file));
}
await sharp(logo).resize(140, 140, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).extend({ top: 20, bottom: 20, left: 20, right: 20, background: ivory }).png().toFile(path.join(root, "src/app/apple-icon.png"));
await sharp(logo).resize(64, 64, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(root, "src/app/icon.png"));
await sharp(logo).resize(400, 400, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(root, "public/logo.png"));

await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`\nWrote ${Object.keys(manifest).length} images to public/images`);

// Symbol-only crop of the logo for the header
await sharp(logo).extract({ left: 160, top: 88, width: 180, height: 174 }).resize({ height: 160 }).png().toFile(path.join(root, "public/logo-mark.png"));
console.log("✓ logo-mark");
