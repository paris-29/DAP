import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function SecondSection() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  })

  const imgOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])
  const imgScale = useTransform(scrollYProgress, [0, 0.65, 1], [1.08, 1, 1.06])

  return (
    <section ref={sectionRef} className="section second-section" id="collection">
      <motion.img
        src="/assets/dap-1.png"
        alt="DAP-1"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          opacity: imgOpacity,
          scale: imgScale,
          zIndex: 50,
        }}
      />
    </section>
  )
}
