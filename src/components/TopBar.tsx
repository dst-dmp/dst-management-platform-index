import { SITES } from '../sites'
import type { ThemeMode } from '../theme'
import { ThemeSwitch } from './ThemeSwitch'

export function TopBar({ mode, setMode }: { mode: ThemeMode; setMode: (mode: ThemeMode) => void }) {
  return (
    <div className="topbar">
      <a className="brand" href="/" aria-label="导航页首页">
        <span className="brand__mark" aria-hidden="true">
          <span className="brand__ring" />
          <span className="brand__core" />
        </span>
        <span className="brand__word">
          MIRACLE<em>/INDEX</em>
        </span>
      </a>
      <div className="topbar__right">
        <span className="topbar__hint">{SITES.length} entries</span>
        <ThemeSwitch mode={mode} setMode={setMode} />
      </div>
    </div>
  )
}
