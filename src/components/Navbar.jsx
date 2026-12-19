import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { Button, ease } from './ui.jsx'
import { SITE } from '../data/site.js'

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certs' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ active, ready }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'nav-solid' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease }}
      >
        <a href="#home" className="nav-logo" aria-label="Home">
          <span className="logo-mark">{SITE.initials}</span>
          <span className="logo-text">{SITE.name.split(' ')[0]}</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
              {n.label}
              {active === n.id && <motion.i layoutId="nav-underline" className="nav-underline" />}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <a className="nav-chip" href={SITE.github} target="_blank" rel="noreferrer">
            {SITE.githubHandle}
          </a>
          <Button href="#contact" arrow={false} className="nav-cta">
            Let’s Talk
          </Button>
          <button className="nav-burger" onClick={() => setOpen(true)} aria-label="Open menu">
            <FaBars />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.6, ease }}>
            <button className="drawer-close" onClick={() => setOpen(false)} aria-label="Close menu">
              <FaXmark />
            </button>
            <ul>
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06, ease }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)}>
                    <small>0{i + 1}</small> {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
