import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaArrowRight, FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6'
import { Reveal, SectionLabel, MaskLines, Modal, ease } from './ui.jsx'
import { PROJECTS } from '../data/projects.js'

function Cover({ p, className = '' }) {
  return (
    <div className={`cover ${p.fit === 'contain' ? 'cover-logo' : ''} ${className}`} style={p.fit === 'contain' ? { background: p.bg } : undefined}>
      <img src={p.cover} alt={`${p.title} cover`} loading="lazy" />
    </div>
  )
}

function Card({ p, i, onOpen }) {
  return (
    <motion.article
      className={`pcard ${i % 2 ? 'pcard-offset' : ''}`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease }}
      onClick={() => onOpen(p)}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(p)}
    >
      <div className="pcard-media frame">
        <Cover p={p} />
        <div className="pcard-overlay">
          <span className="btn btn-primary"><span>View Project</span><FaArrowRight className="btn-arrow" /></span>
        </div>
        <span className="pcard-index mono">0{i + 1}</span>
      </div>
      <div className="pcard-meta">
        <h3>{p.title}</h3>
        <span className="mono tag">{p.tag}</span>
      </div>
      <p className="muted">{p.shortDesc}</p>
    </motion.article>
  )
}

export default function Projects() {
  const [sel, setSel] = useState(null)
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="head-center">
          <SectionLabel>SELECTED WORK</SectionLabel>
          <MaskLines lines={['Ideas Shipped', 'as Real Products']} className="h2" />
          <Reveal className="muted" delay={0.2}>
            Web apps, mobile apps and AI tools I’ve designed and built — click any project to explore.
          </Reveal>
        </div>
        <div className="pgrid">
          {PROJECTS.map((p, i) => (
            <Card key={p.id} p={p} i={i} onOpen={setSel} />
          ))}
        </div>
      </div>

      <Modal open={!!sel} onClose={() => setSel(null)} label={sel?.title}>
        {sel && (
          <div className="pmodal">
            <Cover p={sel} className="pmodal-cover" />
            <div className="pmodal-body">
              <span className="mono tag">{sel.tag}</span>
              <h2>{sel.title}{sel.subtitle ? <small> — {sel.subtitle}</small> : null}</h2>
              <p className="muted">{sel.fullDesc}</p>
              <div className="chips">
                {sel.tech.map((t) => (<span className="chip" key={t}>{t}</span>))}
              </div>
              <div className="modal-actions">
                {sel.liveLink && sel.liveLink !== '#' && (
                  <a className="btn btn-primary" href={sel.liveLink} target="_blank" rel="noreferrer"><span>Live Demo</span><FaArrowUpRightFromSquare className="btn-arrow" /></a>
                )}
                {sel.githubLink && sel.githubLink !== '#' && (
                  <a className="btn btn-ghost" href={sel.githubLink} target="_blank" rel="noreferrer"><span>GitHub Repo</span><FaGithub className="btn-arrow" /></a>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
