import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { revealWhen } from '../motion'

const principles = [
  'Depth in both traditional software and AI systems',
  'Answers that cite the records they came from',
  'Agile delivery in short, reviewable increments',
  'End-to-end, from concept to production',
  'Ongoing support once it is live',
]

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="lm-section">
      <div className="wrap">
        <motion.div {...revealWhen(isInView, 0)} className="lm-section-head">
          <h2>
            An ontology is a map
            <br />
            of <em>your business.</em>
          </h2>
          <p className="sub">
            It names the things you work with, such as customers, contracts
            and assets, and how they relate. Agents built on that map fetch
            the right facts and can show where each answer came from.
          </p>
        </motion.div>

        <div className="lm-grid-2 items-start" style={{ marginTop: 'var(--stack-gap)' }}>
          <motion.div {...revealWhen(isInView, 1)}>
            <h3 className="text-h3">Our mission</h3>
            <p className="text-fg-soft mt-5" style={{ lineHeight: 1.65 }}>
              We believe intelligent software should be calm to use and honest
              about what it knows. Our mission is to give organisations robust
              systems, strengthened by the latest advances in AI, that people
              actually trust.
            </p>
            <p className="text-fg-soft mt-4" style={{ lineHeight: 1.65 }}>
              Whether you need a custom web application, a mobile platform, or
              an agent grounded in your own knowledge base, we bring deep
              technical judgement and a commitment to finishing well.
            </p>
          </motion.div>

          {/* The one dark surface in the section: the DS on-ink treatment. */}
          <motion.div
            {...revealWhen(isInView, 2)}
            className="on-ink lm-grain rounded-card"
            style={{ padding: 'clamp(28px, 3.5vw, 44px)' }}
          >
            <h3 className="text-h3" style={{ color: 'var(--cream)' }}>What you can count on</h3>
            <ul className="lm-plain-list mt-5">
              {principles.map((item, index) => (
                <motion.li key={item} {...revealWhen(isInView, 3 + index)}>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
