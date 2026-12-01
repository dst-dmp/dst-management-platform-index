import ClickSpark from './reactbits/ClickSpark/ClickSpark'

import { Backdrop } from './components/Backdrop'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { SiteCard } from './components/SiteCard'
import { Ticker } from './components/Ticker'
import { TopBar } from './components/TopBar'
import { QUERY_STILL, useClock, useMedia } from './hooks'
import { SITES } from './sites'
import { CARD_THEME, useTheme } from './theme'

export default function App() {
  const { mode, resolved, setMode } = useTheme()
  const still = useMedia(QUERY_STILL, () => window.matchMedia?.(QUERY_STILL).matches ?? false)
  const time = useClock()
  const dark = resolved === 'dark'
  const cardTheme = CARD_THEME[resolved]

  return (
    <>
      <Backdrop theme={resolved} still={still} />

      <ClickSpark
        sparkColor={dark ? ['#c4b5fd', '#67e8f9', '#f9a8d4'] : ['#7c3aed', '#0891b2', '#db2777']}
        sparkSize={9}
        sparkRadius={26}
        sparkCount={12}
        sparkWidth={1.6}
        duration={620}
        easing="ease-out"
        shape="streak"
        glow={1}
        ring
        disabled={still}
        style={{ height: 'auto', minHeight: '100dvh' }}
      >
        <div className="shell">
          <TopBar mode={mode} setMode={setMode} />

          <main className="page">
            {/* Hero + ticker share one scrim so the text always sits on a calm patch
                of the aurora instead of whatever band happens to drift behind it. */}
            <div className="intro">
              <Hero theme={resolved} still={still} />
              <Ticker still={still} />
            </div>

            <section className="grid" aria-label="站点导航">
              {SITES.map((site, index) => (
                <SiteCard key={site.id} site={site} index={index} theme={cardTheme} still={still} />
              ))}
            </section>

            <Footer time={time} still={still} />
          </main>
        </div>
      </ClickSpark>
    </>
  )
}
