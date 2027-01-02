import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { RADIO_TRACK } from '@/data/radio.constants'
import { trackEvent } from '@/lib/analytics'
import { lookupPreviewUrl } from '@/lib/itunes'

export type RadioStatus = 'off' | 'on' | 'failed'

export interface Radio {
  status: RadioStatus
  prepare: () => void
  toggle: () => void
  /** Stops and hands focus back to the control that started the music. */
  dismiss: () => void
}

export function useRadio(): Radio {
  const [status, setStatus] = useState<RadioStatus>('off')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const previewRef = useRef<Promise<string> | null>(null)
  const triggerRef = useRef<Element | null>(null)
  // Each press starts a new session, so a slow lookup can't start music after Stop.
  const sessionRef = useRef(0)

  const loadPreview = useCallback(() => {
    previewRef.current ??= lookupPreviewUrl(RADIO_TRACK.itunesId)
    return previewRef.current
  }, [])

  // iOS only allows play() right after a tap, so the address is looked up before it.
  const prepare = useCallback(() => {
    loadPreview().catch(() => {
      previewRef.current = null
    })
  }, [loadPreview])

  const stop = useCallback(() => {
    sessionRef.current += 1
    audioRef.current?.pause()
    setStatus('off')
  }, [])

  const play = useCallback(async () => {
    const session = ++sessionRef.current
    triggerRef.current = document.activeElement
    setStatus('on')
    trackEvent('player_play', {
      track_title: RADIO_TRACK.title,
      track_artist: RADIO_TRACK.artist,
    })
    try {
      const previewUrl = await loadPreview()
      if (session !== sessionRef.current) return
      if (!audioRef.current) {
        audioRef.current = new Audio(previewUrl)
        audioRef.current.addEventListener('ended', stop)
      }
      await audioRef.current.play()
    } catch {
      if (session !== sessionRef.current) return
      previewRef.current = null
      audioRef.current = null
      setStatus('failed')
    }
  }, [loadPreview, stop])

  const toggle = useCallback(() => {
    if (status === 'on') stop()
    else void play()
  }, [status, play, stop])

  const dismiss = useCallback(() => {
    stop()
    if (triggerRef.current instanceof HTMLElement) {
      triggerRef.current.focus({ preventScroll: true })
    }
  }, [stop])

  useEffect(
    () => () => {
      sessionRef.current += 1
      audioRef.current?.pause()
    },
    [],
  )

  return useMemo(() => ({ status, prepare, toggle, dismiss }), [status, prepare, toggle, dismiss])
}
