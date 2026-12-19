import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionLabel, MaskLines, Reveal, ease } from './ui.jsx'
import { EXPERIENCE } from '../data/experience.js'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="head-center">
          <SectionLabel>EXPERIENCE</SectionLabel>
          <MaskLines lines={['Where I’ve Worked', 'and What I’ve Done']} className="h2" />
        </div>
        <div className="timeline" ref={ref}>
          <div className="tl-line"><motion.i style={{ height: h }} /></div>
          {EXPERIENCE.map((e, i) => (
            <motion.div
              key={e.role + e.date}
              className={`tl-item ${i % 2 ? 'tl-right' : ''}`}
              initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease }}
            >
              <span className="tl-dot" />
              <div className="tl-card frame">
                <span className="mono tl-date">{e.date}</span>
                <h3>{e.role}</h3>
                <div className="tl-org">{e.org}</div>
                <p className="muted">{e.description}</p>
                <div className="chips">{e.tags.map((t) => (<span className="chip" key={t}>{t}</span>))}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
