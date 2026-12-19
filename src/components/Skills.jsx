import { motion } from 'framer-motion'
import { Reveal, SectionLabel, MaskLines, ease } from './ui.jsx'
import { SKILLS } from '../data/skills.js'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container skills-layout">
        <div className="skills-head">
          <SectionLabel>TECHNICAL EXPERTISE</SectionLabel>
          <MaskLines lines={['Built Across', 'the Full Stack']} className="h2" />
          <Reveal className="muted" delay={0.2}>
            Languages, frameworks and tooling I use to take a product from idea to deployment.
          </Reveal>
        </div>
        <div className="skills-groups">
          {SKILLS.map((g, gi) => (
            <Reveal key={g.group} className="sgroup" delay={0.03 * gi}>
              <h3 className="sgroup-title"><span className="mono">0{gi + 1}</span>{g.group}</h3>
              <div className="stiles">
                {g.items.map((s, i) => (
                  <motion.div
                    key={s.name}
                    className="stile"
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: i * 0.05, ease }}
                    whileHover={{ y: -5 }}
                  >
                    <span className="stile-icon frame"><s.icon /></span>
                    <span className="stile-name">{s.name}</span>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
