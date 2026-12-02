import { useEffect, useRef, useState } from 'react'

/**
 * How an ontology-grounded answer traces back to its source: the question and
 * a ranked answer (left), the classes and relationships each line walked
 * through (centre), and the records it cites (right). Pointing at a line
 * lights its path. The first line is selected by default, so the trace is
 * readable with no interaction and in the prerendered HTML.
 *
 * Illustrative: the companies, dates and record IDs are invented, and the
 * window says so.
 *
 * Other sections can ask for a replay (TRACE_REPLAY_EVENT): once the figure
 * is on screen, the first line is selected and its path lights one step at a
 * time, node, edge, node … then the source. Any pointer or keyboard choice
 * stops it. Under reduced motion the whole path shows at once.
 */

export const TRACE_REPLAY_EVENT = 'gw:trace-replay'
const REPLAY_STEP_MS = 260

type NodeId = 'customer' | 'contract' | 'sla' | 'ticket'
type EdgeId = 'hasContract' | 'raised' | 'governedBy'
type SourceId = 'sla' | 'tickets' | 'contract'

// Positions are percentages of the graph box; the SVG viewBox is 0–100 on
// both axes, so lines and the HTML pills share one coordinate system.
const nodes: Record<NodeId, { label: string; x: number; y: number }> = {
  customer: { label: 'Customer', x: 50, y: 12 },
  contract: { label: 'Contract', x: 24, y: 52 },
  ticket: { label: 'Support ticket', x: 76, y: 52 },
  sla: { label: 'SLA', x: 24, y: 90 },
}

const edges: Record<EdgeId, { from: NodeId; to: NodeId; label: string }> = {
  hasContract: { from: 'customer', to: 'contract', label: 'has contract' },
  raised: { from: 'customer', to: 'ticket', label: 'raised' },
  governedBy: { from: 'contract', to: 'sla', label: 'governed by' },
}

const sources: Record<SourceId, { n: number; kind: string; ref: string; text: string }> = {
  sla: { n: 1, kind: 'SLA report', ref: 'SLA-2291 · Q2', text: 'Response target missed on 3 of 41 incidents.' },
  tickets: { n: 2, kind: 'Support queue', ref: 'TCK-48120 and 10 more', text: '11 priority tickets open, the oldest for 19 days.' },
  contract: { n: 3, kind: 'Contract', ref: 'MSA §12.3', text: 'Written notice of non-renewal received 2 Jun.' },
}

interface AnswerLine {
  id: string
  account: string
  detail: string
  /** Alternating node, edge, node … from the customer to the evidence. */
  path: { nodes: NodeId[]; edges: EdgeId[] }
  source: SourceId
}

const answer: AnswerLine[] = [
  {
    id: 'harbourline',
    account: 'Harbourline Freight',
    detail: 'Renews 12 Jul · 3 SLA breaches last quarter',
    path: { nodes: ['customer', 'contract', 'sla'], edges: ['hasContract', 'governedBy'] },
    source: 'sla',
  },
  {
    id: 'kestrel',
    account: 'Kestrel Foods',
    detail: 'Renews 28 Aug · 11 priority tickets open',
    path: { nodes: ['customer', 'ticket'], edges: ['raised'] },
    source: 'tickets',
  },
  {
    id: 'alder',
    account: 'Alder Health',
    detail: 'Renews 19 Sep · notice of non-renewal received',
    path: { nodes: ['customer', 'contract'], edges: ['hasContract'] },
    source: 'contract',
  },
]

const TraceDiagram = () => {
  const [selected, setSelected] = useState(answer[0].id)
  const [hovered, setHovered] = useState<string | null>(null)
  // How many steps of the path are lit during a replay; null when not replaying.
  const [lit, setLit] = useState<number | null>(null)
  const figureRef = useRef<HTMLElement>(null)
  const timer = useRef<number | undefined>(undefined)

  const line = answer.find((l) => l.id === (hovered ?? selected)) ?? answer[0]
  // Steps alternate node, edge, node …; the source is the step after the last node.
  const onNode = (id: NodeId) => {
    const i = line.path.nodes.indexOf(id)
    return i >= 0 && (lit === null || 2 * i < lit)
  }
  const onEdge = (id: EdgeId) => {
    const i = line.path.edges.indexOf(id)
    return i >= 0 && (lit === null || 2 * i + 1 < lit)
  }
  const sourceOn = lit === null || lit >= 2 * line.path.nodes.length

  const stopReplay = () => {
    window.clearInterval(timer.current)
    setLit(null)
  }

  useEffect(() => {
    const figure = figureRef.current
    if (!figure) return
    let pending = false

    const play = () => {
      pending = false
      setHovered(null)
      setSelected(answer[0].id)
      window.clearInterval(timer.current)
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setLit(null)
        return
      }
      const total = 2 * answer[0].path.nodes.length
      let step = 0
      setLit(0)
      timer.current = window.setInterval(() => {
        step += 1
        setLit(step)
        if (step >= total) {
          window.clearInterval(timer.current)
          setLit(null)
        }
      }, REPLAY_STEP_MS)
    }

    // Wait until the figure is mostly on screen, so the replay is seen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (pending && entry.isIntersecting) play()
      },
      { threshold: 0.6 }
    )
    observer.observe(figure)

    const onReplay = () => {
      pending = true
      const r = figure.getBoundingClientRect()
      if (r.top >= 0 && r.bottom <= window.innerHeight) play()
    }
    window.addEventListener(TRACE_REPLAY_EVENT, onReplay)
    return () => {
      observer.disconnect()
      window.removeEventListener(TRACE_REPLAY_EVENT, onReplay)
      window.clearInterval(timer.current)
    }
  }, [])

  return (
    <figure id="trace" ref={figureRef} className="lm-mock lm-tr">
      <div className="lm-mock-bar">
        <span className="lm-mock-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="lm-mock-app">Agent run · traced</span>
        <span className="lm-mock-meta">Illustrative example</span>
      </div>

      <div className="lm-tr-body">
        {/* Answer */}
        <div className="lm-tr-answer">
          <p className="note">Question</p>
          <p className="lm-tr-q">Which renewals are at risk this quarter?</p>
          <p className="note" id="tr-answer-label">Answer · choose a line to trace it</p>
          <ol className="lm-tr-lines" aria-labelledby="tr-answer-label">
            {answer.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  className="lm-tr-line"
                  aria-pressed={selected === l.id}
                  data-active={line.id === l.id || undefined}
                  onClick={() => {
                    stopReplay()
                    setSelected(l.id)
                  }}
                  onFocus={() => {
                    stopReplay()
                    setSelected(l.id)
                  }}
                  onMouseEnter={() => {
                    stopReplay()
                    setHovered(l.id)
                  }}
                  onMouseLeave={() => setHovered(null)}
                >
                  <span className="lm-tr-account">{l.account}</span>
                  <span className="lm-tr-detail">{l.detail}</span>
                  <span className="lm-tr-cite" aria-label={`Source ${sources[l.source].n}`}>
                    [{sources[l.source].n}]
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* Ontology: drawn graph on wide screens, decorative because the
            chain below says the same thing in text. */}
        <div className="lm-tr-graph-wrap">
          <p className="note">Ontology</p>
          <div className="lm-tr-graph" aria-hidden="true">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              {(Object.keys(edges) as EdgeId[]).map((id) => {
                const e = edges[id]
                return (
                  <line
                    key={id}
                    x1={nodes[e.from].x}
                    y1={nodes[e.from].y}
                    x2={nodes[e.to].x}
                    y2={nodes[e.to].y}
                    vectorEffect="non-scaling-stroke"
                    className={onEdge(id) ? 'on' : undefined}
                  />
                )
              })}
            </svg>
            {(Object.keys(edges) as EdgeId[]).map((id) => {
              const e = edges[id]
              return (
                <span
                  key={id}
                  className={`lm-tr-edge${onEdge(id) ? ' on' : ''}`}
                  style={{
                    left: `${(nodes[e.from].x + nodes[e.to].x) / 2}%`,
                    top: `${(nodes[e.from].y + nodes[e.to].y) / 2}%`,
                  }}
                >
                  {e.label}
                </span>
              )
            })}
            {(Object.keys(nodes) as NodeId[]).map((id) => (
              <span
                key={id}
                className={`lm-tr-node${onNode(id) ? ' on' : ''}`}
                style={{ left: `${nodes[id].x}%`, top: `${nodes[id].y}%` }}
              >
                {nodes[id].label}
              </span>
            ))}
          </div>

          {/* The same path as text: the visible graph on phones, and what a
              screen reader hears everywhere. */}
          <ol className="lm-tr-chain" aria-live="polite" aria-label={`Trace for ${line.account}`}>
            {line.path.nodes.map((n, i) => (
              <li key={n}>
                <span className="lm-tr-node on">{nodes[n].label}</span>
                {i < line.path.edges.length && (
                  <span className="lm-tr-edge on">{edges[line.path.edges[i]].label}</span>
                )}
              </li>
            ))}
            <li className="sr-only">
              Source {sources[line.source].n}: {sources[line.source].kind}, {sources[line.source].ref}.{' '}
              {sources[line.source].text}
            </li>
          </ol>
        </div>

        {/* Sources */}
        <div className="lm-tr-sources">
          <p className="note">Sources</p>
          <ul>
            {(Object.keys(sources) as SourceId[]).map((id) => {
              const s = sources[id]
              return (
                <li key={id} className="lm-tr-source" data-active={(line.source === id && sourceOn) || undefined}>
                  <span className="lm-tr-source-head">
                    <span>[{s.n}] {s.kind}</span>
                    <span>{s.ref}</span>
                  </span>
                  <span className="lm-tr-source-text">{s.text}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </figure>
  )
}

export default TraceDiagram
