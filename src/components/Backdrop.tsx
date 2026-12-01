import { supportsWebGL2 } from '../hooks'
import type { Resolved } from '../theme'
import Aurora from '../reactbits/Aurora/Aurora'

const AURORA: Record<Resolved, { stops: string[]; height: number; glow: number; brightness: number; speed: number }> = {
  dark: {
    stops: ['#7c3aed', '#22d3ee', '#e879f9', '#312e81'],
    height: 0.96,
    glow: 0.72,
    brightness: 0.84,
    speed: 0.38,
  },
  light: {
    stops: ['#6d28d9', '#0e7490', '#be185d', '#3730a3'],
    height: 1,
    glow: 0.92,
    brightness: 1,
    speed: 0.32,
  },
}

/**
 * React Bits <Aurora /> — one layer per theme, cross-faded with CSS opacity.
 * The inactive layer is paused, so only one shader actually runs.
 */
export function Backdrop({ theme, still }: { theme: Resolved; still: boolean }) {
  return (
    <div className="backdrop" aria-hidden="true">
      {(['dark', 'light'] as Resolved[]).map((layer) => {
        const active = theme === layer
        const preset = AURORA[layer]
        return (
          <div key={layer} className="backdrop__layer" data-active={active}>
            {supportsWebGL2() ? (
              <Aurora
                colorStops={preset.stops}
                amplitude={1.05}
                blend={0.46}
                speed={preset.speed}
                height={preset.height}
                scale={1.15}
                glow={preset.glow}
                brightness={preset.brightness}
                layers={2}
                direction="top"
                mouseInteraction={!still}
                intro
                opacity={1}
                lightMode={layer === 'light'}
                paused={!active || still}
                dpr={1.5}
              />
            ) : (
              <div className="backdrop__fallback" />
            )}
          </div>
        )
      })}
      <div className="backdrop__grid" />
      <div className="backdrop__vignette" />
    </div>
  )
}
