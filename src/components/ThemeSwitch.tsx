import type { CSSProperties, ReactNode } from 'react'

import { MODES, MODE_LABEL, type ThemeMode } from '../theme'

const MODE_ICON: Record<ThemeMode, ReactNode> = {
  light: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
    </svg>
  ),
  dark: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.8 6.8 0 0 0 9.7 9.7z" />
    </svg>
  ),
  system: <span className="switch__auto" aria-hidden="true" />,
}

interface ThemeSwitchProps {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
}

/** Three-state segmented control: light / dark / follow system. */
export function ThemeSwitch({ mode, setMode }: ThemeSwitchProps) {
  return (
    <div className="switch" role="group" aria-label="明暗主题">
      <span
        className="switch__thumb"
        style={{ '--slot': MODES.indexOf(mode) } as CSSProperties}
        aria-hidden="true"
      />
      {MODES.map((item) => (
        <button
          key={item}
          type="button"
          className="switch__btn"
          aria-pressed={mode === item}
          aria-label={MODE_LABEL[item]}
          title={MODE_LABEL[item]}
          onClick={() => setMode(item)}
        >
          {MODE_ICON[item]}
        </button>
      ))}
    </div>
  )
}
