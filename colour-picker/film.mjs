// Use the public release, or keep a local render placed here by the reader.
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'

const target = new URL('./public/DAMAGE-CONTROL.mp4', import.meta.url)
const release = 'https://github.com/RobCape/damage-control/releases/download/v1.0.0/DAMAGE-CONTROL.mp4'
const expected = 'bfab8b75f6b516d84840e3fabb2dd73cae38ffc664271458735021615f206ef2'

if (!existsSync(target)) {
  console.log('Downloading DAMAGE CONTROL v1.0.0 (32 MB) from GitHub…')
  const response = await fetch(release)
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}. See README.md for the manual download.`)
  const film = new Uint8Array(await response.arrayBuffer())
  if (createHash('sha256').update(film).digest('hex') !== expected) {
    throw new Error('Unexpected film checksum. No file was written.')
  }
  await writeFile(target, film, { flag: 'wx' })
}
