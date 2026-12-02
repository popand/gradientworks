import { scrollToSection } from '../motion'
import HeroRun from './HeroRun'

const Hero = () => {
  return (
    <section id="home" style={{ padding: 'calc(var(--header) + 14px) var(--gutter) 0' }}>
      <div className="lm-panel lm-panel-hero lm-hero-paint">
        {/* The panel, not the viewport, holds the imagery. .lm-panel-bg adds the
            cream fade so the headline stays legible, plus the grain. */}
        <div className="lm-panel-bg" aria-hidden="true">
          {/* An oil-painted lavender sky over a meadow (the art direction the
              design system names), as a seamless 6 s loop: clouds drift, the
              sun glow breathes, wind moves through the grass. Made with
              Higgsfield and the oil-motion pipeline. The poster is the loop's
              first frame, set as the panel's CSS background (smaller on phones), so the
              painting shows before the video arrives, without JS, and under
              reduced motion, where the video is hidden (index.css). */}
          <video
            className="lm-hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/hero-paint-mobile.mp4" type="video/mp4" media="(max-width: 700px)" />
            <source src="/hero-paint.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="lm-panel-content">
          <div className="eyebrow lm-load">
            Ontology-grounded AI agents
          </div>

          <h1 className="lm-load lm-load-1">
            Agents that answer
            <br />
            with their <em>receipts.</em>
          </h1>

          <p className="sub lm-load lm-load-2">
            We model your business as an ontology, so every answer an agent
            gives cites the record it came from. One senior team builds the
            agents and the software they run on.
          </p>

          <div className="lm-ctas lm-load lm-load-2">
            <button className="btn btn-primary" onClick={() => scrollToSection('#contact')}>
              Book a call
            </button>
            <button className="btn btn-glass" onClick={() => scrollToSection('#process')}>
              See how we work
            </button>
          </div>
        </div>

        {/* The run itself, played once on load (HeroRun). */}
        <div
          className="relative z-4 w-full mt-auto lm-load lm-load-3"
          style={{ maxWidth: 940, marginBottom: 'clamp(28px, 5.5vh, 64px)', paddingTop: 20 }}
        >
          <HeroRun />
        </div>
      </div>
    </section>
  )
}

export default Hero
