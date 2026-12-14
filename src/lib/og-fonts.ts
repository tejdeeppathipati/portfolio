import { readFile } from "node:fs/promises";
import path from "node:path";

function toArrayBuffer(buffer: Buffer) {
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength
  ) as ArrayBuffer;
}

export async function getOgFontData() {
  try {
    const fontsDirectory = path.join(process.cwd(), "public", "fonts");
    const [cabinetGrotesk, clashDisplay] = await Promise.all([
      readFile(path.join(fontsDirectory, "CabinetGrotesk-Medium.ttf")),
      readFile(path.join(fontsDirectory, "ClashDisplay-Semibold.ttf")),
    ]);

    return {
      cabinetGrotesk: toArrayBuffer(cabinetGrotesk),
      clashDisplay: toArrayBuffer(clashDisplay),
    };
  } catch (error) {
    console.error("Failed to load Open Graph fonts:", error);
    return null;
  }
}
