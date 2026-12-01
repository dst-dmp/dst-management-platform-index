import { useEffect, useState } from 'react'

import { QUERY_DARK, useMedia } from './hooks'

export type ThemeMode = 'light' | 'dark' | 'system'
export type Resolved = 'dark' | 'light'

export const MODES: ThemeMode[] = ['light', 'dark', 'system']
export const MODE_LABEL: Record<ThemeMode, string> = { light: '浅色', dark: '深色', system: '跟随系统' }
export const THEME_COLOR: Record<Resolved, string> = { dark: '#06040f', light: '#ece7f8' }

const STORAGE_KEY = 'theme-mode'

const isMode = (value: unknown): value is ThemeMode =>
  typeof value === 'string' && (MODES as string[]).includes(value)

/** The pre-paint script in index.html already resolved this — trust it first. */
function storedMode(): ThemeMode {
  const fromDom = document.documentElement.getAttribute('data-theme-mode')
  if (isMode(fromDom)) return fromDom
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isMode(stored)) return stored
    const legacy = localStorage.getItem('theme')
    if (legacy === 'light' || legacy === 'dark') return legacy
  } catch {
    /* storage blocked — fall through to the system default */
  }
  return 'system'
}

export function useTheme() {
  const systemDark = useMedia(QUERY_DARK, () => window.matchMedia?.(QUERY_DARK).matches ?? false)
  const [mode, setMode] = useState<ThemeMode>(storedMode)
  const resolved: Resolved = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme-mode', mode)
    if (resolved === 'light') root.setAttribute('data-theme', 'light')
    else root.removeAttribute('data-theme')
    document.getElementById('themeColor')?.setAttribute('content', THEME_COLOR[resolved])
    try {
      localStorage.setItem(STORAGE_KEY, mode)
      localStorage.removeItem('theme')
    } catch {
      /* storage blocked, the session still works */
    }
  }, [mode, resolved])

  return { mode, resolved, setMode }
}

export interface CardTheme {
  dark: boolean
  /** Panel surface handed to BorderGlow (it also decides light/dark styling). */
  surface: string
}

export const CARD_THEME: Record<Resolved, CardTheme> = {
  dark: { dark: true, surface: 'rgba(26, 22, 48, 0.7)' },
  light: { dark: false, surface: 'rgba(255, 255, 255, 0.86)' },
}
