import { StopIcon } from '@/components/icons'
import { RADIO_TRACK } from '@/data/radio.constants'
import type { Radio } from '@/hooks/use-radio'

export function RadioPlayer({ radio }: { radio: Radio }) {
  const visibility = radio.status === 'off' ? 'invisible translate-y-[160%]' : ''

  return (
    <div
      role="region"
      aria-label="Music preview"
      className={`fixed right-6 bottom-6 z-40 flex items-center gap-3.5 rounded-panel border border-line bg-screen py-2.5 pr-5 pl-2.5 text-meta leading-tight text-amber-dim shadow-float transition-[translate,visibility] duration-300 ease-settle ${visibility}`}
    >
      <button
        type="button"
        aria-label={radio.status === 'failed' ? 'Dismiss' : 'Stop'}
        onClick={radio.dismiss}
        className="grid size-11 place-items-center rounded-control bg-raised text-ink"
      >
        <StopIcon className="size-3.5" />
      </button>
      <div>
        <b className="block text-base font-semibold text-amber">{RADIO_TRACK.title}</b>
        <span aria-live="polite">
          {radio.status === 'failed' ? 'Preview unavailable. Try again later.' : RADIO_TRACK.artist}
        </span>
      </div>
    </div>
  )
}
