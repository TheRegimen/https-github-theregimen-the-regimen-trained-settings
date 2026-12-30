const fs = require('node:fs')
const path = require('node:path')
const sharp = require('sharp')

const projectRoot = path.resolve(__dirname, '..')
const sourceRoot = path.resolve(projectRoot, '..')
const outputDir = path.join(projectRoot, 'output', 'google-business-profile')

const colors = {
  ink: '#06080b',
  blue: '#4f74b2',
  white: '#ffffff',
}

async function createLogo() {
  const wordmark = await sharp(path.join(sourceRoot, 'assets', 'logo.png'))
    .extract({ left: 18, top: 165, width: 1095, height: 280 })
    .resize({ width: 1000 })
    .negate({ alpha: false })
    .png()
    .toBuffer()

  const wordmarkMeta = await sharp(wordmark).metadata()

  await sharp({
    create: {
      width: 1200,
      height: 1200,
      channels: 4,
      background: colors.ink,
    },
  })
    .composite([
      {
        input: wordmark,
        left: Math.round((1200 - wordmarkMeta.width) / 2),
        top: Math.round((1200 - wordmarkMeta.height) / 2),
      },
    ])
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(path.join(outputDir, 'the-regimen-logo-1200.png'))
}

async function createCover() {
  const width = 1600
  const height = 900

  const photo = await sharp(
    path.join(projectRoot, 'public', 'media', 'v1', 'group-classes-1920.webp'),
  )
    .resize({ width, height, fit: 'cover', position: 'centre' })
    .modulate({ brightness: 0.96, saturation: 0.94 })
    .sharpen({ sigma: 0.55 })
    .toBuffer()

  const gradient = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="48%" stop-color="${colors.ink}" stop-opacity="0"/>
          <stop offset="76%" stop-color="${colors.ink}" stop-opacity="0.66"/>
          <stop offset="100%" stop-color="${colors.ink}" stop-opacity="0.94"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#shade)"/>
      <rect x="685" y="674" width="230" height="8" rx="4" fill="${colors.blue}"/>
      <text x="800" y="874" text-anchor="middle" fill="${colors.white}"
        font-family="Arial, Helvetica, sans-serif" font-size="27" font-weight="700"
        letter-spacing="4">COACH-LED FUNCTIONAL FITNESS • WYLIE, TEXAS</text>
    </svg>
  `)

  const wordmark = await sharp(path.join(sourceRoot, 'assets', 'logo.png'))
    .extract({ left: 18, top: 165, width: 1095, height: 280 })
    .resize({ width: 560 })
    .negate({ alpha: false })
    .png()
    .toBuffer()

  const wordmarkMeta = await sharp(wordmark).metadata()

  await sharp(photo)
    .composite([
      { input: gradient, left: 0, top: 0 },
      {
        input: wordmark,
        left: Math.round((width - wordmarkMeta.width) / 2),
        top: 704,
      },
    ])
    .jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true })
    .toFile(path.join(outputDir, 'the-regimen-cover-1600x900.jpg'))
}

async function main() {
  fs.mkdirSync(outputDir, { recursive: true })
  await Promise.all([createLogo(), createCover()])
  console.log(`Generated Google Business Profile assets in ${outputDir}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
