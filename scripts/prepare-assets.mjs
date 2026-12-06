import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = process.argv[2] || path.join(root, "design/reference.jpg");
const destination = path.join(root, "public/images");
const metadata = await sharp(source).metadata();
const scaleX = metadata.width / 1024;
const scaleY = metadata.height / 1536;
const regions = {
  "category-rings": [31, 603, 118, 85],
  "category-necklaces": [160, 603, 112, 85],
  "category-earrings": [282, 603, 111, 85],
  "category-bracelets": [405, 603, 110, 85],
  "category-pendants": [524, 603, 111, 85],
  "category-chains": [645, 603, 109, 85],
  "category-diamonds": [765, 603, 108, 85],
  "category-bangles": [883, 603, 112, 85],
  "collection-ring": [199, 802, 145, 126],
  "collection-earrings": [518, 844, 154, 82],
  "collection-pendant": [861, 802, 137, 126],
  "product-necklace": [56, 986, 171, 83],
  "product-earrings": [242, 986, 174, 83],
  "product-bracelet": [431, 986, 174, 83],
  "product-pendant": [622, 986, 172, 83],
  "product-ring": [812, 986, 158, 83],
  "gift-artwork": [600, 1163, 398, 95],
  "footer-wave-left": [0, 1432, 225, 104],
  "footer-wave-right": [824, 1432, 200, 104],
};

await Promise.all(
  Object.entries(regions).map(async ([name, [left, top, width, height]]) => {
    await sharp(source)
      .extract({
        left: Math.round(left * scaleX),
        top: Math.round(top * scaleY),
        width: Math.round(width * scaleX),
        height: Math.round(height * scaleY),
      })
      .resize({ width: width * 3, kernel: sharp.kernel.lanczos3 })
      .webp({ quality: 94 })
      .toFile(path.join(destination, `${name}.webp`));
  }),
);
const heroSource = path.join(destination, "hero.jpg");
const hero = await sharp(heroSource).metadata();
const left = Math.round(hero.width * 0.3375);
await Promise.all(
  [640, 1040].map((width) =>
    sharp(heroSource)
      .extract({ left, top: 0, width: hero.width - left, height: hero.height })
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 86 })
      .toFile(path.join(destination, `hero-detail-${width}.webp`)),
  ),
);
process.stdout.write(
  `Prepared ${Object.keys(regions).length} reference assets and 2 responsive hero images.\n`,
);
