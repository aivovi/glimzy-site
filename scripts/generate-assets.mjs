import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import { chromium } from 'playwright-core';

const base = process.argv[2] ?? 'http://localhost:4321';

const svg = await readFile('public/favicon.svg');
await sharp(svg, { density: 288 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
const png32 = await sharp(svg, { density: 288 }).resize(32, 32).png().toBuffer();
const png16 = await sharp(svg, { density: 288 }).resize(16, 16).png().toBuffer();
await writeFile('public/favicon.ico', await pngToIco([png16, png32]));
console.log('icons written: apple-touch-icon.png, favicon.ico');

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
  });
  await page.goto(`${base}/og`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const shot = await page.screenshot({ type: 'png' });
  await sharp(shot).resize(1200, 630).jpeg({ quality: 88, mozjpeg: true }).toFile('public/og.jpg');
  console.log('og.jpg written (1200x630)');
} finally {
  await browser.close();
}
