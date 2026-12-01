import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { revealWhen } from '../motion'

const differentiators = [
  {
    title: 'Dual expertise',
    description:
      'Traditional software engineering discipline and current AI capability in the same people, not two vendors.',
  },
  {
    title: 'Reviewable delivery',
    description:
      'Short increments your team reviews and signs off, so you see working software early and can steer it.',
  },
  {
    title: 'Answers you can trace',
    description:
      'Agents built on your ontology cite the records behind each answer, so a reviewer can check it instead of trusting it.',
  },
  {
    title: 'We stay after launch',
    description:
      'We watch what we ship, tune it as your data and models change, and hand over when your team is ready.',
  },
]

const useCases = [
  {
    scenario: 'Growing startup',
    solution: 'An MVP with agent features, built on a data model that holds as you grow.',
  },
  {
    scenario: 'Enterprise modernisation',
    solution: 'Legacy systems rebuilt on modern architecture with intelligent automation.',
  },
  {
    scenario: 'Data-rich organisation',
    solution: 'An ontology over your documents and databases, so people can ask questions and get answers that cite their sources.',
  },
  {
    scenario: 'Process-heavy business',
    solution: 'Agents that take on the repetitive steps of complex workflows, with people approving what matters.',
  },
]

const WhyUs = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="why-us" ref={ref}>
      <div className="lm-section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <motion.div {...revealWhen(isInView, 0)} className="lm-section-head">
            <h2>
              How we are
              <br />
              <em>different.</em>
            </h2>
          </motion.div>

          {/* A definition list, not another card grid: serif titles on the
              left, one hairline between the four rows. */}
          <dl className="lm-dl" style={{ marginTop: 'var(--stack-gap)' }}>
            {differentiators.map((item, index) => (
              <motion.div key={item.title} {...revealWhen(isInView, 1 + index)} className="lm-dl-row">
                <dt className="title-serif">{item.title}</dt>
                <dd>{item.description}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>

      {/* The dark band as an inset tile: same gutter and 32 px radius as the
          hero panel and the closing scene, so the three big surfaces match. */}
      <div style={{ padding: '0 var(--gutter)' }}>
        <div className="lm-section on-ink lm-grain lm-band">
        <div className="wrap">
          <motion.div {...revealWhen(isInView, 5)} className="lm-section-head">
            <div className="eyebrow">Where we start</div>
            <h2>
              Engagements we
              <br />
              <em>take on most.</em>
            </h2>
            <p className="sub">
              Each one starts the same way: a conversation, then a written
              scope.
            </p>
          </motion.div>

          <div className="lm-grid-2" style={{ marginTop: 'var(--stack-gap)' }}>
            {useCases.map((useCase, index) => (
              <motion.article key={useCase.scenario} {...revealWhen(isInView, 6 + index)} className="lm-card">
                <div className="lm-card-body">
                  <h3 style={{ fontSize: 'var(--text-h3)' }}>{useCase.scenario}</h3>
                  <p>{useCase.solution}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

export default WhyUs
