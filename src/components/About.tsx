import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { revealWhen } from '../motion'
import TraceDiagram from './TraceDiagram'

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

        <motion.div {...revealWhen(isInView, 1)} style={{ marginTop: 'var(--stack-gap)' }}>
          <TraceDiagram />
        </motion.div>

        <motion.p
          {...revealWhen(isInView, 2)}
          className="text-fg-soft text-center mx-auto"
          style={{ marginTop: 28, maxWidth: 620, lineHeight: 1.65, textWrap: 'pretty' }}
        >
          We believe intelligent software should be calm to use and honest
          about what it knows. In practice that means every line of an answer
          points to the record behind it, so your team can check it.
        </motion.p>
      </div>
    </section>
  )
}

export default About
