import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValue, animate, useReducedMotion } from 'framer-motion'

export default function HeroSection() {
  const sectionRef = useRef(null)
  const adamDone = useRef(false)
  const phoneDone = useRef(false)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const scrollAdamOffset = useTransform(scrollYProgress, [0, 0.8], [0, -700])
  const scrollPhoneOffset = useTransform(scrollYProgress, [0, 0.8], [0, 900])

  const adamPos = useMotionValue(shouldReduceMotion ? 0 : -540)
  const phonePos = useMotionValue(shouldReduceMotion ? 0 : 620)
  const adamOpacity = useMotionValue(0)
  const phoneOpacity = useMotionValue(0)

  useEffect(() => {
    if (shouldReduceMotion) {
      adamPos.set(0)
      phonePos.set(0)
      adamOpacity.set(1)
      phoneOpacity.set(1)
      adamDone.current = true
      phoneDone.current = true
      return undefined
    }

    const ease = [0.16, 1, 0.3, 1]

    animate(adamPos, 0, {
      duration: 1.45,
      ease,
      delay: 0.22,
      onComplete: () => { adamDone.current = true },
    })
    animate(adamOpacity, 1, { duration: 0.78, ease, delay: 0.22 })

    animate(phonePos, 0, {
      duration: 1.55,
      ease,
      delay: 0.42,
      onComplete: () => { phoneDone.current = true },
    })
    animate(phoneOpacity, 1, { duration: 0.82, ease, delay: 0.42 })

    const u1 = scrollAdamOffset.on('change', (v) => {
      if (adamDone.current) adamPos.set(v)
    })
    const u2 = scrollPhoneOffset.on('change', (v) => {
      if (phoneDone.current) phonePos.set(v)
    })

    return () => { u1(); u2() }
  }, [adamOpacity, adamPos, phoneOpacity, phonePos, scrollAdamOffset, scrollPhoneOffset, shouldReduceMotion])

  return (
    <section ref={sectionRef} className="section hero-section" id="home">
      <div className="hero-content">
        <div style={{ position: 'absolute', left: '50%', top: '50%', zIndex: 5, transform: 'translate(-50%, -50%)' }}>
          <motion.img
            src="/assets/adam-no-bg.png"
            alt="Adam"
            style={{
              x: adamPos,
              opacity: adamOpacity,
              maxWidth: 960,
              width: '76vw',
              display: 'block',
              willChange: 'transform',
            }}
          />
        </div>

        <div style={{ position: 'absolute', left: '70%', top: '31%', zIndex: 5, transform: 'translateX(-50%)' }}>
          <motion.img
            src="/assets/phone.png"
            alt="Phone"
            style={{
              x: phonePos,
              opacity: phoneOpacity,
              maxWidth: 240,
              width: '20vw',
              display: 'block',
              willChange: 'transform',
            }}
          />
        </div>
      </div>


    </section>
  )
}
