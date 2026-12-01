import type { Resolved } from '../theme'
import DecryptedText from '../reactbits/DecryptedText/DecryptedText'
import ShinyText from '../reactbits/ShinyText/ShinyText'
import SplitText from '../reactbits/SplitText/SplitText'

export function Hero({ theme, still }: { theme: Resolved; still: boolean }) {
  const dark = theme === 'dark'

  return (
    <header className="hero">
      <p className="hero__eyebrow">
        <span className="hero__pulse" aria-hidden="true" />
        {still ? (
          <span className="hero__eyebrow-text">MIRACLE · INDEX</span>
        ) : (
          <DecryptedText
            text="MIRACLE · INDEX"
            className="hero__eyebrow-text"
            speed={34}
            maxIterations={14}
            characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·"
            animateOn="view"
            sequential
            revealDirection="start"
          />
        )}
      </p>

      <h1 className="hero__title">
        <span className="hero__line">
          {still ? (
            <span className="hero__split">导航页</span>
          ) : (
            <SplitText
              text="导航页"
              tag="span"
              className="hero__split"
              splitType="chars"
              effect="rise"
              mask
              delay={70}
              duration={1.15}
              staggerFrom="start"
              textAlign="center"
              trigger="load"
              hoverEffect="lift"
            />
          )}
        </span>
        <span className="hero__line hero__line--shine">
          <ShinyText
            text="一站直达"
            className="hero__shine"
            color="#8C57FF"
            shineColor={dark ? '#ffffff' : '#e9ddff'}
            speed={2.4}
            shineWidth={34}
            softness={0.5}
            glow={dark ? 0.45 : 0.2}
            direction="right"
            trigger="loop"
          />
        </span>
      </h1>

      <p className="hero__lede">页面入口，全都在这里</p>
    </header>
  )
}
