import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn, FaEnvelope, FaArrowRight } from 'react-icons/fa6'
import { Reveal, MaskLines, SectionLabel, ease } from './ui.jsx'
import { SITE } from '../data/site.js'
import { NAV } from './Navbar.jsx'

export function CTA({ onResume }) {
  return (
    <section id="contact" className="section cta-wrap">
      <div className="container">
        <motion.div
          className="cta"
          initial={{ clipPath: 'inset(0 50% 0 50%)' }}
          whileInView={{ clipPath: 'inset(0 0% 0 0%)' }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease }}
        >
          <MaskLines lines={['Let’s Build Something', 'Great Together']} className="cta-title" as="h2" delay={0.4} />
          <Reveal delay={0.6} className="cta-sub">
            Have an internship, project or idea in mind? I’m open to discussing it — drop me a line.
          </Reveal>
          <Reveal delay={0.75} className="cta-actions">
            <a className="btn btn-dark" href={`mailto:${SITE.email}`}><span>Start a Conversation</span><FaArrowRight className="btn-arrow" /></a>
            <button className="btn btn-dark-ghost" onClick={onResume}><span>View Résumé</span></button>
          </Reveal>
          <div className="cta-mail mono">{SITE.email}</div>
        </motion.div>
      </div>
    </section>
  )
}

export function Footer({ onResume }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="nav-logo"><span className="logo-mark">{SITE.initials}</span><span className="logo-text">{SITE.name}</span></div>
          <p className="muted">Full-stack developer focused on scalable web &amp; mobile applications, AI-powered tools and clean user experiences.</p>
        </div>
        <div className="footer-col">
          <h4>Navigation:</h4>
          {NAV.slice(0, 6).map((n) => (<a key={n.id} href={`#${n.id}`}><span>{n.label}</span><FaArrowRight /></a>))}
        </div>
        <div className="footer-col">
          <h4>Resources:</h4>
          <button onClick={onResume}><span>Résumé</span><FaArrowRight /></button>
          <a href={SITE.github} target="_blank" rel="noreferrer"><span>GitHub</span><FaArrowRight /></a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><FaArrowRight /></a>
          <a href="#contact"><span>Contact</span><FaArrowRight /></a>
        </div>
      </div>
      <div className="container footer-bar">
        <span className="mono">© {new Date().getFullYear()} {SITE.name}</span>
        <div className="socials">
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          <a href={SITE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={`mailto:${SITE.email}`} aria-label="Email"><FaEnvelope /></a>
        </div>
      </div>
    </footer>
  )
}
