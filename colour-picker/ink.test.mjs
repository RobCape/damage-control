import assert from 'node:assert/strict'
import test from 'node:test'
import { fps, inkArea, inkMatrix, inks } from './ink.ts'

// Apply the four matrix rows to one opaque sRGB pixel, then composite over it.
function recolour(hex, rgb) {
  const matrix = inkMatrix(hex).split(' ').map(Number)
  assert.equal(matrix.length, 20)
  const input = [...rgb, 1, 1]
  const [r, g, b, alpha] = [0, 5, 10, 15].map(start => {
    const sum = input.reduce((total, sample, i) => total + matrix[start + i] * sample, 0)
    return Math.max(0, Math.min(1, sum))
  })
  return [r, g, b].map((channel, i) => channel * alpha + rgb[i] * (1 - alpha))
}

test('neutral cotton, black ink and cool steel survive the filter', () => {
  for (const [, hex] of inks) {
    for (const pixel of [[1, 1, 1], [0, 0, 0], [0.5, 0.5, 0.5], [0.1, 0.2, 0.25]]) {
      assert.deepEqual(recolour(hex, pixel), pixel)
    }
  }
})

test('pure red takes the requested colour and darker droplets retain their shading', () => {
  assert.deepEqual(recolour('#175BFF', [1, 0, 0]), [23 / 255, 91 / 255, 1])
  assert.deepEqual(recolour('#00FFFF', [0.5, 0, 0]), [0, 0.5, 0.5])
})

test('the mask changes at each cut, including when seeking backwards', () => {
  assert.equal(fps, 24)
  for (const [start, end, shot] of [
    [282, 323, 'off'], [252, 281, 'tee'], [234, 251, 'macro'],
    [174, 233, 'tee'], [150, 173, 'macro'], [114, 149, 'spray'], [0, 113, 'off'],
  ]) {
    for (let frame = start; frame <= end; frame++) {
      assert.equal(inkArea(frame / fps), shot, 'frame ' + frame)
    }
  }
})
