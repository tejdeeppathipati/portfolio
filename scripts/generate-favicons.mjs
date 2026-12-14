import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const sharp = require(require.resolve("sharp", { paths: [require.resolve("next")] }));
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(path.join(root, "assets/favicon-source.png"));

// Keep the supplied artwork and framing; only resize it for each icon size.
const png = (size) => sharp(source).resize(size, size).ensureAlpha().png({ compressionLevel: 9 }).toBuffer();
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;

for (const [index, size] of sizes.entries()) {
  const entry = 6 + index * 16;
  header[entry] = size;
  header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images[index].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += images[index].length;
}

await Promise.all([
  writeFile(path.join(root, "src/app/favicon.ico"), Buffer.concat([header, ...images])),
  png(512).then((data) => writeFile(path.join(root, "src/app/icon.png"), data)),
  png(180).then((data) => writeFile(path.join(root, "src/app/apple-icon.png"), data)),
]);

console.log("Generated favicon.ico (16/32/48px), icon.png (512px), and apple-icon.png (180px).");
