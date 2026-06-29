import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

const taglineWords = ['pay', 'split', 'save', 'settle', 'track', 'budget', 'vault', 'remember']
const iconWords = taglineWords
const wordStart = 0.08
const wordEnd = 0.9

function MovingIcon({ word, index, progress }) {
  const segment = (wordEnd - wordStart) / taglineWords.length
  const activeStart = wordStart + index * segment
  const activeEnd = activeStart + segment
  const enterEnd = activeStart + segment * 0.28
  const exitStart = activeEnd - segment * 0.28
  const fade = segment * 0.12
  const spring = { stiffness: 120, damping: 28, mass: 0.85 }
  const xRaw = useTransform(
    progress,
    [activeStart - fade, enterEnd, exitStart, activeEnd + fade],
    ['-28vw', '42vw', '42vw', '112vw']
  )
  const opacityRaw = useTransform(
    progress,
    [activeStart - fade, activeStart + fade, exitStart, activeEnd + fade],
    [0, 0.96, 0.96, 0]
  )
  const rotateRaw = useTransform(
    progress,
    [activeStart - fade, enterEnd, exitStart, activeEnd + fade],
    [-5, -1, 1, 5]
  )
  const scaleRaw = useTransform(
    progress,
    [activeStart - fade, enterEnd, exitStart, activeEnd + fade],
    [0.72, 1.9, 1.9, 0.72]
  )
  const x = useSpring(xRaw, spring)
  const opacity = useSpring(opacityRaw, { stiffness: 140, damping: 24, mass: 0.7 })
  const rotate = useSpring(rotateRaw, spring)
  const scale = useSpring(scaleRaw, spring)

  return (
    <motion.div
      className="tagline-icon-wrap"
      style={{ x, opacity, rotate, scale }}
    >
      <img
        className="tagline-icon"
        src={`/icons/${word}.png`}
        alt=""
        aria-hidden="true"
      />
    </motion.div>
  )
}

export default function TransitionSection() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const wordY = useTransform(scrollYProgress, (value) => {
    const progress = Math.min(1, Math.max(0, (value - wordStart) / (wordEnd - wordStart)))
    const index = Math.min(
      taglineWords.length - 1,
      Math.round(progress * (taglineWords.length - 1))
    )

    return `-${index}em`
  })

  return (
    <section ref={sectionRef} className="transition-section" aria-label="DAP transition">
      <div className="transition-pin">
        <div className="tagline-icon-track" aria-hidden="true">
          {iconWords.map((word) => (
            <MovingIcon
              key={word}
              word={word}
              index={taglineWords.indexOf(word)}
              progress={scrollYProgress}
            />
          ))}
        </div>
        <div className="final-tagline transition-tagline">
          <p>DAP lets you</p>
          <div className="tagline-word-window" aria-label={taglineWords.join(', ')}>
            <motion.div className="tagline-word-track" style={{ y: wordY }}>
              {taglineWords.map((word) => (
                <span key={word} data-word={word}>{word}</span>
              ))}
            </motion.div>
          </div>
          <p>without losing the story.</p>
        </div>
      </div>
    </section>
  )
}
