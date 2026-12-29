import { fest } from '../content'

export default function Footer() {
  return (
    <footer className="footer">
      <a className="footer__mark" href="#top" aria-label={`${fest.name} ${fest.year}`}>
        <img src="/images/genesis-logo.webp" alt={`${fest.name} ${fest.year}`} />
      </a>
      <p>{fest.host} · {fest.venue}</p>
      <p>Made by <a href="https://webthism.com" target="_blank" rel="noopener">webthism</a></p>
      <a href="#top">Back to top ↑</a>
    </footer>
  )
}
