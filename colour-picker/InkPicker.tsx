import { useRef, useState } from 'react'
import { Check, ChevronDown, Pipette } from 'lucide-react'
import { inks } from './ink'

export default function InkPicker({ ink, change }: { ink: string; change: (hex: string) => void }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <div onKeyDown={e => {
      if (open && e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }}>
      <p>Generating a new clip costs time and money. With code, I can change the ink as it plays.
        <span className="enhanced"> Try it{' '}
          <button ref={trigger} type="button" className="damage-ink" aria-expanded={open}
            aria-controls="ink-options" aria-label={'Change paint colour, ' + ink}
            onClick={() => setOpen(!open)}>
            <span style={{ backgroundColor: ink }} />{ink}<ChevronDown size={15} aria-hidden />
          </button>
        </span>
      </p>
      <div id="ink-options" hidden={!open} role="group" aria-label="Paint colour">
        {inks.map(([name, hex]) => (
          <button type="button" key={hex} aria-pressed={ink === hex} aria-label={name}
            title={name} onClick={() => change(hex)}>
            <span style={{ backgroundColor: hex }}>
              {ink === hex && <Check aria-hidden size={17} strokeWidth={3} />}
            </span>
          </button>
        ))}
        <label title="Custom colour">
          <Pipette size={18} aria-hidden />
          <input type="color" aria-label="Custom paint colour" value={ink.toLowerCase()}
            onChange={e => change(e.target.value.toUpperCase())} />
        </label>
      </div>
    </div>
  )
}
