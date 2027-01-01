import sharp from "sharp";
import path from "node:path";

const publicDir = path.resolve("public");

// 1200x630 custom Open Graph card (Carbone et laiton, zero external dependency)
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#111110" />
      <stop offset="60%" stop-color="#161513" />
      <stop offset="100%" stop-color="#1e1b16" />
    </linearGradient>
    <radialGradient id="glow" cx="82%" cy="22%" r="48%">
      <stop offset="0%" stop-color="#d99a4e" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#d99a4e" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1" />
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)" />
  <rect width="1200" height="630" fill="url(#grid)" />
  <rect width="1200" height="630" fill="url(#glow)" />

  <!-- Outer brass hairline frame -->
  <rect x="40" y="40" width="1120" height="550" rx="22" fill="none" stroke="#d99a4e" stroke-opacity="0.32" stroke-width="1.5" />

  <!-- Top GET badge + route label -->
  <rect x="92" y="96" width="66" height="34" rx="7" fill="#d99a4e" fill-opacity="0.14" stroke="#d99a4e" stroke-opacity="0.55" stroke-width="1.5" />
  <text x="125" y="119" text-anchor="middle" fill="#d99a4e" font-family="ui-monospace, monospace" font-size="16" font-weight="700" letter-spacing="1.5">GET</text>
  <text x="176" y="119" fill="#a19e95" font-family="ui-monospace, monospace" font-size="20">jojo/portfolio</text>

  <!-- Right monogram JH -->
  <rect x="960" y="92" width="144" height="144" rx="26" fill="#191917" stroke="#d99a4e" stroke-opacity="0.4" stroke-width="1.5" />
  <text x="1032" y="182" text-anchor="middle" fill="#d99a4e" font-family="ui-monospace, monospace" font-size="56" font-weight="700" letter-spacing="-2">JH</text>

  <!-- Role -->
  <text x="92" y="250" fill="#d99a4e" font-family="ui-monospace, monospace" font-size="22" font-weight="600" letter-spacing="0.5">Développeur Backend | L3 GLSI</text>

  <!-- Name -->
  <text x="92" y="330" fill="#eceae4" font-family="system-ui, -apple-system, sans-serif" font-size="64" font-weight="700" letter-spacing="-1.5">Yao Josué HOUNKPATI</text>

  <!-- Motto -->
  <text x="92" y="392" fill="#eceae4" fill-opacity="0.88" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="500">Comprendre, tester, concevoir.</text>

  <!-- Divider -->
  <line x1="92" y1="448" x2="1108" y2="448" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1.5" />

  <!-- Core stack chips -->
  <text x="92" y="505" fill="#a19e95" font-family="ui-monospace, monospace" font-size="20">Python / FastAPI / Django / PostgreSQL / Docker / TypeScript</text>
  <text x="1108" y="505" text-anchor="end" fill="#d99a4e" font-family="ui-monospace, monospace" font-size="18">Lomé, Togo</text>
</svg>`;

// 180x180 Apple Touch Icon
const appleIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="38" fill="#111110" />
  <rect x="8" y="8" width="164" height="164" rx="32" fill="none" stroke="#d99a4e" stroke-opacity="0.45" stroke-width="4" />
  <text x="90" y="110" text-anchor="middle" fill="#d99a4e" font-family="ui-monospace, monospace" font-size="70" font-weight="700" letter-spacing="-3">JH</text>
</svg>`;

await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9, palette: true }).toFile(path.join(publicDir, "og-image.png"));
await sharp(Buffer.from(appleIconSvg)).png({ compressionLevel: 9, palette: true }).toFile(path.join(publicDir, "apple-touch-icon.png"));

console.log("Generated public/og-image.png (1200x630) and public/apple-touch-icon.png (180x180)");
