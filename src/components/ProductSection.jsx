import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const productBeats = [
  {
    eyebrow: 'Wallet',
    title: 'A cooler money app for real teen life.',
    body: 'DAP is built for the small money moments adults ignore: pocket money, quick payments, after-school snacks, group plans, and the stuff friends split later.',
    stat: '1',
    label: 'wallet for saving, paying, splitting, and tracking',
  },
  {
    eyebrow: 'Manager',
    title: 'Payments, bill splits, and local history stay organized.',
    body: 'Instead of a boring balance screen, DAP can remember who paid, what was split, where money went, and which local habits are actually costing you.',
    stat: '4',
    label: 'everyday modes: pay, split, save, remember',
  },
  {
    eyebrow: 'Savings',
    title: 'Vaults are one feature, not the whole identity.',
    body: 'When someone wants discipline, they can lock money toward a goal. When they just need to pay, settle up, or understand spending, DAP still works.',
    stat: 'Rs 10',
    label: 'micro-transactions should still feel practical',
  },
  {
    eyebrow: 'Stellar',
    title: 'Stellar keeps the app fast enough for tiny transactions.',
    body: 'Low fees make small payments and vault deposits possible. Soroban can power rules like vault locks, parent recovery, split settlement, and portable history.',
    stat: '<0.01%',
    label: 'estimated fee share on a Rs 10 action',
  },
]

const roadmap = [
  'Freighter wallet connection',
  'Payments and split tracking UI',
  'Vault creation and goal mode',
  'Local spend history and insights',
  'Parent-linked recovery',
  'Portable financial profile',
]

function ProductBeat({ beat }) {
  return (
    <motion.article
      className="product-beat"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <span>{beat.eyebrow}</span>
      <h3>{beat.title}</h3>
      <p>{beat.body}</p>
      <div className="product-stat">
        <strong>{beat.stat}</strong>
        <small>{beat.label}</small>
      </div>
    </motion.article>
  )
}

export default function ProductSection() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const adamX = useTransform(scrollYProgress, [0, 0.45, 1], ['-20vw', '1vw', '12vw'])
  const adamY = useTransform(scrollYProgress, [0, 0.5, 1], ['8vh', '-4vh', '-16vh'])
  const adamScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.88, 1.04, 0.95])
  const phoneX = useTransform(scrollYProgress, [0, 0.42, 1], ['38vw', '10vw', '-8vw'])
  const phoneY = useTransform(scrollYProgress, [0, 0.6, 1], ['24vh', '-8vh', '-22vh'])
  const phoneRotate = useTransform(scrollYProgress, [0, 0.55, 1], [18, -8, 10])
  const kickerOpacity = useTransform(scrollYProgress, [0.02, 0.15], [0, 1])
  const kickerY = useTransform(scrollYProgress, [0.02, 0.15], [22, 0])
  const titleOpacity = useTransform(scrollYProgress, [0.04, 0.18], [0, 1])
  const titleY = useTransform(scrollYProgress, [0.04, 0.18], [34, 0])
  const ledeOpacity = useTransform(scrollYProgress, [0.08, 0.22], [0, 1])
  const ledeY = useTransform(scrollYProgress, [0.08, 0.22], [28, 0])
  const copyOpacity = useTransform(scrollYProgress, [0.02, 0.18, 0.68, 0.82], [0, 1, 1, 0])
  const copyExitY = useTransform(scrollYProgress, [0.68, 0.82], [0, -34])

  return (
    <section ref={sectionRef} className="product-section" id="wallet">
      <div className="product-sticky">
        <motion.div
          className="product-copy"
          style={{ opacity: copyOpacity, y: copyExitY }}
        >
          <motion.p
            className="product-kicker"
            style={{ opacity: kickerOpacity, y: kickerY }}
          >
            Product direction
          </motion.p>
          <motion.h2
            style={{ opacity: titleOpacity, y: titleY }}
          >
            Not just saving. Everyday money, made usable.
          </motion.h2>
          <motion.p
            className="product-lede"
            style={{ opacity: ledeOpacity, y: ledeY }}
          >
            A practical wallet for Indian teens that can handle payments, bill
            splits, local money history, vaults, and smarter financial identity
            without feeling like a bank app.
          </motion.p>
        </motion.div>

        <motion.div
          className="product-figure product-figure-adam"
          style={{ x: adamX, y: adamY, scale: adamScale }}
        >
          <img src="/assets/godess.png" alt="DAP goddess character" />
        </motion.div>

        <motion.div
          className="product-figure product-figure-phone"
          style={{ x: phoneX, y: phoneY, rotate: phoneRotate }}
        >
          <img src="/assets/coin.png" alt="DAP coin concept" />
        </motion.div>
      </div>

      <div className="product-timeline" aria-label="DAP product details">
        {productBeats.map((beat) => (
          <ProductBeat
            beat={beat}
            key={beat.title}
          />
        ))}
      </div>

      <div className="product-roadmap" id="features">
        <div>
          <p className="product-kicker">Build path</p>
          <h3>From wallet utility to a smarter money profile.</h3>
        </div>
        <ol>
          {roadmap.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </div>
    </section>
  )
}
