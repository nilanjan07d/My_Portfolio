import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Loader from './components/Loader.jsx'
import Navbar, { NAV } from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Certifications from './components/Certifications.jsx'
import Experience from './components/Experience.jsx'
import { CTA, Footer } from './components/Contact.jsx'
import { Modal } from './components/ui.jsx'
import useActiveSection from './hooks/useActiveSection.js'
import { SITE } from './data/site.js'

const IDS = NAV.map((n) => n.id)

function CursorGlow() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = document.getElementById('glow')
    const mv = (e) => el.style.setProperty('transform', `translate(${e.clientX}px, ${e.clientY}px)`)
    window.addEventListener('pointermove', mv)
    return () => window.removeEventListener('pointermove', mv)
  }, [])
  return <div id="glow" className="glow" aria-hidden="true" />
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [resume, setResume] = useState(false)
  const active = useActiveSection(IDS)
  const { scrollYProgress } = useScroll()
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const done = useCallback(() => setReady(true), [])
  const openResume = useCallback(() => setResume(true), [])

  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden'
  }, [ready])

  return (
    <>
      <AnimatePresence>{!ready && <Loader onDone={done} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: sx }} />
      <CursorGlow />
      <div className="gridlines" aria-hidden="true"><i /><i /></div>
      <Navbar active={active} ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About onResume={openResume} />
        <Projects />
        <Skills />
        <Certifications />
        <Experience />
        <CTA onResume={openResume} />
      </main>
      <Footer onResume={openResume} />

      <Modal open={resume} onClose={() => setResume(false)} wide label="Résumé">
        <div className="rmodal">
          <div className="rmodal-head">
            <h3>{SITE.name} — Résumé</h3>
            <a className="btn btn-primary" href={SITE.resume} download="Resume.pdf"><span>Download</span></a>
          </div>
          <iframe src={SITE.resume} title="Résumé preview" />
          <p className="muted rmodal-fallback">Can’t see the preview? <a href={SITE.resume} target="_blank" rel="noreferrer">Open the PDF in a new tab</a>.</p>
        </div>
      </Modal>
    </>
  )
}
