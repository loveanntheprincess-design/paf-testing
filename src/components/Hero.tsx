import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section className="hero-section" id="home">
      <img
        className="hero-background"
        src="/reference/hero.jpg"
        alt="Customer portrait"
      />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-copy-stack">
            <Reveal direction="left">
              <div className="hero-panel">
                <p className="hero-kicker">Press Archer Franklin Co.</p>
                <h1>Financial support for everyday needs and business growth</h1>
                <p className="hero-summary">
                  Practical lending and financial services for individuals,
                  workers, entrepreneurs, and growing businesses in Botswana.
                </p>
                <div className="hero-actions">
                  <a className="button button--secondary hero-button" href="#about">
                    Learn More
                  </a>
                  <a className="button button--primary hero-button" href="#calculator">
                    Apply Now
                  </a>
                </div>
                <div className="hero-trust">
                  <span>Personal lending</span>
                  <span>Business finance</span>
                  <span>Based in Gaborone</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="hero-visual-space" aria-hidden="true"></div>
      </div>
    </section>
  )
}
