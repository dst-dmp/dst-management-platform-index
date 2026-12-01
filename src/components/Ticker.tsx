import LogoLoop from '../reactbits/LogoLoop/LogoLoop'
import { SITES } from '../sites'

/** React Bits <LogoLoop /> — the domains drifting under the hero. */
export function Ticker({ still }: { still: boolean }) {
  const logos = SITES.map((site, index) => ({
    node: (
      <span className="tick">
        <span className="tick__dot" style={{ background: site.colors[0] }} aria-hidden="true" />
        <span className="tick__num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="tick__domain">{site.domain}</span>
      </span>
    ),
    ariaLabel: site.domain,
  }))

  return (
    <div className="ticker">
      <LogoLoop
        logos={logos}
        speed={still ? 0 : 64}
        gap={44}
        logoHeight={16}
        direction="left"
        fadeOut={false}
        scaleOnHover
        draggable={false}
        ariaLabel="站点域名"
      />
    </div>
  )
}
