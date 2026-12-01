export function Footer({ time, still }: { time: string; still: boolean }) {
  return (
    <footer className="foot">
      <span className="foot__item">© {new Date().getFullYear()} Miracle</span>
      <span className="foot__sep" aria-hidden="true" />
      <span className="foot__item foot__clock">
        <span className={`foot__tick${still ? '' : ' is-live'}`} aria-hidden="true" />
        <time>{time}</time>
      </span>
      <span className="foot__sep" aria-hidden="true" />
      <span className="foot__item foot__note">Built with love by miracle</span>
    </footer>
  )
}
