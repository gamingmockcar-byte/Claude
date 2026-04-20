import React from 'react'
import { useCountdown } from '../hooks/useCountdown'

interface Props {
  target: Date
  compact?: boolean
}

export default function CountdownTimer({ target, compact }: Props) {
  const { days, hours, minutes, seconds, expired } = useCountdown(target)

  if (expired) {
    return (
      <span className="text-aura-red font-bold text-sm">ENDED</span>
    )
  }

  if (compact) {
    return (
      <span className="font-display font-bold text-aura-gold text-sm tabular-nums">
        {days > 0 ? `${days}d ` : ''}{String(hours).padStart(2,'0')}:{String(minutes).padStart(2,'0')}:{String(seconds).padStart(2,'0')}
      </span>
    )
  }

  const blocks = days > 0
    ? [{ v: days, l: 'DAYS' }, { v: hours, l: 'HRS' }, { v: minutes, l: 'MIN' }, { v: seconds, l: 'SEC' }]
    : [{ v: hours, l: 'HRS' }, { v: minutes, l: 'MIN' }, { v: seconds, l: 'SEC' }]

  return (
    <div className="flex items-center gap-1.5">
      {blocks.map(({ v, l }, i) => (
        <React.Fragment key={l}>
          <div className="flex flex-col items-center">
            <div className="bg-aura-card border border-aura-border rounded-lg px-2.5 py-1.5 min-w-[42px] text-center">
              <span className="font-display font-black text-aura-gold text-lg tabular-nums leading-none">
                {String(v).padStart(2, '0')}
              </span>
            </div>
            <span className="text-[9px] font-bold text-gray-500 mt-0.5 tracking-widest">{l}</span>
          </div>
          {i < blocks.length - 1 && (
            <span className="font-bold text-aura-gold text-lg pb-3">:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
