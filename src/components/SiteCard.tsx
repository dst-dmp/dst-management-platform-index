import { useEffect, useState, type CSSProperties, type FocusEvent, type PointerEvent } from 'react'

import BorderGlow from '../reactbits/BorderGlow/BorderGlow'
import { hexToHslTriplet, withAlpha } from '../lib/color'
import { GRID_CLASS, type Site } from '../sites'
import type { CardTheme } from '../theme'
import { ArrowIcon, Icon } from './Icon'

interface SiteCardProps {
  site: Site
  index: number
  theme: CardTheme
  still: boolean
}

/** React Bits <BorderGlow /> shell + a cursor spotlight and a sweeping sheen inside. */
export function SiteCard({ site, index, theme, still }: SiteCardProps) {
  const [a, b] = site.colors

  const style = {
    '--i': index,
    '--a': a,
    '--a-soft': withAlpha(a, theme.dark ? 0.16 : 0.12),
    '--a-mid': withAlpha(a, theme.dark ? 0.46 : 0.28),
    '--a-ring': withAlpha(a, theme.dark ? 0.28 : 0.2),
    '--a-glow': withAlpha(a, theme.dark ? 0.34 : 0.2),
  } as CSSProperties

  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    event.currentTarget.style.setProperty('--mx', `${x.toFixed(2)}%`)
    event.currentTarget.style.setProperty('--my', `${y.toFixed(2)}%`)
  }

  const onFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty('--mx', '50%')
    event.currentTarget.style.setProperty('--my', '50%')
  }

  return (
    <div className={GRID_CLASS[site.size]} style={style}>
      <BorderGlow
        className={`site-card${theme.dark ? '' : ' border-glow-card--light'}`}
        backgroundColor={theme.surface}
        colors={[a, b, a]}
        glowColor={hexToHslTriplet(a)}
        borderRadius={22}
        glowRadius={34}
        glowIntensity={1.15}
        edgeSensitivity={22}
        coneSpread={26}
        /* BorderGlow's inner colour fill masks a hole out of the card centre with a
           conic gradient, which reads as a shadow "blocking" the light. We keep the
           border mesh + outer bloom and light the inside ourselves. */
        fillOpacity={0}
      >
        <a
          className={`card card--${site.size}`}
          href={site.href}
          target="_blank"
          rel="noopener noreferrer"
          onPointerMove={onPointerMove}
          onFocus={onFocus}
        >
          <span className="card__glow" aria-hidden="true" />
          <span className="card__sheen" aria-hidden="true" />

          <div className="card__top">
            <span className="card__icon">
              <Icon name={site.icon} size={site.size === 'featured' ? 24 : 20} />
            </span>
            <span className="card__index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="card__text">
            <h2 className="card__name">
              {site.name}
              {site.badge ? <em className="card__badge">{site.badge}</em> : null}
            </h2>
            <span className="card__desc">{site.desc}</span>
          </div>

          {site.words ? <ConsoleLine words={site.words} still={still} /> : null}

          <div className="card__meta">
            <span className="card__domain">{site.domain}</span>
            <span className="card__arrow">
              <ArrowIcon />
            </span>
          </div>
        </a>
      </BorderGlow>
    </div>
  )
}

/** Featured card only: a little terminal line rotating through capabilities. */
function ConsoleLine({ words, still }: { words: string[]; still: boolean }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (still) return
    const id = window.setInterval(() => setIndex((value) => (value + 1) % words.length), 2400)
    return () => window.clearInterval(id)
  }, [still, words.length])

  return (
    <span className="console" aria-hidden="true">
      <span className="console__prompt">›</span>
      <span className="console__track">
        <span key={index} className="console__word">
          {words[index]}
        </span>
      </span>
      <span className="console__caret" />
    </span>
  )
}
