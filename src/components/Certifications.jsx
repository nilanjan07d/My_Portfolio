import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEye } from 'react-icons/fa6'
import { Reveal, SectionLabel, MaskLines, Modal, ease } from './ui.jsx'
import { CERTIFICATIONS } from '../data/certifications.js'

export default function Certifications() {
  const [hover, setHover] = useState(0)
  const [sel, setSel] = useState(null)
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="head-row">
          <div>
            <SectionLabel>RECOGNITION</SectionLabel>
            <MaskLines lines={['Certifications']} className="h2" />
          </div>
          <Reveal className="muted head-note" delay={0.2}>
            Credentials &amp; achievements from programs, hackathons and internships — preview only.
          </Reveal>
        </div>

        <div className="rows frame" onMouseLeave={() => setHover(0)}>
          {CERTIFICATIONS.map((c, i) => (
            <motion.button
              key={c.id}
              className={`row ${hover === i ? 'row-on' : ''}`}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onClick={() => setSel(c)}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease }}
            >
              {hover === i && <motion.i layoutId="row-bg" className="row-bg" transition={{ type: 'spring', stiffness: 380, damping: 36 }} />}
              <span className="row-n mono">[ 0{i + 1} ]</span>
              <span className="row-title">{c.title}</span>
              <span className="row-col"><em>Issuer</em>{c.issuer}</span>
              <span className="row-col row-cat"><em>Category</em>{c.category}</span>
              <span className="row-col row-year"><em>Year</em>{c.date}</span>
              <span className="row-eye"><FaEye /></span>
            </motion.button>
          ))}
        </div>
      </div>

      <Modal open={!!sel} onClose={() => setSel(null)} wide label={sel?.title}>
        {sel && (
          <div className="cmodal">
            <h3>{sel.title}</h3>
            <p className="muted">{sel.issuer} · {sel.date}</p>
            <div className="cmodal-img" onContextMenu={(e) => e.preventDefault()}>
              <img src={sel.previewImg} alt={`${sel.title} certificate`} draggable="false" />
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
