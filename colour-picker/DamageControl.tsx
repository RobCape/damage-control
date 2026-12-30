import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Play, Volume2, VolumeX } from 'lucide-react'
import InkPicker from './InkPicker'
import { fps, inkArea, inkMatrix, original } from './ink'

const chapters = [
  { name: 'Press', frame: 30 },
  { name: 'Paint', frame: 94 },
  { name: 'Wind', frame: 150 },
]
const source = './DAMAGE-CONTROL.mp4'

export default function DamageControl() {
  const video = useRef<HTMLVideoElement>(null)
  const pending = useRef<number | null>(null)
  const [take, setTake] = useState(0)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(true)
  const [failed, setFailed] = useState(false)
  const [active, setActive] = useState('')

  const [ink, setInk] = useState(original)
  const [area, setArea] = useState<ReturnType<typeof inkArea>>('spray')
  const custom = ink !== original

  // Follow presented frames, including seeks, without reading video pixels in JS.
  useEffect(() => {
    if (!started || !custom) return
    const player = video.current!
    const update = () => setArea(inkArea(player.currentTime))
    update()
    player.addEventListener('seeked', update)
    let id: number
    function next(_: number, frame: VideoFrameCallbackMetadata) {
      setArea(inkArea(frame.mediaTime))
      id = player.requestVideoFrameCallback(next)
    }
    if (typeof player.requestVideoFrameCallback === 'function') id = player.requestVideoFrameCallback(next)
    else player.addEventListener('timeupdate', update)
    return () => {
      if (id !== undefined) player.cancelVideoFrameCallback(id)
      player.removeEventListener('seeked', update)
      player.removeEventListener('timeupdate', update)
    }
  }, [started, custom])

  // The idle poster is a still from the spray shot.
  const shot = started ? area : 'spray'
  const bounds = shot === 'spray' ? { x: '19%', y: '0%', width: '61%', height: '100%' }
    : shot === 'tee' ? { x: '20%', y: '23%', width: '60%', height: '68%' }
    : { x: '0%', y: '0%', width: '100%', height: '100%' }

  function play(frame: number) {
    const player = video.current!
    setArea(inkArea(frame / fps))
    pending.current = frame / fps
    setStarted(true)
    setFailed(false)
    // Keep play inside the tap event, even when Safari has not loaded metadata yet.
    if (player.readyState >= 1) seek()
    player.play().catch((error) => {
      if (error.name !== 'AbortError') setFailed(true)
    })
  }

  function seek() {
    if (pending.current === null) return
    video.current!.currentTime = pending.current
    pending.current = null
  }

  return (
    <article className="damage" id="damage-control">
      <header>
        <span className="label">All code, no brakes 😂</span>
        <h1>DAMAGE CONTROL</h1>
        <p>Can you print a T-shirt by trying to destroy it?</p>
      </header>
      <div className="damage-player">
        <div className="damage-screen">
          {custom && (
            <svg width="0" height="0" aria-hidden="true" className="absolute">
              <filter id="damage-dye" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
                <feColorMatrix in="SourceGraphic" type="matrix" values={inkMatrix(ink)} {...bounds} />
                <feComposite in2="SourceGraphic" operator="over" x="0" y="0" width="100%" height="100%" result="painted" />
                {/* Put the original collar label back over the recoloured spray. */}
                {shot === 'spray' && <>
                  <feOffset in="SourceGraphic" x="46%" y="13%" width="8%" height="8%" />
                  <feComposite in2="painted" operator="over" x="0" y="0" width="100%" height="100%" />
                </>}
              </filter>
            </svg>
          )}
          <video
            key={take}
            ref={video}
            style={custom && shot !== 'off' ? { filter: 'url(#damage-dye)' } : undefined}
            aria-label="Damage Control, a white tee survives three tests that leave a graphic print"
            playsInline
            controls={started}
            muted={muted}
            preload="none"
            width={1920}
            height={1080}
            poster="./damage-control.webp"
            src={source}
            onLoadedMetadata={seek}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onError={() => setFailed(true)}
            onTimeUpdate={(e) => {
              const frame = Math.round(e.currentTarget.currentTime * fps)
              const current = chapters.find((chapter, i) =>
                frame >= chapter.frame && frame < (chapters[i + 1]?.frame ?? 210))
              setActive(current?.name ?? '')
            }}
            onEnded={() => {
              setStarted(false)
              setActive('')
              // Remount for a fresh poster. WebKit can clear a filtered video on load().
              setTake(n => n + 1)
            }}
          >
            <track kind="captions" label="English" srcLang="en" src="./damage-control.vtt" />
          </video>
          {!started && (
            <button type="button" className="damage-play enhanced" onClick={() => play(0)}>
              <span className="pill lime"><Play size={17} fill="currentColor" /> Play film · 0:14</span>
            </button>
          )}
        </div>
        <div className="damage-controls enhanced" role="group" aria-label="Jump to a test">
          {chapters.map(({ name, frame }) => (
            <button type="button" key={name} className="pill" aria-current={active === name ? 'step' : undefined}
              onClick={() => play(frame)}>{name}</button>
          ))}
          <button type="button" className="round" aria-label={muted ? 'Enable sound' : 'Mute sound'}
            title={muted ? 'Enable sound' : 'Mute sound'}
            onClick={() => { video.current!.muted = !muted; setMuted(!muted) }}>
            {muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
          </button>
        </div>
        {failed && <a className="line-link" href={source}>Open the film directly <ArrowUpRight /></a>}
      </div>
      <div className="damage-copy">
        <InkPicker ink={ink} change={setInk} />
        <p><strong>Written in <a href="https://blood-lang.org/">Blood</a> 🩸</strong><br /><a href="https://github.com/anomalyco/bloodshot">Bloodshot</a> rendered every fold and 6,100 paint droplets per cannon. I coded the sound and finished the cut in FFmpeg.</p>
        <p className="damage-credit">No AI video or image generation tools used.</p>
        <a className="line-link" href="https://github.com/RobCape/damage-control/tree/main/colour-picker">
          View code on GitHub <ArrowUpRight aria-hidden />
        </a>
      </div>
    </article>
  )
}
