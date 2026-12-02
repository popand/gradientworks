import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { revealWhen, scrollToSection } from '../motion'
import { TRACE_REPLAY_EVENT } from './TraceDiagram'

interface ServiceItem {
  title: string
  description: string
}

const softwareServices: ServiceItem[] = [
  {
    title: 'Custom software development',
    description:
      'Tailored systems built from the ground up around your workflows, not around a template.',
  },
  {
    title: 'Web and mobile applications',
    description:
      'Responsive, accessible applications that behave the same on every device and platform.',
  },
  {
    title: 'Cloud architecture and DevOps',
    description:
      'Scalable infrastructure, CI/CD pipelines and the operational practice to run them calmly.',
  },
  {
    title: 'API development and integration',
    description:
      'Robust APIs and clean integrations with the third-party services your platform depends on.',
  },
]

// The method the rest of the agentic work stands on, featured on its own.
const method = {
  title: 'Ontology-grounded retrieval',
  parts: [
    {
      title: 'Ontology engineering',
      description:
        'Structured models of the concepts, relationships and rules in your domain, so machines can reason over it with precision.',
    },
    {
      title: 'RAG over the graph',
      description:
        'Retrieval-augmented generation: the model looks facts up in your knowledge graph before it answers, so answers stay precise and traceable to your data.',
    },
  ],
}

const aiServices: ServiceItem[] = [
  {
    title: 'AI agent development',
    description:
      'Agents grounded in your ontology, able to plan, reason and carry out complex tasks, and to escalate when unsure.',
  },
  {
    title: 'LLM integration and optimisation',
    description:
      'Large language models integrated, prompted and fine-tuned for your latency, cost and quality targets.',
  },
  {
    title: 'Intelligent automation',
    description:
      'Workflow automation that hands repetitive steps to agents, with people approving the decisions that matter.',
  },
]

const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" ref={ref} className="lm-section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <motion.div {...revealWhen(isInView, 0)} className="lm-section-head">
          <div className="eyebrow">What we do</div>
          <h2>
            Agents on top,
            <br />
            <em>solid systems underneath.</em>
          </h2>
          <p className="sub">
            Two disciplines, one team: the agentic layer, and the software
            engineering it depends on.
          </p>
        </motion.div>

        {/* Agents on top: the method leads, three services build on it. */}
        <div className="lm-svc-group" style={{ marginTop: 'var(--stack-gap)' }}>
          <motion.h3 {...revealWhen(isInView, 1)} className="eyebrow left lm-svc-head">Agentic AI</motion.h3>

          <motion.article {...revealWhen(isInView, 2)} className="lm-card feature lm-svc-method">
            <div className="lm-card-body">
              <h3 style={{ fontSize: 'var(--text-title)' }}>{method.title}</h3>
              <div className="lm-svc-parts">
                {method.parts.map((part) => (
                  <div key={part.title}>
                    <h4>{part.title}</h4>
                    <p>{part.description}</p>
                  </div>
                ))}
              </div>
              <a
                href="#trace"
                className="lm-svc-link"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('#trace')
                  window.dispatchEvent(new Event(TRACE_REPLAY_EVENT))
                }}
              >
                See how an answer traces back <span className="lm-svc-arrow" aria-hidden="true">↑</span>
              </a>
            </div>
          </motion.article>

          <div className="grid md:grid-cols-3" style={{ gap: 'var(--grid-gap)' }}>
            {aiServices.map((s, i) => (
              <motion.article key={s.title} {...revealWhen(isInView, 3 + i)} className="lm-card hoverable">
                <div className="lm-card-body">
                  <h3 style={{ fontSize: 'var(--text-h3)' }}>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Systems underneath: a quiet foundation strip, not another card row. */}
        <div className="lm-svc-group" style={{ marginTop: 'clamp(48px, 6vw, 80px)' }}>
          <motion.h3 {...revealWhen(isInView, 6)} className="eyebrow left lm-svc-head">The systems underneath</motion.h3>
          <motion.dl {...revealWhen(isInView, 7)} className="lm-svc-base">
            {softwareServices.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.description}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          {...revealWhen(isInView, 8)}
          className="flex flex-col items-center gap-5 text-center"
          style={{ marginTop: 'clamp(48px, 6vw, 80px)' }}
        >
          <p className="text-fg-soft">Not sure which of these you need? Describe the problem and we will tell you.</p>
          <button className="btn btn-primary" onClick={() => scrollToSection('#contact')}>
            Book a call
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
