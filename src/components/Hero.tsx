import { scrollToSection } from '../motion'

const Wave = () => (
  <span className="lm-wave" aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
    <i />
  </span>
)

// One illustrative run of an ontology-grounded agent: a business term
// resolved to classes, a walk along their relationships, then an answer that
// cites its records. No invented latencies or counts: the sequence is the
// point, not fake telemetry.
const trace = [
  { step: '01 · Resolve', text: 'Mapped “renewal risk” to Customer, Contract and SLA in your ontology.' },
  { step: '02 · Traverse', text: 'Followed Customer → has contract → Contract to this quarter’s renewals.' },
  { step: '03 · Retrieve', text: 'Pulled the SLA breaches and support tickets linked to those contracts.' },
  { step: '04 · Answer', text: 'Ranked the accounts at risk. Each line cites the record it came from.' },
]

const Hero = () => {
  return (
    <section id="home" style={{ padding: 'calc(var(--header) + 14px) var(--gutter) 0' }}>
      <div className="lm-panel lm-panel-hero">
        {/* The panel, not the viewport, holds the imagery. .lm-panel-bg adds the
            cream fade so the headline stays legible, plus the grain. */}
        <div className="lm-panel-bg" aria-hidden="true">
          <div className="lm-art" />
        </div>

        <div className="lm-panel-content">
          <div className="eyebrow lm-load">
            Ontology-grounded AI agents
          </div>

          <h1 className="lm-load lm-load-1">
            Agents that answer from your data,
            <br />
            and <em>show where.</em>
          </h1>

          <p className="sub lm-load lm-load-2">
            We build agents on a model of your business, so every answer
            traces back to its source. The same senior team builds the
            software they run on.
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

        {/* Cream dome the mockup sits on. */}
        <div className="lm-dome" aria-hidden="true">
          <svg viewBox="0 0 1440 230" preserveAspectRatio="none">
            <path d="M0 230 C 360 40, 1080 40, 1440 230 Z" fill="var(--cream)" />
          </svg>
        </div>

        {/* What an engagement looks like: the agent's voice pill and an
            app-window mockup of a run, redrawn in the DS mockup frame. */}
        <div
          className="relative z-4 w-full mt-auto lm-load lm-load-3"
          style={{ maxWidth: 660, marginBottom: 'clamp(28px, 5.5vh, 64px)', paddingTop: 20 }}
        >
          <div className="lm-glass lm-glass-pill relative z-6" style={{ marginBottom: -16 }}>
            <Wave />
            <span className="lm-glass-text">
              <span className="sm:hidden">renewals at risk?</span>
              <span className="hidden sm:inline">agent · which renewals are at risk this quarter?</span>
              <span className="lm-caret" />
            </span>
            <span className="lm-status done">Answered</span>
          </div>

          <div className="lm-mock">
            <div className="lm-mock-bar">
              <span className="lm-mock-lights" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="lm-mock-app">Agent run</span>
              <span className="lm-mock-meta">Knowledge graph</span>
            </div>
            <div className="lm-mock-body">
              <div className="bg-white rounded-mock border border-line" style={{ padding: '6px 14px 10px' }}>
                {trace.map((row) => (
                  <div key={row.step} className="lm-trace">
                    <span className="step-num">{row.step}</span>
                    <span className="text-body-sm text-ink-sub">{row.text}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between mt-3">
                  <span className="lm-mono-pill" style={{ background: 'var(--leaf-wash)', color: 'var(--leaf-ink)' }}>
                    Sources cited
                  </span>
                  <span className="lm-status done" style={{ color: 'var(--forest)' }}>Run complete</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
