const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, 'public', 'images', 'portfolio');
const out = path.join(dir, 'out');
fs.mkdirSync(out, { recursive: true });

(async () => {
  const files = fs.readdirSync(dir).filter(f => /\.(png|jpe?g)$/i.test(f));

  for (const f of files) {
    const outName = f.replace(/\.\w+$/, '.jpg');

    await sharp(path.join(dir, f))
      .resize(800, 450, { fit: 'cover', position: 'left top' })
      .jpeg({ quality: 90 })
      .toFile(path.join(out, outName));

    console.log('done:', f, '->', outName);
  }
})();