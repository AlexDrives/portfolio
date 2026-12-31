import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

// Split text into natural tokens: space-separated words for English,
// or compact 2-3 char rhythmic chunks / punctuation groups for CJK.
function tokenize(text) {
  if (!text) return []
  const hasCjk = /[\u4e00-\u9fff]/.test(text)
  if (!hasCjk) {
    return text.split(/(\s+)/).filter((part) => part.length > 0)
  }
  const segments = []
  let buffer = ''
  for (const ch of text) {
    if (ch === '\n') {
      if (buffer) {
        segments.push(buffer)
        buffer = ''
      }
      segments.push('\n')
      continue
    }
    buffer += ch
    const isBreak = /[，。、；：！？·—\s]/.test(ch)
    if (isBreak || buffer.length >= 3) {
      segments.push(buffer)
      buffer = ''
    }
  }
  if (buffer) segments.push(buffer)
  return segments
}

// Triggers once as soon as the element enters the viewport OR has been scrolled past above it.
function useRevealVisible(ref, immediate = false) {
  const [visible, setVisible] = useState(Boolean(immediate))

  useEffect(() => {
    if (immediate) {
      const raf = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(raf)
    }
    if (visible) return
    const el = ref.current
    if (!el) return

    const check = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      if (rect.top <= vh * 0.94) {
        setVisible(true)
        return true
      }
      return false
    }

    if (check()) return

    const cleanup = () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('visibilitychange', onScroll)
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) || check()) {
          setVisible(true)
          cleanup()
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
    )
    io.observe(el)

    const onScroll = () => {
      if (check()) cleanup()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('scroll', onScroll, { passive: true, capture: true })
    window.addEventListener('resize', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onScroll)

    return cleanup
  }, [ref, immediate, visible])

  return visible
}

/**
 * Editorial masked reveal for section headings & display statements.
 * Slides words/chunks gently upward from a clean baseline mask on scroll using
 * pure GPU-composited CSS transitions.
 */
export function RevealHeading({
  as = 'h2',
  text,
  className = '',
  delay = 0,
  immediate = false,
}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const visible = useRevealVisible(ref, immediate || Boolean(reduced))
  const Tag = as

  if (reduced || !text) {
    return <Tag className={className}>{text}</Tag>
  }

  const tokens = tokenize(text)
  const visibleTokens = tokens.filter((t) => !/^\s+$/.test(t) && t !== '\n').length
  const step = visibleTokens > 1 ? Math.min(0.03, 0.26 / visibleTokens) : 0
  let wordIndex = 0

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {tokens.map((token, idx) => {
        if (token === '\n') return <br key={`br-${idx}`} />
        if (/^\s+$/.test(token)) return <span key={`sp-${idx}`} aria-hidden="true">{token}</span>
        const d = delay + wordIndex * step
        wordIndex += 1
        return (
          <span className="reveal-clip" key={`tk-${idx}`} aria-hidden="true">
            <span
              className={`reveal-token${visible ? ' is-visible' : ''}`}
              style={{ transitionDelay: `${Math.round(d * 1000)}ms` }}
            >
              {token}
            </span>
          </span>
        )
      })}
    </Tag>
  )
}

/**
 * Scroll-linked editorial ink-reveal for key prose statements (About / Case-Study Bridge).
 * Progressively illuminates tokens from 0.24 -> 1.0 as the paragraph scrolls through the reading band.
 * Never hides text below 0.24 opacity so it remains legible at all times.
 */
export function ScrollReadingText({ as = 'p', text, className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (reduced) return
    let raf = 0
    const compute = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const startY = vh * 0.94
      const endY = vh * 0.36
      let p = (startY - rect.top) / Math.max(120, startY - endY)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24 && rect.top < vh) {
        p = 1
      }
      const clamped = Math.max(0, Math.min(1, p))
      setProgress((prev) => (Math.abs(prev - clamped) > 0.005 ? clamped : prev))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute)
    }
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('visibilitychange', onScroll)
    }
  }, [reduced, text])

  const Tag = as
  if (reduced || !text) {
    return <Tag className={className}>{text}</Tag>
  }

  const tokens = tokenize(text)
  const total = Math.max(1, tokens.length)

  return (
    <Tag ref={ref} className={`scroll-reading-text ${className}`.trim()} aria-label={text}>
      {tokens.map((token, idx) => {
        if (token === '\n') return <br key={`sbr-${idx}`} />
        if (/^\s+$/.test(token)) return <span key={`ssp-${idx}`} aria-hidden="true">{token}</span>
        const start = (idx / total) * 0.72
        const end = Math.min(1, start + 0.28)
        const local = Math.max(0, Math.min(1, (progress - start) / Math.max(0.01, end - start)))
        const opacity = 0.24 + 0.76 * local
        return (
          <span key={`stk-${idx}`} style={{ opacity }} aria-hidden="true">
            {token}
          </span>
        )
      })}
    </Tag>
  )
}

/**
 * Quiet architectural 1px hairline that draws left-to-right as a section enters view.
 */
export function HairlineRule({ className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const visible = useRevealVisible(ref, Boolean(reduced))
  return (
    <div
      ref={ref}
      className={`hairline-rule${visible ? ' is-visible' : ''} ${className}`.trim()}
      aria-hidden="true"
    />
  )
}

/**
 * Editorial clip-path curtain reveal for visual plates and photography.
 * Unmasks smoothly with a subtle inner zoom settle on scroll; always visible under reduced motion.
 */
export function CurtainPlate({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const visible = useRevealVisible(ref, Boolean(reduced))
  return (
    <div
      ref={ref}
      className={`curtain-plate${visible ? ' is-visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      <div className="curtain-plate-inner">
        {children}
      </div>
    </div>
  )
}
