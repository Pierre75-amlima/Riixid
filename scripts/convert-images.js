// Usage: install sharp (npm i -D sharp) and run `node scripts/convert-images.js`
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = path.join(__dirname, '..', 'public', 'covers');
const sizes = [480, 768, 1200];
const formats = ['avif', 'webp'];

async function processFile(file) {
  const ext = path.extname(file);
  const name = path.basename(file, ext);
  const input = path.join(inputDir, file);
  for (const size of sizes) {
    for (const fmt of formats) {
      const outName = `${name}-${size}.${fmt}`;
      const outPath = path.join(inputDir, outName);
      if (fs.existsSync(outPath)) continue;
      try {
        await sharp(input).resize({ width: size }).toFormat(fmt, { quality: 80 }).toFile(outPath);
        console.log('Written', outName);
      } catch (err) {
        console.error('Error processing', input, err.message || err);
      }
    }
  }
}

async function main() {
  if (!fs.existsSync(inputDir)) {
    console.error('Covers folder not found:', inputDir);
    process.exit(1);
  }
  const files = fs.readdirSync(inputDir).filter((f) => /\.(jpe?g|png|jfif)$/i.test(f));
  for (const f of files) await processFile(f);
}

main().catch((e) => { console.error(e); process.exit(1); });
