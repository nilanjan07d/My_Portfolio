import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, useInView, animate, AnimatePresence } from 'framer-motion'
import { FaXmark, FaArrowRight } from 'react-icons/fa6'

export const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function SectionLabel({ children }) {
  return (
    <Reveal className="label" y={12}>
      <span>[</span> {children} <span>]</span>
    </Reveal>
  )
}

/* Headline whose lines slide up out of a mask */
export function MaskLines({ lines, className = '', delay = 0, as = 'h2' }) {
  const Tag = motion[as]
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
      {lines.map((l, i) => (
        <span className="mask" key={i}>
          <motion.span
            style={{ display: 'block' }}
            variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
            transition={{ duration: 0.9, delay: delay + i * 0.1, ease }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function CountUp({ to, suffix = '', raw = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(raw ? to : 0)
  useEffect(() => {
    if (!inView || raw) return
    const c = animate(0, to, { duration: 1.6, ease, onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to, raw])
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

export function Button({ children, href, onClick, variant = 'primary', arrow = true, className = '', ...rest }) {
  const cls = `btn btn-${variant} ${className}`.trim()
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <FaArrowRight className="btn-arrow" />}
    </>
  )
  if (href)
    return (
      <a className={cls} href={href} {...rest}>
        {inner}
      </a>
    )
  return (
    <button className={cls} onClick={onClick} {...rest}>
      {inner}
    </button>
  )
}

export function Modal({ open, onClose, children, wide = false, label }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-label={label}
        >
          <motion.div
            className={`modal-box frame ${wide ? 'modal-wide' : ''}`}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.45, ease }}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close">
              <FaXmark />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
