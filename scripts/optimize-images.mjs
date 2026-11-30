// Generates responsive WebP files and the social-share image from assets/.
// To add a photo: drop it in assets/, add a line below, run `npm run images`,
// then reference it by name in content/site.ts.
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = (file) => path.join(root, "assets", file);
const out = (file) => path.join(root, "public", "images", file);
const WIDTHS = [400, 640, 960, 1280];

// The AJA renders have a phone/logo banner baked into the bottom: cut it off.
const BANNERLESS = { left: 0, top: 0, width: 1280, height: 720 };

const images = {
  "food-truck-yellow": { file: "food-truck-yellow.jpg", crop: BANNERLESS, patch: true },
  "food-truck-blue": { file: "food-truck-blue.jpg", crop: BANNERLESS, patch: true },
  "food-truck-silver": { file: "food-truck-silver.jpg", crop: BANNERLESS, patch: true },
  "food-truck-teal": { file: "food-truck-teal.jpg", crop: BANNERLESS, patch: true },
  "exhibition-booth": { file: "exhibition-booth.jpg" },
  "bicycle-coffee-cart": { file: "bicycle-coffee-cart.jpg" },
  "waffle-kiosk": { file: "waffle-kiosk.jpg" },
  "truck-interior": { file: "truck-interior.jpg" },
  "trailer-photo": { file: "trailer-photo.jpg" },
  // Social post: keep only the truck, without the headline and logo strip.
  "coffee-truck": { file: "coffee-truck.png", crop: { left: 0, top: 400, width: 1242, height: 700 } },
  // Old hero banner: keep only the photographed truck.
  "street-food-truck": { file: "street-food-truck.png", crop: { left: 960, top: 0, width: 680, height: 589 } },
  "manager-ahmed": { file: "manager-ahmed.jpg" },
};

// Covers what is left of the baked-in banner (its logo and shadow reach above
// the crop line) by stretching the clean background row just above it.
async function removeBannerTop(buffer) {
  const { width, height } = await sharp(buffer).metadata();
  const top = 688;
  const strip = await sharp(buffer)
    .extract({ left: 0, top: top - 2, width, height: 1 })
    .resize(width, height - top, { fit: "fill" })
    .toBuffer();
  // Only the logo / banner zone on the left needs covering; wheels and steps stay.
  const patch = await sharp(strip).extract({ left: 150, top: 0, width: 300, height: height - top }).toBuffer();
  return sharp(buffer).composite([{ input: patch, left: 150, top }]).toBuffer();
}

for (const [name, { file, crop, patch }] of Object.entries(images)) {
  let buffer = await sharp(src(file)).toBuffer();
  if (crop) buffer = await sharp(buffer).extract(crop).toBuffer();
  if (patch) buffer = await removeBannerTop(buffer);
  for (const width of WIDTHS) {
    await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(out(`${name}-${width}.webp`));
  }
}

// Open Graph image: logo + truck, 1200x630.
const logo = await sharp(path.join(root, "public/images/logo.svg"), { density: 220 })
  .resize({ width: 380 })
  .png()
  .toBuffer();
const truck = await sharp(out("food-truck-yellow-1280.webp")).resize({ width: 700 }).toBuffer();

await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#fafaf7" } })
  .composite([
    { input: { create: { width: 1200, height: 24, channels: 3, background: "#027050" } }, left: 0, top: 606 },
    { input: truck, left: 40, top: 108 },
    { input: logo, left: 780, top: 180 },
  ])
  .jpeg({ quality: 85 })
  .toFile(out("og.jpg"));

await sharp(path.join(root, "app/icon.svg"), { density: 300 })
  .resize(180, 180)
  .flatten({ background: "#ffffff" })
  .png()
  .toFile(path.join(root, "app/apple-icon.png"));

console.log("Images written to public/images");
