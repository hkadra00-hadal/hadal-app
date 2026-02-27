// Generates iOS splash screen PNGs using Node.js + Canvas API via a small script.
// Run with: node scripts/generate-splash.js
// Requires: nothing — uses only built-in macOS tools via child_process

const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const splashDir = path.join(__dirname, '../public/splash')
if (!fs.existsSync(splashDir)) fs.mkdirSync(splashDir, { recursive: true })

// All required iOS splash sizes [width, height]
const sizes = [
  [1290, 2796], // iPhone 14 Pro Max
  [1179, 2556], // iPhone 14 Pro
  [1284, 2778], // iPhone 14 Plus / 13 Pro Max
  [1170, 2532], // iPhone 14 / 13 / 12
  [1125, 2436], // iPhone 13 mini / SE 3rd
  [1242, 2208], // iPhone 8 Plus
  [750, 1334],  // iPhone SE 2nd / 8
]

for (const [w, h] of sizes) {
  const filename = `splash-${w}x${h}.png`
  const outPath = path.join(splashDir, filename)
  const svgPath = path.join(splashDir, `${filename}.svg`)

  // Icon center coords
  const cx = w / 2
  const cy = h / 2

  // Scale icon relative to screen width (about 30% of width)
  const iconSize = Math.round(w * 0.28)
  const halfIcon = iconSize / 2

  // Speech bubble proportions (same as icon.svg, scaled)
  const bubbleX = cx - halfIcon + (iconSize * 0.1)
  const bubbleY = cy - halfIcon + (iconSize * 0.1)
  const bubbleW = iconSize * 0.78
  const bubbleH = iconSize * 0.55
  const bubbleR = iconSize * 0.12

  const dotR = iconSize * 0.058
  const dot1x = cx - iconSize * 0.15
  const dot2x = cx
  const dot3x = cx + iconSize * 0.15
  const dotY = cy + iconSize * 0.04

  const tailPath = `M ${cx - iconSize*0.1} ${cy + iconSize*0.18} L ${cx - iconSize*0.23} ${cy + iconSize*0.38} L ${cx + iconSize*0.04} ${cy + iconSize*0.22}`

  // Word mark position
  const wordY = cy + halfIcon + (iconSize * 0.22)
  const fontSize = Math.round(iconSize * 0.22)

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <rect width="${w}" height="${h}" fill="#6B4C2A"/>
  <!-- Centered speech bubble icon -->
  <rect x="${bubbleX}" y="${bubbleY}" width="${bubbleW}" height="${bubbleH}" rx="${bubbleR}" fill="#F5ECD7"/>
  <path d="${tailPath}" fill="#F5ECD7"/>
  <circle cx="${dot1x}" cy="${dotY}" r="${dotR}" fill="#C4A882"/>
  <circle cx="${dot2x}" cy="${dotY}" r="${dotR}" fill="#C4A882"/>
  <circle cx="${dot3x}" cy="${dotY}" r="${dotR}" fill="#C4A882"/>
  <!-- Wordmark -->
  <text x="${cx}" y="${wordY}" font-family="Georgia, serif" font-weight="bold" font-size="${fontSize}" fill="#F5ECD7" text-anchor="middle" letter-spacing="-1">Hadal</text>
  <!-- Tagline -->
  <text x="${cx}" y="${wordY + fontSize * 0.85}" font-family="Arial, sans-serif" font-size="${Math.round(fontSize * 0.38)}" fill="#C4A882" text-anchor="middle">Ku hadal Ingiriisi</text>
</svg>`

  fs.writeFileSync(svgPath, svg)
  execSync(`sips -s format png "${svgPath}" --out "${outPath}" 2>/dev/null`)
  fs.unlinkSync(svgPath)
  console.log(`Generated ${filename}`)
}

console.log('All splash screens generated.')
