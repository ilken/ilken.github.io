import { useCallback, useEffect, useRef, useState } from 'react'

import { RADIO_TRACK } from '@/data/radio.constants'
import { trackEvent } from '@/lib/analytics'
import { lookupPreviewUrl } from '@/lib/itunes'

export type RadioStatus = 'off' | 'on' | 'failed'

export interface Radio {
  status: RadioStatus
  toggle: () => void
  stop: () => void
}

export function useRadio(): Radio {
  const [status, setStatus] = useState<RadioStatus>('off')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  // Each press starts a new session, so a slow lookup can't start music after Stop.
  const sessionRef = useRef(0)

  const stop = useCallback(() => {
    sessionRef.current += 1
    audioRef.current?.pause()
    setStatus('off')
  }, [])

  const play = useCallback(async () => {
    const session = ++sessionRef.current
    setStatus('on')
    trackEvent('player_play', {
      track_title: RADIO_TRACK.title,
      track_artist: RADIO_TRACK.artist,
    })
    try {
      const previewUrl = audioRef.current?.src ?? (await lookupPreviewUrl(RADIO_TRACK.itunesId))
      if (session !== sessionRef.current) return
      if (!audioRef.current) {
        audioRef.current = new Audio(previewUrl)
        audioRef.current.addEventListener('ended', stop)
      }
      await audioRef.current.play()
    } catch {
      if (session === sessionRef.current) setStatus('failed')
    }
  }, [stop])

  const toggle = useCallback(() => {
    if (status === 'off') void play()
    else stop()
  }, [status, play, stop])

  useEffect(
    () => () => {
      sessionRef.current += 1
      audioRef.current?.pause()
    },
    [],
  )

  return { status, toggle, stop }
}
