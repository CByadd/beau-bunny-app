import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const assetsDir = './src/assets';

const filesToOptimize = [
  { name: 'hero-animals.png', outName: 'hero-animals.webp', width: 1200, quality: 75 },
  { name: 'logo.png', outName: 'logo.webp', width: 256, quality: 80 },
  { name: 'tned-icon.png', outName: 'tned-icon.webp', width: 128, quality: 80 },
  { name: 'IMG-20260604-WA0002.jpg', outName: 'IMG-20260604-WA0002.webp', width: 1000, quality: 75 },
  { name: 'IMG-20260604-WA0003.jpg', outName: 'IMG-20260604-WA0003.webp', width: 1000, quality: 75 },
  { name: 'IMG-20260604-WA0008.jpg', outName: 'IMG-20260604-WA0008.webp', width: 1000, quality: 75 },
  { name: 'IMG-20260604-WA0010.jpg', outName: 'IMG-20260604-WA0010.webp', width: 1000, quality: 75 },
];

async function run() {
  console.log('Starting image optimization...');
  for (const item of filesToOptimize) {
    const inputPath = path.join(assetsDir, item.name);
    const outputPath = path.join(assetsDir, item.outName);

    if (fs.existsSync(inputPath)) {
      const stats = fs.statSync(inputPath);
      console.log(`Optimizing ${item.name} (${(stats.size / 1024 / 1024).toFixed(2)} MB)...`);
      
      await sharp(inputPath)
        .resize({ width: item.width, withoutEnlargement: true })
        .webp({ quality: item.quality, effort: 6 })
        .toFile(outputPath);
        
      const outStats = fs.statSync(outputPath);
      console.log(`Saved ${item.outName} (${(outStats.size / 1024).toFixed(2)} KB) - Reduced by ${((1 - outStats.size / stats.size) * 100).toFixed(1)}%`);
    } else {
      console.warn(`File not found: ${inputPath}`);
    }
  }
  console.log('Image optimization completed!');
}

run().catch(console.error);
