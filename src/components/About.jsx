import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa6'
import { Reveal, SectionLabel, CountUp, Button, ease } from './ui.jsx'
import { SITE } from '../data/site.js'

function Word({ children, progress, range }) {
  const o = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity: o }} className="sw">
      {children}{' '}
    </motion.span>
  )
}

export default function About({ onResume }) {
  const sRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sRef, offset: ['start 85%', 'start 30%'] })
  const words = SITE.statement.split(' ')

  const pRef = useRef(null)
  const { scrollYProgress: ps } = useScroll({ target: pRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(ps, [0, 1], ['-8%', '8%'])

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionLabel>ABOUT</SectionLabel>
        <h2 className="statement" ref={sRef}>
          {words.map((w, i) => {
            const start = i / words.length
            return (
              <Word key={i} progress={scrollYProgress} range={[start, Math.min(1, start + 1.5 / words.length)]}>
                {w}
              </Word>
            )
          })}
        </h2>

        <div className="about-grid">
          <Reveal className="about-left">
            <p className="muted">{SITE.bio}</p>
            <p className="muted">
              Beyond coursework I’ve shipped products at hackathons — Smart India Hackathon, Hack 4 Bengal and the GDG Solution Challenge — and completed internships spanning
              mobile development, web design and DevOps &amp; cloud.
            </p>
            <div className="socials">
              <a href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href={`mailto:${SITE.email}`} aria-label="Email"><FaEnvelope /></a>
            </div>
          </Reveal>

          <motion.div
            ref={pRef}
            className="portrait frame"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease }}
          >
            <motion.img style={{ y: imgY, scale: 1.18 }} src="assets/images/photo-portrait.jpg" alt="Nilanjan Dutta" draggable="false" />
          </motion.div>

          <Reveal className="about-right" delay={0.15}>
            <div className="stats">
              {SITE.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <b><CountUp to={s.value} suffix={s.suffix} raw={s.raw} /></b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <Button onClick={onResume}>Preview Résumé</Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
