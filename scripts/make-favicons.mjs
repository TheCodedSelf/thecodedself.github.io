// Rebuilds the site's raster icons from the master public/favicon.svg, so the tab icon, the legacy /favicon.ico
// and the iOS home-screen icon always show the same design. Run by hand (`npm run favicons`) after editing the SVG.
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const publicDir = new URL("../public/", import.meta.url);
const masterIcon = new URL("favicon.svg", publicDir).pathname;
const tileColor = "#1c1d1f";

const renderPng = (size) => sharp(masterIcon, { density: 600 }).resize(size, size).png().toBuffer();

// An ICO file is a small directory of images; every browser that still asks for /favicon.ico accepts PNG entries.
const icoFromPngs = (entries) => {
  const header = Buffer.alloc(6 + entries.length * 16);
  header.writeUInt16LE(1, 2); // image type: icon
  header.writeUInt16LE(entries.length, 4);
  let offset = header.length;
  entries.forEach(({ size, png }, index) => {
    const entry = 6 + index * 16;
    header.writeUInt8(size, entry); // width (sizes here are all below 256)
    header.writeUInt8(size, entry + 1); // height
    header.writeUInt16LE(1, entry + 4); // colour planes
    header.writeUInt16LE(32, entry + 6); // bits per pixel
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...entries.map(({ png }) => png)]);
};

const icoSizes = [16, 32, 48];
const icoEntries = await Promise.all(icoSizes.map(async (size) => ({ size, png: await renderPng(size) })));
writeFileSync(new URL("favicon.ico", publicDir), icoFromPngs(icoEntries));

// iOS rounds home-screen icons itself and shows transparent corners as black, so fill the corners with the tile colour.
const appleTouchIcon = await sharp(await renderPng(180)).flatten({ background: tileColor }).png().toBuffer();
writeFileSync(new URL("apple-touch-icon.png", publicDir), appleTouchIcon);

console.log(`Wrote favicon.ico (${icoSizes.join(", ")}px) and apple-touch-icon.png (180px) from favicon.svg`);
