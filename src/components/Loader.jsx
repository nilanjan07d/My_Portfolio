import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { SITE } from '../data/site.js'

export default function Loader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let v = 0
    const id = setInterval(() => {
      v += Math.ceil(Math.random() * 9)
      if (v >= 100) {
        v = 100
        clearInterval(id)
        setTimeout(onDone, 250)
      }
      setN(v)
    }, 55)
    return () => clearInterval(id)
  }, [onDone])
  return (
    <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
      <div className="loader-top">
        <span className="logo-mark">{SITE.initials}</span>
        <span className="mono">Portfolio — 2026</span>
      </div>
      <div className="loader-count">{String(n).padStart(3, '0')}</div>
      <div className="loader-bar">
        <i style={{ transform: `scaleX(${n / 100})` }} />
      </div>
    </motion.div>
  )
}
