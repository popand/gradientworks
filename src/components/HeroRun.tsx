/**
 * The hero's agent run, played once on load: the question types into the
 * voice pill, the trace steps land, the ontology lights and its edges draw,
 * then the answer arrives with a citation on every line.
 *
 * Pure CSS (index.css, "Hero live run"): it starts at first paint, before the
 * bundle loads, and renders the same on the server and the client. Every
 * element's resting style is its final state and each animation only runs
 * *from* the earlier state, so with reduced motion (animations off) the run
 * shows complete. Delays are set per element with --d.
 *
 * Illustrative, as the window says: the same invented example as the trace in
 * About, so the two read as one story.
 */

type Step = { n: string; label: string; text: string; d: number }

const steps: Step[] = [
  { n: '01', label: 'Resolve', text: '“Renewal risk” → Customer, Contract, SLA', d: 1250 },
  { n: '02', label: 'Traverse', text: 'Customer → has contract → Contract', d: 1550 },
  { n: '03', label: 'Retrieve', text: 'SLA reports, support tickets, contracts', d: 1850 },
  { n: '04', label: 'Answer', text: 'Three accounts, each line cited', d: 2150 },
]

// Graph box is 400 × 260; pills are HTML placed at the same percentages so
// they line up with the SVG at any width (the box keeps its aspect ratio).
const nodes = [
  { id: 'customer', label: 'Customer', x: 200, y: 32, d: 1300 },
  { id: 'contract', label: 'Contract', x: 96, y: 132, d: 1650 },
  { id: 'ticket', label: 'Support ticket', x: 304, y: 132, d: 1950 },
  { id: 'sla', label: 'SLA', x: 96, y: 228, d: 1850 },
]
const at = (id: string) => nodes.find((n) => n.id === id)!
const edges = [
  { from: 'customer', to: 'contract', label: 'has contract', d: 1550 },
  { from: 'contract', to: 'sla', label: 'governed by', d: 1750 },
  { from: 'customer', to: 'ticket', label: 'raised', d: 1850 },
]

const answers = [
  { account: 'Harbourline Freight', why: '3 SLA breaches last quarter', cite: 1, d: 2300 },
  { account: 'Kestrel Foods', why: '11 priority tickets open', cite: 2, d: 2420 },
  { account: 'Alder Health', why: 'notice of non-renewal received', cite: 3, d: 2540 },
]

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties

const HeroRun = () => (
  <div className="lm-run">
    <div className="lm-glass lm-glass-pill lm-run-pill">
      <span className="lm-wave" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="lm-glass-text">
        <span className="sm:hidden">
          <span className="lm-run-type">renewals at risk?</span>
        </span>
        <span className="hidden sm:inline">
          <span className="lm-run-type">which renewals are at risk this quarter?</span>
        </span>
        <span className="lm-caret" />
      </span>
      <span className="lm-run-status" aria-hidden="true">
        <span className="lm-status lm-run-busy">Tracing</span>
        <span className="lm-status done lm-run-done">Answered</span>
      </span>
    </div>

    <figure className="lm-mock lm-run-window">
      <figcaption className="lm-mock-bar">
        <span className="lm-mock-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="lm-mock-app">Agent run · traced</span>
        <span className="lm-mock-meta">
          <span className="hidden sm:inline">Illustrative example</span>
          <span className="sm:hidden">Illustrative</span>
        </span>
      </figcaption>

      <div className="lm-run-body">
        <div className="lm-run-col">
          <p className="note">Trace</p>
          <ol className="lm-run-steps">
            {steps.map((s) => (
              <li key={s.n} className="lm-run-in" style={d(s.d)}>
                <span className="step-num">
                  {s.n} · {s.label}
                </span>
                <span className="lm-run-step-text">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lm-run-col lm-run-graph-col" aria-hidden="true">
          <p className="note">Ontology</p>
          <div className="lm-run-graph">
            <svg viewBox="0 0 400 260">
              {edges.map((e) => {
                const a = at(e.from)
                const b = at(e.to)
                return (
                  <line
                    key={e.label}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    pathLength={1}
                    className="lm-run-edge"
                    style={d(e.d)}
                  />
                )
              })}
            </svg>
            {edges.map((e) => {
              const a = at(e.from)
              const b = at(e.to)
              return (
                <span
                  key={e.label}
                  className="lm-run-edge-label lm-run-in"
                  style={{
                    ...d(e.d + 200),
                    left: `${((a.x + b.x) / 2 / 400) * 100}%`,
                    top: `${((a.y + b.y) / 2 / 260) * 100}%`,
                  }}
                >
                  {e.label}
                </span>
              )
            })}
            {nodes.map((n) => (
              <span
                key={n.id}
                className="lm-run-node"
                style={{ ...d(n.d), left: `${(n.x / 400) * 100}%`, top: `${(n.y / 260) * 100}%` }}
              >
                {n.label}
              </span>
            ))}
          </div>
        </div>

        <div className="lm-run-col">
          <p className="note">Answer</p>
          <ol className="lm-run-answers">
            {answers.map((a) => (
              <li key={a.account} className="lm-run-in" style={d(a.d)}>
                <span className="lm-run-account">{a.account}</span>
                <span className="lm-run-why">{a.why}</span>
                <span className="lm-run-cite">[{a.cite}]</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </figure>
  </div>
)

export default HeroRun
