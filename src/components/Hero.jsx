import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Globe from './Globe.jsx'
import { Button, ease } from './ui.jsx'
import { SITE } from '../data/site.js'

function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    const t = setTimeout(
      () => {
        if (!del) {
          setTxt(word.slice(0, txt.length + 1))
          if (txt.length + 1 === word.length) setTimeout(() => setDel(true), 1300)
        } else {
          setTxt(word.slice(0, txt.length - 1))
          if (txt.length - 1 === 0) {
            setDel(false)
            setI((n) => n + 1)
          }
        }
      },
      del ? 35 : 75
    )
    return () => clearTimeout(t)
  }, [txt, del, i, words])
  return (
    <span className="typer">
      <span className="typer-prompt">&gt;</span> {txt}
      <span className="caret" />
    </span>
  )
}

const letterVar = {
  hidden: { y: '115%' },
  show: (i) => ({ y: 0, transition: { duration: 0.95, delay: 0.15 + i * 0.045, ease } }),
}

function BigWord({ text, offset = 0 }) {
  return (
    <span className="mask hero-line">
      {text.split('').map((c, i) => (
        <motion.span key={i} className="hero-letter" custom={i + offset} variants={letterVar} initial="hidden" animate="show">
          {c}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero({ ready }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, 140])
  const o = useTransform(scrollY, [0, 500], [1, 0])

  return (
    <section id="home" className="hero">
      <Globe />
      <div className="hero-vignette" />
      <motion.div className="container hero-inner" style={{ y, opacity: o }}>
        {ready && (
          <>
            <motion.p className="hero-eyebrow" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease }}>
              <span className="pulse" /> Hello, I’m
            </motion.p>
            <h1 className="hero-title" aria-label={SITE.name}>
              <BigWord text="Nilanjan" />
              <BigWord text="Dutta" offset={8} />
            </h1>
            <motion.div className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}>
              <Typewriter words={SITE.roles} />
            </motion.div>

            <div className="hero-bottom">
              <motion.div className="hero-status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
                <span className="dot-live" /> {SITE.status}
              </motion.div>
              <motion.div
                className="hero-aside"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.9, ease }}
              >
                <p className="frame hero-bio">{SITE.bio}</p>
                <div className="hero-cta">
                  <Button href="#projects">View Projects</Button>
                  <Button href="#contact" variant="ghost">
                    Get in Touch
                  </Button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </motion.div>
      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  )
}
