import { useEffect, useState } from 'react'

export const QUERY_DARK = '(prefers-color-scheme: dark)'
export const QUERY_STILL = '(prefers-reduced-motion: reduce)'

/** Subscribe to a media query, with a synchronous first read. */
export function useMedia(query: string, initial: () => boolean): boolean {
  const [matches, setMatches] = useState(initial)
  useEffect(() => {
    const list = window.matchMedia?.(query)
    if (!list) return
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches)
    list.addEventListener('change', onChange)
    return () => list.removeEventListener('change', onChange)
  }, [query])
  return matches
}

const clockFormat = () =>
  new Date().toLocaleTimeString('zh-CN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

/** Local time, ticking once a second — the footer's only moving part. */
export function useClock(): string {
  const [time, setTime] = useState(clockFormat)
  useEffect(() => {
    const id = window.setInterval(() => setTime(clockFormat()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

let webglSupport: boolean | null = null

/** The Aurora backdrop needs WebGL2; everything else degrades to CSS. */
export function supportsWebGL2(): boolean {
  if (webglSupport !== null) return webglSupport
  try {
    const probe = document.createElement('canvas').getContext('webgl2')
    probe?.getExtension('WEBGL_lose_context')?.loseContext()
    webglSupport = Boolean(probe)
  } catch {
    webglSupport = false
  }
  return webglSupport
}
