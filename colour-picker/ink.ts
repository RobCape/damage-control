export const fps = 24

export const inks = [
  ['Original red', '#FF3103'],
  ['Electric blue', '#175BFF'],
  ['Lab lime', '#C3FB27'],
  ['Hot pink', '#FF168F'],
  ['Sun yellow', '#FFCC00'],
]
export const original = inks[0][1]

// In sRGB, the red channel gives the ink's lighting. Retain neutral reflections
// and use excess red for coverage, so whites, blacks and shadows stay intact.
export function inkMatrix(hex: string) {
  const rows = [1, 3, 5].map(i => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255
    const neutral = (1 - channel) / 2
    return [channel, neutral, neutral, 0, 0].join(' ')
  })
  // Last row is alpha. Neutral pixels are transparent. Strong red is opaque.
  return [...rows, '11 -11 0 0 -0.28'].join(' ')
}

// Limit the mask to the tee and spray, away from the red fixtures and neck tag.
export function inkArea(seconds: number) {
  const frame = Math.floor(seconds * fps + 0.001)
  if (frame < 114 || frame >= 282) return 'off'
  if (frame < 150) return 'spray'
  if (frame < 174 || (frame >= 234 && frame < 252)) return 'macro'
  return 'tee'
}
