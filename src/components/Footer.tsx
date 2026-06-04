import { Link } from '@tanstack/react-router'
import { useUiStore } from '../stores/uiStore'
import { Reveal } from './Reveal'

type FooterLink = {
  label: string
  to: string
  hash?: string
}

type FooterProps = {
  links: FooterLink[]
}

export function Footer({ links }: FooterProps) {
  const openLegalModal = useUiStore((state) => state.openLegalModal)

  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-shell" id="contact">
        <div className="footer-top">
          <Reveal direction="up">
            <section className="footer-section footer-section--brand">
              <div className="footer-brand">
                <img
                  className="footer-logo brand-mark brand-mark--spin"
                  src="/reference/logo.png"
                  alt="Press Archer Franklin logo"
                />
                <div>
                  <p className="footer-card__label">Office</p>
                  <h3>Press Archer Franklin Co.</h3>
                </div>
              </div>
              <p className="footer-section__intro">
                Financial support for individuals, workers, and growing businesses in Botswana.
              </p>
              <div className="footer-contact-list">
                <p>Extension 10 Notwane Road, Gaborone, Botswana</p>
                <a href="mailto:PressArcherFranklin@gmail.com">PressArcherFranklin@gmail.com</a>
                <a href="tel:+26776218763">+26776218763</a>
              </div>
            </section>
          </Reveal>

          <Reveal delay={80} direction="up">
            <nav className="footer-section footer-section--links" aria-label="Footer navigation">
              <p className="footer-card__label">Links</p>
              <ul className="footer-links">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} hash={link.hash}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal delay={160} direction="up">
            <section className="footer-section footer-section--newsletter">
              <p className="footer-card__label">Newsletter</p>
              <h3>Stay updated</h3>
              <p className="footer-section__intro footer-section__intro--compact">
                Receive service updates and important announcements.
              </p>
              <form
                className="footer-newsletter"
                onSubmit={(event) => event.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  aria-label="Email address"
                />
                <button className="button button--primary" type="submit">
                  Subscribe
                </button>
              </form>
            </section>
          </Reveal>
        </div>
      </div>

      <Reveal className="footer-bottom-bar" delay={220} direction="up">
        <div className="container footer-bottom">
          <p className="footer-meta__copy">
            Press Archer Franklin &copy; 2022 - 2026. All rights reserved.
          </p>
          <div className="footer-meta__links">
            <button type="button" onClick={() => openLegalModal('terms')}>
              Terms of Use
            </button>
            <button type="button" onClick={() => openLegalModal('privacy')}>
              Privacy Policy
            </button>
          </div>
        </div>
      </Reveal>
    </footer>
  )
}
